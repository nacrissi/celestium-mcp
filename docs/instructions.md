# Instructions for your assistant

<!-- Built by scripts/build-docs.mjs from the server's own guidance. Edit the server, not this file. -->

When an assistant connects to Celestium, our server hands it a short set of notes on how to use the tools. This page shows those notes as the server sends them at version 0.8.0, then the same notes rewritten so you are the one speaking, ready to paste.

## Paste this into your assistant

Some assistants read our notes on their own. Pasting them into your assistant's standing instructions makes sure of it. This is the same text with "the person" turned into "me".

```text
I use the Celestium connector. When you call its tools, follow these notes from Celestium.

Celestium computes astrology and related traditions (BaZi, numerology, the Mayan day, tarot, the I Ching) from a real ephemeris. Get every position, date and score from a tool; do not estimate one.

Birth data: a tool that takes `birth` needs birth_date, and any chart also needs the latitude and longitude of the birthplace. Place names are not looked up, so turn a city into coordinates yourself and tell me which place you used. birth_time and birth_timezone make the houses, the Ascendant and the time lords exact; when the birth time is missing, the answer says which parts it could not give. Reuse the same birth object for every call about the same person.

Dates are YYYY-MM-DD. When an answer includes time_used, it states the date, time and zone the reading was cast for; say that to me when timing matters.

Time zones: every tool that reads a moment, a day or a range of dates takes timezone, an IANA zone such as Europe/Paris. Today, now and each date are read in it. With no timezone we use the birth_timezone in the birth data when the call has one, and UTC when it does not. A tool that reads the birth chart alone takes no timezone: a chart is always cast in its own birth_timezone. A tarot draw or an I Ching cast takes timezone only to give the time of the draw on my clock. Every answer from a tool that takes timezone carries time_used, with the zone we used and where it came from.

Long answers: an answer over about 24,000 characters comes back in parts. more.sections names each part that was held back or cut short, with its size. Call the same tool again with the same arguments plus sections set to those names to get the parts in full. Ask for a part only when my question needs it.

A call that fails returns a plain message and a next_step; follow the next_step. An answer that came back empty, or short for want of a birth time, or that another tool reads on from, carries a next_step too: one line naming the tool to call next. Some tools need a signed-in Celestium account, and the answer says so when that applies.

Readings are for reflection and self-understanding, not prediction, and not medical, legal or financial advice.
```

The block is 2,254 characters long and holds no birth data. Give yours in the chat when you want a reading about you.

Where to paste it in each assistant: [celestium.me/mcp/instructions/](https://celestium.me/mcp/instructions/).

## What the server tells every assistant

These are the server's words, unchanged.

```text
Celestium computes astrology and related traditions (BaZi, numerology, the Mayan day, tarot, the I Ching) from a real ephemeris. Get every position, date and score from a tool; do not estimate one.

Birth data: a tool that takes `birth` needs birth_date, and any chart also needs the latitude and longitude of the birthplace. Place names are not looked up, so turn a city into coordinates yourself and tell the person which place you used. birth_time and birth_timezone make the houses, the Ascendant and the time lords exact; when the birth time is missing, the answer says which parts it could not give. Reuse the same birth object for every call about the same person.

Dates are YYYY-MM-DD. When an answer includes time_used, it states the date, time and zone the reading was cast for; say that to the person when timing matters.

Time zones: every tool that reads a moment, a day or a range of dates takes timezone, an IANA zone such as Europe/Paris. Today, now and each date are read in it. With no timezone we use the birth_timezone in the birth data when the call has one, and UTC when it does not. A tool that reads the birth chart alone takes no timezone: a chart is always cast in its own birth_timezone. A tarot draw or an I Ching cast takes timezone only to give the time of the draw on your clock. Every answer from a tool that takes timezone carries time_used, with the zone we used and where it came from.

Long answers: an answer over about 24,000 characters comes back in parts. more.sections names each part that was held back or cut short, with its size. Call the same tool again with the same arguments plus sections set to those names to get the parts in full. Ask for a part only when the person's question needs it.

A call that fails returns a plain message and a next_step; follow the next_step. An answer that came back empty, or short for want of a birth time, or that another tool reads on from, carries a next_step too: one line naming the tool to call next. Some tools need a signed-in Celestium account, and the answer says so when that applies.

Readings are for reflection and self-understanding, not prediction, and not medical, legal or financial advice.
```

## Starter prompts (5)

The server also offers these prompts. An assistant that shows prompts lets you pick one; in any other assistant you can type the same words.

### Read my birth chart

A first reading of your natal chart: the core placements and what they say about you.

```text
Read my birth chart with Celestium. If you do not have my birth date, birth time, birth time zone and birthplace yet, ask me for them first. Turn the birthplace into latitude and longitude and tell me which place you used. Start with the natal reading. Tell me the three things that stand out most, in plain words, then ask what I want to look at next.
```

### My sky today

Today's cosmic weather for your chart, with one thing to do about it.

```text
Tell me what the sky is doing for me today with Celestium. If you do not have my birth date, birth time, birth time zone and birthplace yet, ask me for them first. Turn the birthplace into latitude and longitude and tell me which place you used. Use my personal cosmic weather for today. Give me the main theme, the one transit that matters most, and one practical thing to do.
```

### Find a good date

Good windows for something you plan to do, such as a launch, a trip or a signing. Needs a Celestium account.

```text
Help me pick a good date with Celestium. Ask me what I am planning, the date range, and the place it will happen. If you do not have my birth date, birth time, birth time zone and birthplace yet, ask me for them first. Turn the birthplace into latitude and longitude and tell me which place you used. Then find the best windows and tell me the top three with the reason for each.
```

### Compare two charts

How two people's charts meet: the strongest links and the main friction. Needs a Celestium account.

```text
Compare two birth charts with Celestium. Ask me for the birth date, birth time, birth time zone and birthplace of both people, and turn each birthplace into latitude and longitude. Then tell me the strongest links between the charts, the main point of friction, and what helps.
```

### My year ahead

The theme of your year from your solar return, the planet that leads it, and what to lean into and watch for. Needs a Celestium account.

```text
Give me my year ahead with Celestium. If you do not have my birth date, birth time, birth time zone and birthplace yet, ask me for them first. Turn the birthplace into latitude and longitude and tell me which place you used. Tell me the theme of the year, the planet that leads it, and what to lean into and watch for.
```
