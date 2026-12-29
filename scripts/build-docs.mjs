#!/usr/bin/env node
// Rebuild the generated parts of these docs from the Celestium server's own tool list,
// so no count or tool name here can drift from what the server sends.
//
//   node scripts/build-docs.mjs <server-work-copy>                   write the files
//   node scripts/build-docs.mjs <server-work-copy> --check           write nothing; exit 1 when the
//                                                                    docs are out of date, or when
//                                                                    the server version is not live
//   node scripts/build-docs.mjs <server-work-copy> --check --draft   the same check while drafting:
//                                                                    a version that is not live yet
//                                                                    is a warning, not a failure
//   node scripts/build-docs.mjs <server-work-copy> --check --live    ask the live server instead of
//                                                                    the changelog whether this copy
//                                                                    is live (see below)
//
// <server-work-copy> is a copy of the Celestium connector's server: the folder that
// holds package.json, CHANGELOG.md, src/intent-tools.js and src/server-guide.js. This script
// imports those two modules, reads the version from package.json, and reads that version's
// heading in CHANGELOG.md to learn whether it is live. It holds no server code.
//
// These docs describe one server version. They are true for a reader only once that version
// is live, so --check refuses a version whose changelog heading says "not yet live", and a
// version the changelog does not list at all. See PUBLISH-CHECK.md.
//
// --live asks the running server instead. The work copy counts as live only when its git commit,
// with a clean tree, is the commit the server's /healthz names under build.server, AND the live
// tools/list and handshake notes match the work copy's word for word. Any mismatch stops the build.
//
// It writes, each through a temp file and a rename:
//   docs/tools.md          every tool: its question, what it needs, its inputs
//   docs/instructions.md   the notes the server gives an assistant, a paste-ready copy
//                          of them, and the starter prompts
//   README.md              only the span between the generated markers
//
// The build stops when a tool is missing from scripts/groups.json or listed there under
// the wrong half, when a rewrite no longer matches the server's words, or when the
// server's words carry something these docs must not print (see GUARDS), or when an
// example swap no longer matches (see EXAMPLES).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';

const REPO = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const START = '<!-- generated:tools -->';
const END = '<!-- /generated:tools -->';
const ADDRESS = 'https://mcp.celestium.me/mcp';
const HEALTH = 'https://mcp.celestium.me/healthz';

// The paste-ready block is the server's notes with "the person" turned into "me",
// because a person pastes it to their own assistant. Each `from` must occur.
const OPENING = 'I use the Celestium connector. When you call its tools, follow these notes from Celestium.';
const REWRITES = [
  ['tell the person which place you used', 'tell me which place you used'],
  ['say that to the person when timing matters', 'say that to me when timing matters'],
  ["the person's question", 'my question'],
  ['the time of the draw on your clock', 'the time of the draw on my clock'],
];

// The server's example time zone names one city. These docs use a neutral one. Each `from`
// must occur in the server's words; when the server changes its example, the build stops
// and this list should be emptied. Order matters: the longer phrase goes first.
// Emptied 2026-12-25: the server's own example is now Europe/Paris (connector wave 0.8.0),
// so no swap is needed. EXAMPLE_LEFTOVERS below still stops the build if a Chicago or Austin
// example ever comes back.
const EXAMPLES = [];
const EXAMPLE_LEFTOVERS = /Chicago|Austin/;

// Things these docs never print. A hit in the server's own text stops the build.
// The words are spelled backwards here so that this file does not print them either.
const LEFT_OUT = ['orP', 'muimerP', 'gnicirp', 'ecirp', 'noitpircsbus', 'edargpu']
  .map((w) => [...w].reverse().join(''));
const GUARDS = [
  [/\u2014|\u2013/, 'a long dash'],
  [/\$\s?\d/, 'a money amount'],
  [new RegExp(`\\b(${LEFT_OUT.join('|')})\\b`), 'a word these docs leave out'],
];

// The server changelog marks a version that is not deployed with these words in its heading.
const NOT_LIVE = /not yet live/i;

function fail(msg) {
  console.error(`build-docs: ${msg}`);
  process.exit(1);
}

async function readServer(serverDir) {
  const dir = path.resolve(serverDir);
  const need = ['package.json', 'src/intent-tools.js', 'src/server-guide.js', 'CHANGELOG.md'].map((f) => path.join(dir, f));
  for (const f of need) if (!fs.existsSync(f)) fail(`not a server work copy: ${path.relative(dir, f)} is missing`);
  const { version } = JSON.parse(fs.readFileSync(need[0], 'utf8'));
  const { INTENT_TOOLS, toolNeedsAccount } = await import(pathToFileURL(need[1]).href);
  const { SERVER_INSTRUCTIONS, PROMPTS } = await import(pathToFileURL(need[2]).href);
  if (!Array.isArray(INTENT_TOOLS) || !INTENT_TOOLS.length) fail('the server lists no tools');
  if (typeof SERVER_INSTRUCTIONS !== 'string' || !SERVER_INSTRUCTIONS.trim()) fail('the server guidance is empty');
  const tools = INTENT_TOOLS.map((t) => ({ ...t, account: toolNeedsAccount(t.name) }));
  const live = liveState(version, fs.readFileSync(need[3], 'utf8'));
  return { dir, version, live, raw: { tools: INTENT_TOOLS, instructions: SERVER_INSTRUCTIONS }, ...swapExamples({ tools, instructions: SERVER_INSTRUCTIONS.trim(), prompts: PROMPTS }) };
}

/** Sorted-key JSON, so key order does not count as a difference. */
function canon(v) {
  if (Array.isArray(v)) return `[${v.map(canon).join(',')}]`;
  if (v && typeof v === 'object') return `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${canon(v[k])}`).join(',')}}`;
  return JSON.stringify(v);
}

async function rpc(method, params) {
  const res = await fetch(ADDRESS, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, ...(params ? { params } : {}) }),
  });
  const body = await res.text();
  const line = body.split('\n').find((l) => l.startsWith('data:'));
  const msg = JSON.parse(line ? line.slice(5) : body);
  if (!msg.result) fail(`the live server refused ${method}: ${body.slice(0, 200)}`);
  return msg.result;
}

/** Is this work copy the one that is running? Read from the live server itself. */
async function liveFromServer(model) {
  const git = (...a) => execFileSync('git', ['-C', model.dir, ...a], { encoding: 'utf8' }).trim();
  const head = git('rev-parse', 'HEAD');
  if (git('status', '--porcelain')) fail('--live: the server work copy has uncommitted changes, so it is not the deployed commit');
  const health = await (await fetch(HEALTH)).json();
  if (health?.build?.server !== head) fail(`--live: the server runs ${health?.build?.server}, the work copy is ${head}`);
  const init = await rpc('initialize', { protocolVersion: '2025-06-18', capabilities: {}, clientInfo: { name: 'build-docs', version: '1' } });
  if (init.serverInfo?.version !== model.version) fail(`--live: the server says version ${init.serverInfo?.version}, the work copy ${model.version}`);
  if ((init.instructions || '').trim() !== model.raw.instructions.trim()) fail('--live: the live handshake notes differ from the work copy');
  const { tools } = await rpc('tools/list');
  const pick = (t) => canon({ name: t.name, title: t.title, description: t.description, inputSchema: t.inputSchema, annotations: t.annotations });
  const mine = model.raw.tools.map(pick);
  const theirs = tools.map(pick);
  if (mine.length !== theirs.length || mine.some((x, i) => x !== theirs[i])) {
    const names = new Set(tools.map((t) => t.name));
    const diff = model.raw.tools.filter((t, i) => !names.has(t.name) || mine[i] !== theirs[i]).map((t) => t.name);
    fail(`--live: the live tool list differs from the work copy${diff.length ? `: ${diff.join(', ')}` : ''}`);
  }
  return { ok: true, why: `live: /healthz names ${head.slice(0, 7)}, tool list and handshake notes match` };
}

/** Is this version live? Read from the version's own heading in the server changelog. */
function liveState(version, changelog) {
  const heading = changelog.split('\n').find((line) => /^#{1,3}\s/.test(line) && line.split(/[\s()]+/).includes(version));
  if (!heading) return { ok: false, why: `the server changelog has no heading for version ${version}, so we cannot tell whether it is live` };
  if (NOT_LIVE.test(heading)) return { ok: false, why: `the server changelog marks version ${version} "not yet live" (its heading reads: ${heading.replace(/^#+\s*/, '')})` };
  return { ok: true };
}

/** Swap the example time zone in every string the server gave us. */
function swapExamples(value) {
  const hits = EXAMPLES.map(() => 0);
  const walk = (v) => {
    if (typeof v === 'string') {
      EXAMPLES.forEach(([from, to], i) => {
        const parts = v.split(from);
        hits[i] += parts.length - 1;
        v = parts.join(to);
      });
      const left = v.match(EXAMPLE_LEFTOVERS);
      if (left) fail(`an example swap missed "${left[0]}" in the server's words: "${v.slice(Math.max(0, left.index - 40), left.index + 40)}"`);
      return v;
    }
    if (Array.isArray(v)) return v.map(walk);
    if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    return v;
  };
  const out = walk(value);
  EXAMPLES.forEach(([from], i) => {
    if (!hits[i]) fail(`an example swap no longer matches the server's words: "${from}". The server changed its example; remove the swap.`);
  });
  return out;
}

/** The question a tool's description opens with. */
function questionOf(tool) {
  const i = tool.description.indexOf('?');
  if (i < 0) fail(`${tool.name}: the description does not open with a question`);
  return tool.description.slice(0, i + 1);
}

const cell = (s) => String(s).replace(/\|/g, '\\|').replace(/\s*\n\s*/g, ' ');

function checkGroups(model, groups) {
  const byName = new Map(model.tools.map((t) => [t.name, t]));
  const seen = new Set();
  for (const half of ['open', 'account']) {
    for (const g of groups[half]) {
      for (const name of g.tools) {
        const t = byName.get(name);
        if (!t) fail(`groups.json names ${name}, which the server does not list`);
        if (seen.has(name)) fail(`groups.json lists ${name} twice`);
        if (t.account !== (half === 'account')) fail(`groups.json puts ${name} under "${half}", and the server says otherwise`);
        seen.add(name);
      }
    }
  }
  const missing = model.tools.filter((t) => !seen.has(t.name)).map((t) => t.name);
  if (missing.length) fail(`groups.json is missing: ${missing.join(', ')}`);
  return byName;
}

function counts(model) {
  const account = model.tools.filter((t) => t.account).length;
  return { total: model.tools.length, open: model.tools.length - account, account };
}

function readmeBlock(model, groups) {
  const byName = checkGroups(model, groups);
  const table = (g) => [
    `**${g.heading}**`,
    '',
    '| Tool | The question it answers | Name |',
    '| --- | --- | --- |',
    ...g.tools.map((n) => { const t = byName.get(n); return `| ${cell(t.title)} | ${cell(questionOf(t))} | \`${t.name}\` |`; }),
    '',
  ].join('\n');
  return [
    '',
    'Some tools are open: no account, no sign-in. The rest need a Celestium account.',
    `This list is built from the server's own tool list, version ${model.version}. Every tool, with its inputs, is in [docs/tools.md](docs/tools.md).`,
    '',
    '### Open tools',
    '',
    ...groups.open.map(table),
    '### Tools that need a Celestium account',
    '',
    ...groups.account.map(table),
  ].join('\n');
}

function typeOf(schema) {
  if (schema.enum) return schema.enum.map((v) => `\`${v}\``).join(', ');
  if (schema.type === 'array') return `list of ${schema.items?.type || 'values'}`;
  if (schema.type === 'integer' && (schema.minimum !== undefined || schema.maximum !== undefined)) return `whole number, ${schema.minimum} to ${schema.maximum}`;
  if (schema.type === 'integer') return 'whole number';
  if (schema.type === 'boolean') return 'true or false';
  if (schema.type === 'object') return 'object';
  return schema.type || 'value';
}

function inputsTable(schema, personNote) {
  const required = new Set(schema.required || []);
  const rows = Object.entries(schema.properties || {}).map(([name, s]) => {
    const isPerson = s.type === 'object' && s.properties?.birth_date;
    const what = isPerson ? `${s.description} ${personNote}` : (s.description || '');
    return `| \`${name}\` | ${isPerson ? 'birth data' : cell(typeOf(s))} | ${required.has(name) ? 'yes' : 'no'} | ${cell(what)} |`;
  });
  return ['| Input | Kind | Required | What it is |', '| --- | --- | --- | --- |', ...rows].join('\n');
}

function toolsDoc(model) {
  const withBirth = model.tools.find((t) => t.inputSchema.properties?.birth);
  if (!withBirth) fail('no tool takes birth data; the birth data section has nothing to read');
  const person = withBirth.inputSchema.properties.birth;
  const personRequired = new Set(person.required || []);
  const section = (t) => [
    `### ${t.title}`,
    '',
    `\`${t.name}\``,
    '',
    t.description,
    '',
    `- Account: ${t.account ? 'needs a Celestium account' : 'none needed'}`,
    `- ${t.annotations.readOnlyHint ? 'Reads only: it works out an answer and returns it.' : 'Saves something: see the description.'}`,
    ...(t.annotations.readOnlyHint && t.annotations.idempotentHint === false ? ['- Each call is a new draw or a new cast for the present moment.'] : []),
    '',
    inputsTable(t.inputSchema, 'See [Birth data](#birth-data).'),
    '',
  ].join('\n');
  return [
    '# Tools',
    '',
    '<!-- Built by scripts/build-docs.mjs from the server\'s tool list. Edit the server, not this file. -->',
    '',
    `These are the tools at server version ${model.version}. Some are open: no account, no sign-in. The rest need a Celestium account.`,
    '',
    'Each description below is the one the server sends your assistant, word for word. It opens with the question the tool answers, then says what the tool needs.',
    '',
    'A tool marked "Reads only" saves no page. To work an answer out, the server keeps short-lived copies; [What reaches us](../README.md#what-reaches-us) says which, and for how long.',
    '',
    `Address: \`${ADDRESS}\``,
    '',
    '## Birth data',
    '',
    'Many tools take `birth`, and a few take `partner` for a second person. Both have the same fields. The server describes them this way:',
    '',
    `> ${person.description}`,
    '',
    '| Field | Kind | Required | What it is |',
    '| --- | --- | --- | --- |',
    ...Object.entries(person.properties).map(([name, s]) => `| \`${name}\` | ${cell(typeOf(s))} | ${personRequired.has(name) ? 'yes' : 'no'} | ${cell(s.description || '')} |`),
    '',
    '## Open tools',
    '',
    ...model.tools.filter((t) => !t.account).map(section),
    '## Tools that need a Celestium account',
    '',
    ...model.tools.filter((t) => t.account).map(section),
  ].join('\n').replace(/\n+$/, '\n');
}

function pasteBlock(instructions) {
  let text = instructions;
  for (const [from, to] of REWRITES) {
    if (!text.includes(from)) fail(`a rewrite no longer matches the server's words: "${from}"`);
    text = text.split(from).join(to);
  }
  if (/\bthe person\b/i.test(text)) fail('the server says "the person" somewhere no rewrite covers; add a rewrite');
  return `${OPENING}\n\n${text}`;
}

function instructionsDoc(model) {
  const block = pasteBlock(model.instructions);
  const length = [...block].length.toLocaleString('en-US');
  return [
    '# Instructions for your assistant',
    '',
    '<!-- Built by scripts/build-docs.mjs from the server\'s own guidance. Edit the server, not this file. -->',
    '',
    `When an assistant connects to Celestium, our server hands it a short set of notes on how to use the tools. This page shows those notes as the server sends them at version ${model.version}, then the same notes rewritten so you are the one speaking, ready to paste.`,
    '',
    '## Paste this into your assistant',
    '',
    'Some assistants read our notes on their own. Pasting them into your assistant\'s standing instructions makes sure of it. This is the same text with "the person" turned into "me".',
    '',
    '```text',
    block,
    '```',
    '',
    `The block is ${length} characters long and holds no birth data. Give yours in the chat when you want a reading about you.`,
    '',
    'Where to paste it in each assistant: [celestium.me/mcp/instructions/](https://celestium.me/mcp/instructions/).',
    '',
    '## What the server tells every assistant',
    '',
    'These are the server\'s words, unchanged.',
    '',
    '```text',
    model.instructions,
    '```',
    '',
    `## Starter prompts (${model.prompts.length})`,
    '',
    'The server also offers these prompts. An assistant that shows prompts lets you pick one; in any other assistant you can type the same words.',
    '',
    ...model.prompts.flatMap((p) => [
      `### ${p.title}`,
      '',
      p.description,
      '',
      '```text',
      p.text,
      '```',
      '',
    ]),
  ].join('\n').replace(/\n+$/, '\n');
}

function swap(page, inner) {
  const i = page.indexOf(START);
  const j = page.indexOf(END);
  if (i < 0 || j < i) fail(`README.md has no ${START} ... ${END} span`);
  return `${page.slice(0, i + START.length)}\n${inner}\n${page.slice(j)}`;
}

function guard(name, text) {
  for (const [re, what] of GUARDS) {
    const m = text.match(re);
    if (m) fail(`${name} would print ${what}: "${text.slice(Math.max(0, m.index - 40), m.index + 40).replace(/\n/g, ' ')}"`);
  }
}

function writeAtomic(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.tmp-${process.pid}`;
  fs.writeFileSync(tmp, content);
  fs.renameSync(tmp, file);
}

const args = process.argv.slice(2);
const check = args.includes('--check');
const server = args.find((a) => !a.startsWith('--'));
const draft = args.includes('--draft');
if (!server) { console.error('usage: node scripts/build-docs.mjs <server-work-copy> [--check [--draft]]'); process.exit(2); }

const model = await readServer(server);
if (args.includes('--live')) {
  model.live = await liveFromServer(model);
  console.log(`build-docs: ${model.live.why}`);
}
const groups = JSON.parse(fs.readFileSync(path.join(REPO, 'scripts/groups.json'), 'utf8'));
// Compute every file first; write nothing until all of them exist.
const readmePath = path.join(REPO, 'README.md');
const out = {
  'docs/tools.md': toolsDoc(model),
  'docs/instructions.md': instructionsDoc(model),
  'README.md': swap(fs.readFileSync(readmePath, 'utf8'), readmeBlock(model, groups)),
};
for (const [name, text] of Object.entries(out)) guard(name, text);

const c = counts(model);
const summary = `${c.total} tools (${c.open} open, ${c.account} account), ${model.prompts.length} starter prompts, server version ${model.version}`;
if (check) {
  const drift = Object.entries(out).filter(([name, text]) => {
    const file = path.join(REPO, name);
    return !fs.existsSync(file) || fs.readFileSync(file, 'utf8') !== text;
  }).map(([name]) => name);
  if (drift.length) fail(`out of date against the server: ${drift.join(', ')}. Server has ${summary}.`);
  console.log(`docs match the server: ${summary}`);
  if (!model.live.ok && !draft) {
    console.error('');
    console.error('build-docs: NOT READY TO PUBLISH.');
    console.error(`build-docs: ${model.live.why}.`);
    console.error('build-docs: these docs describe a server that people cannot reach yet. Publish after that version is live, or rebuild from the live server. See PUBLISH-CHECK.md.');
    console.error('build-docs: to check only that the docs match the server while drafting, add --draft.');
    process.exit(1);
  }
  if (!model.live.ok) console.error(`build-docs: warning, not ready to publish: ${model.live.why}.`);
} else {
  for (const [name, text] of Object.entries(out)) writeAtomic(path.join(REPO, name), text);
  console.log(`docs built: ${summary}`);
  if (!model.live.ok) console.error(`build-docs: warning, not ready to publish: ${model.live.why}. See PUBLISH-CHECK.md.`);
}
