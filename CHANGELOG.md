# Changelog

These docs are rebuilt from the server's own tool list. The server version a build came from is at the top of [docs/tools.md](docs/tools.md).

This page keeps the changes that matter to someone using the connector, newest first. The address has not changed: `https://mcp.celestium.me/mcp`.

## Version 0.8.0

**A change for anyone who reads the answers in code.** Every answer key is now snake_case. `interAspects` is `inter_aspects`, `planetA` is `planet_a`, `stationRxDate` is `station_rx_date`, and so on. One name is kept as it was: `harmonyScore`. The wait on a rate-limit or engine-busy refusal is `retry_after_ms`. A client that reads the old names needs the new ones.

- Four new open tools: Best hours of the day (`get_best_hours`), Upcoming eclipses (`get_eclipses`), New and full Moons (`get_lunations`), and Human Design chart (`get_human_design`).
- Human Design chart gives your type, authority, profile, definition, the nine centers, channels and gates. It needs a birth time.
- Find good windows (`find_auspicious_windows`) has a new `hours` setting. Set it to `waking` to keep only the part of each window from 7 AM to 10 PM local time. The default, `all`, searches every hour.
- One time zone rule. Every tool that reads a moment, a day or a range of dates takes `timezone`. With none, we use the `birth_timezone` in the birth data, and UTC when there is none. Each of those answers carries `time_used`.
- An answer that came back empty, or short for want of a birth time, or that another tool reads on from, carries a `next_step`: one line naming the tool to call next.
- Rate this moment and Cosmic check-in take two more intents, `home` and `community`. Best hours of the day takes them too.

## Version 0.7.0

- Long answers come back in parts. Parts held back or cut short are named under `more.sections`, with their size. The same call plus `sections` returns them in full.
- The server sends usage notes and five starter prompts when an assistant connects. Both are in [docs/instructions.md](docs/instructions.md).
- A failed call returns a plain message and a `next_step`.

## Version 0.6.0

- Separate tools replace the single `celestium` tool. Some are open; the rest need a Celestium account.
- Sign-in is asked for only when a tool that needs an account is called.
