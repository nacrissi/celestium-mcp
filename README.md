<p><img src="assets/celestium-icon-512.png" alt="Celestium" width="96" height="96"></p>

# Celestium: Astrology & Timing

See when to act, by your birth chart. Plan with Western, Vedic and Chinese astrology.

This is the guide to Celestium's connector for AI assistants. It holds docs only. The server's code is not here.

## What it is

With Celestium connected, your assistant asks our engine for your chart or the sky, then reads you what comes back, instead of estimating it. A connector is what makes that possible: it gives your assistant tools it can call.

Celestium computes astrology and related traditions (BaZi, numerology, the Mayan day, tarot, the I Ching) from a real ephemeris. Our server tells your assistant to take every position, date and score from a tool.

Assistants call this a connector or an MCP server. It lives at one address:

```
https://mcp.celestium.me/mcp
```

New to this? Read [what a connector is](https://celestium.me/mcp/what-is-mcp/).

## Add it to your assistant

### Claude

Open [Celestium in Claude's connector directory](https://claude.ai/directory/celestium) and add it from there; there is nothing to paste. Add it on the web or in the desktop app, and it is there in the Claude app on your phone the next time you log in.

To add it by hand: open **Connectors**, choose **+ Add**, then **Add custom connector**. Paste the address, choose **Continue**, then **Add**.

### Claude Code

```
claude mcp add --transport http celestium https://mcp.celestium.me/mcp
```

Then type `/mcp` inside Claude Code to sign in. The open tools work without it.

### Other assistants

Every other assistant takes the same address. These are each maker's own steps, and we have not tested Celestium in these assistants yet.

**ChatGPT.** Celestium is not listed in ChatGPT. If you use ChatGPT's developer mode, give it the address above as a new connector and follow OpenAI's own steps.

**Cursor.** Add this to your `mcp.json`:

```json
{
  "mcpServers": {
    "celestium": {
      "type": "http",
      "url": "https://mcp.celestium.me/mcp"
    }
  }
}
```

**VS Code.** In the Command Palette, run **MCP: Add Server**, pick **HTTP (HTTP or Server-Sent Events)**, and paste the address.

**Perplexity.** Open **Plugins**, choose **Add custom**, then **Add MCP connector** and **Remote**. Paste the address, set Authentication to OAuth, then **Add as plugin** and **Connect**.

**Le Chat.** Open **Connectors**, choose **+ Add Connector**, open the **Custom MCP Connector** tab, name it with no spaces, paste the address, then **Connect**.

**Any other assistant.** If it can add a remote MCP server by address, give it the address above.

Once it is added, ask one question about your own chart, and build from there.

## What you can ask

<!-- generated:tools -->

Some tools are open: no account, no sign-in. The rest need a Celestium account.
This list is built from the server's own tool list, version 0.8.0. Every tool, with its inputs, is in [docs/tools.md](docs/tools.md).

### Open tools

**What does my birth chart say about me?**

| Tool | The question it answers | Name |
| --- | --- | --- |
| Natal reading | What does my birth chart say about me? | `get_natal_reading` |
| Natal chart | What is in my birth chart? | `get_natal_chart` |
| Human Design chart | What is my Human Design? | `get_human_design` |

**What does today hold for me?**

| Tool | The question it answers | Name |
| --- | --- | --- |
| Personal cosmic weather | What is the sky doing to my chart today? | `get_cosmic_weather` |
| Cosmic check-in | How is the sky meeting me right now? | `check_in` |

**Is this a good moment for it?**

| Tool | The question it answers | Name |
| --- | --- | --- |
| Rate this moment | Is now a good moment for this? | `rate_moment` |
| Best hours of the day | When are my best hours today for this? | `get_best_hours` |

**What is the sky doing right now?**

| Tool | The question it answers | Name |
| --- | --- | --- |
| The sky right now | What is the sky doing right now, for everyone? | `get_sky_now` |
| Planet positions | Where is each planet on a day? | `get_planet_positions` |
| Moon phase and sign | What is the Moon doing today? | `get_moon` |
| Void-of-course Moon windows | When is the Moon void of course? | `get_void_of_course_moon` |
| Retrogrades and shadows | Which planets are retrograde or in shadow? | `get_retrogrades` |

**When is the next eclipse or new Moon?**

| Tool | The question it answers | Name |
| --- | --- | --- |
| Upcoming eclipses | When are the next eclipses? | `get_eclipses` |
| New and full Moons | When are the next new and full Moons? | `get_lunations` |

**What does this eclipse mean?**

| Tool | The question it answers | Name |
| --- | --- | --- |
| Eclipse debrief | What does this eclipse mean? | `debrief_sky_event` |

**What planetary hour is it where I am?**

| Tool | The question it answers | Name |
| --- | --- | --- |
| Planetary hours | Which planet rules this hour? | `get_planetary_hours` |
| Sunrise and sunset | When does the Sun rise and set here? | `get_sunrise_sunset` |

**What practice fits today's sky?**

| Tool | The question it answers | Name |
| --- | --- | --- |
| Ritual for today's sky | What ritual fits today's sky? | `get_ritual` |

**What do other traditions say?**

| Tool | The question it answers | Name |
| --- | --- | --- |
| Numerology profile | What do my numbers say? | `get_numerology` |
| Mayan Tzolk'in day | What is the Mayan day? | `get_mayan_day` |

**What do the cards or the coins say?**

| Tool | The question it answers | Name |
| --- | --- | --- |
| Draw tarot cards | What do the cards say about this? | `draw_tarot` |
| Cast the I Ching | What does the I Ching say about this? | `cast_i_ching` |

**Can I keep this reading?**

| Tool | The question it answers | Name |
| --- | --- | --- |
| Save a shareable reading page | Can I get a link to keep or share my reading? | `save_reading_page` |

### Tools that need a Celestium account

**What is coming for me?**

| Tool | The question it answers | Name |
| --- | --- | --- |
| Transit report | What are the planets doing to my chart over these dates? | `get_transits` |
| Transit timeline | When do my transits happen over these dates? | `get_transit_timeline` |
| Transit themes | What bigger themes are my transits making? | `get_transit_themes` |
| Outer-planet transits in orb | Which slow planets are touching my chart now? | `get_transit_perfections` |

**What chapter of life am I in?**

| Tool | The question it answers | Name |
| --- | --- | --- |
| Time lords | Which planet rules this chapter of my life? | `get_time_lords` |
| Progressions and today's solar arc | How has my chart grown since birth? | `get_progressions` |
| Solar or lunar return | What does my solar or lunar return say? | `get_return_chart` |
| Year-ahead reading | What is my year ahead about? | `get_year_ahead` |

**When is a good time to do it?**

| Tool | The question it answers | Name |
| --- | --- | --- |
| Find good windows | When is a good time to do this? | `find_auspicious_windows` |

**What was that period about?**

| Tool | The question it answers | Name |
| --- | --- | --- |
| Review a period | What shaped this past week or month? | `review_period` |
| Correlate a journal with the sky | Do my journal days line up with the sky? | `correlate_journal` |
| Common threads across traditions | What do the traditions agree on today? | `find_common_threads` |

**How do we fit together?**

| Tool | The question it answers | Name |
| --- | --- | --- |
| Compare two charts | How do our two charts meet? | `compare_charts` |

**Where would life feel different?**

| Tool | The question it answers | Name |
| --- | --- | --- |
| Relocated chart | How does my chart change if I live there? | `get_relocated_chart` |
| Score a location | How good is this place for me? | `score_location` |
| Rank travel destinations | Where in the world suits my chart for these dates? | `find_travel_destinations` |

**What do the finer techniques show in my chart?**

| Tool | The question it answers | Name |
| --- | --- | --- |
| Advanced chart technique | What do the finer techniques show in my chart? | `get_chart_technique` |
| Sidereal positions | Where are the planets in the sidereal zodiac? | `get_sidereal_positions` |
| Heliacal phases | Which planets are rising or setting with the Sun? | `get_heliacal_phases` |

**What does another tradition say?**

| Tool | The question it answers | Name |
| --- | --- | --- |
| Horary question | What does the sky say about my question, asked now? | `ask_horary` |
| BaZi Four Pillars | What do my Four Pillars say? | `get_bazi` |

<!-- /generated:tools -->

## Tools that need an account

Some tools need a Celestium account. Ask your assistant for one of them. If you are not signed in yet, it asks you to connect your account. You sign in on Celestium's own sign-in page, outside the chat, so your assistant never sees your password.

Not signed in? The open tools keep working, with no account.

## Birth data

A chart needs a birth date, and the latitude and longitude of the birthplace. Name the city you were born in. We don't look place names up, so your assistant turns the city into coordinates, and it should tell you which place it used.

Don't know your birth time? It still works, with less. The birth time and its time zone make the houses, the Ascendant and the time lords exact. Without a time, the answer tells you which parts it could not give.

## Help your assistant use it well

Our server gives every assistant a short set of notes when it connects. You can paste the same notes into your assistant's instructions, written so you are the one speaking: [docs/instructions.md](docs/instructions.md).

## What reaches us

Of your conversation, we see only what your assistant puts into a tool call, such as a birth date, a pair of coordinates or a question. We never receive the rest.

When you are signed in, your assistant also sends a sign-in token with each call. We use it to find your account and check which tools it can use. We do not see your password.

Each request leaves one line in our log: the route it came in on, and the name your assistant's app gives itself (its user-agent). The log never holds your IP address or what you sent. We also keep a daily count of calls, with no personal data.

Every tool but one only reads: it works out an answer and returns it. Save a shareable reading page is the only tool that saves a page, and your assistant is told to call it only when you ask for a link.

Working an answer out leaves short-lived copies. To compute a chart we write a temporary file and delete it within half an hour. Answers are held in memory so a repeated question is fast, and that memory is never written to disk. Most answers stay there for up to 6 hours, and an answer for "now" for one minute. A list of eclipses or of new and full Moons holds no birth data and stays for up to 7 days. Check-ins, journal comparisons, and tarot, I Ching and horary casts are never held.

The full detail is in the [privacy policy for AI assistants](https://mcp.celestium.me/privacy).

## Docs in this repo

- [docs/tools.md](docs/tools.md): every tool, the question it answers, and its inputs.
- [docs/instructions.md](docs/instructions.md): the notes for your assistant, and the starter prompts.
- [CHANGELOG.md](CHANGELOG.md): what changed, by server version.

On the site: [Celestium in your AI assistant](https://celestium.me/mcp/), [what a connector is](https://celestium.me/mcp/what-is-mcp/), [instructions for your assistant](https://celestium.me/mcp/instructions/).

## Help

Write to us through [celestium.me/support](https://celestium.me/support/). Our [terms](https://celestium.me/terms/) cover the service.

Readings are for reflection and self-understanding, not prediction, and not medical, legal or financial advice.

## License

All rights reserved. You may read these docs, link to them and follow the install steps. See [LICENSE.md](LICENSE.md).
