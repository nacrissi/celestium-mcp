# Tools

<!-- Built by scripts/build-docs.mjs from the server's tool list. Edit the server, not this file. -->

These are the tools at server version 0.8.0. Some are open: no account, no sign-in. The rest need a Celestium account.

Each description below is the one the server sends your assistant, word for word. It opens with the question the tool answers, then says what the tool needs.

A tool marked "Reads only" saves no page. To work an answer out, the server keeps short-lived copies; [What reaches us](../README.md#what-reaches-us) says which, and for how long.

Address: `https://mcp.celestium.me/mcp`

## Birth data

Many tools take `birth`, and a few take `partner` for a second person. Both have the same fields. The server describes them this way:

> Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact.

| Field | Kind | Required | What it is |
| --- | --- | --- | --- |
| `name` | string | no | First name, only to address the reading. |
| `birth_date` | string | yes | YYYY-MM-DD. |
| `birth_time` | string | no | Local time at the birthplace, 24-hour HH:MM. Omit if unknown. |
| `birth_timezone` | string | no | IANA zone the birthplace uses, e.g. Europe/Paris for Paris. |
| `latitude` | number | no | Birthplace latitude, north positive. |
| `longitude` | number | no | Birthplace longitude, east positive. |
| `birth_location` | string | no | Label only; not looked up. |
| `house_system` | `placidus`, `whole`, `porphyry`, `equal` | no | Defaults to placidus; whole is Whole Sign. |

## Open tools

### Cosmic check-in

`check_in`

How is the sky meeting me right now? Needs nothing; birth data makes it personal. Gives the Moon and the sky in words, a moment verdict for the intent and a matched ritual practice. With birth data, a partner adds the links between your charts that the day touches. For a day of transits use get_cosmic_weather; to score one moment, rate_moment. For reflection, not medical, legal or financial advice.

- Account: none needed
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | no | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `partner` | birth data | no | The second person's birth data; coordinates in decimal degrees. See [Birth data](#birth-data). |
| `mood` | string | no | Optional; reflected back, never stored. |
| `focus` | string | no | Optional; reflected back, never stored. |
| `intent` | `commit`, `connect`, `launch`, `create`, `invest`, `travel`, `heal`, `home`, `community`, `general` | no | What the moment is for. Defaults to general. |
| `local_hour` | whole number, 0 to 23 | no | Local hour (0-23), to pick a ritual for the time of day. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to birth_timezone, else UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Personal cosmic weather

`get_cosmic_weather`

What is the sky doing to my chart today? Needs birth data. Gives the day's Moon, your transits and insights by area of life; a partner adds the links between your charts that the day touches. For reflection, not medical, legal or financial advice.

- Account: none needed
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | yes | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `partner` | birth data | no | The second person's birth data; coordinates in decimal degrees. See [Birth data](#birth-data). |
| `date` | string | no | YYYY-MM-DD. Defaults to today. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to birth_timezone, else UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Natal chart

`get_natal_chart`

What is in my birth chart? Needs birth data. Gives the whole chart: planets, houses, angles, aspects, lots and the timing techniques (profections, firdaria, zodiacal releasing, dasha), led by a short line on each key part. For every placement read in full, use get_natal_reading. For reflection, not medical, legal or financial advice.

- Account: none needed
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | yes | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Human Design chart

`get_human_design`

What is my Human Design? Needs birth data with a birth time. Gives your type, authority, profile and definition, with a short line on the type and the authority; the nine centers, defined or open; the channels and the gates waiting on a partner gate; your gates, at birth or about three months before; and the four gates of your cross. For the astrological birth chart use get_natal_chart. For reflection, not medical, legal or financial advice.

- Account: none needed
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | yes | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Natal reading

`get_natal_reading`

What does my birth chart say about me? Needs birth data. Gives every placement with its planet meaning, sign expression, and house domain, plus chart patterns (stelliums, grand trines, t-squares) interpreted. For the timing techniques and every raw position, use get_natal_chart. For reflection, not medical, legal or financial advice.

- Account: none needed
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | yes | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Rate this moment

`rate_moment`

Is now a good moment for this? Needs birth data. Scores one moment, now or a date and time, for an intent: a tiered verdict, its reasons, and what the moment suits for that intent. To search dates for the best one, use find_auspicious_windows. For reflection, not medical, legal or financial advice.

- Account: none needed
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | yes | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `intent` | `commit`, `connect`, `launch`, `create`, `invest`, `travel`, `heal`, `home`, `community`, `general` | no | What the moment is for. Defaults to general. |
| `date` | string | no | YYYY-MM-DD. Defaults to today. |
| `time` | string | no | HH:MM in timezone (else birth_timezone, else UTC). No date or time: now. A date only: 12:00. |
| `latitude` | number | no | Latitude of the place. |
| `longitude` | number | no | Longitude of the place. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to birth_timezone, else UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Best hours of the day

`get_best_hours`

When are my best hours today for this? Needs a place as latitude and longitude, or birth data, which makes it personal. Ranks the hours of one day, sunrise to the next sunrise, for an intent: each stretch with its verdict, and its reason when one sets it apart; the stretches above and below the rest; and, when a timezone is sent, which of them fall in your waking hours. A day that reads close to even says so. To score one exact time, use rate_moment. For reflection, not medical, legal or financial advice.

- Account: none needed
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | no | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `intent` | `commit`, `connect`, `launch`, `create`, `invest`, `travel`, `heal`, `home`, `community`, `general` | no | What the day is for. Defaults to general. |
| `date` | string | no | YYYY-MM-DD. Defaults to today. |
| `latitude` | number | no | Latitude of where you are. Defaults to the birthplace. |
| `longitude` | number | no | Longitude of where you are. Defaults to the birthplace. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to birth_timezone, else UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### The sky right now

`get_sky_now`

What is the sky doing right now, for everyone? Needs nothing. Gives the aspects between planets, each with its orb, applying or separating, and its meaning; where every planet sits; and whether it is a day or night chart. A place adds houses and angles. For your own chart use get_cosmic_weather; for the Moon alone, get_moon. For reflection, not medical, legal or financial advice.

- Account: none needed
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `date` | string | no | YYYY-MM-DD. Defaults to today. |
| `time` | string | no | HH:MM in timezone (else UTC). No date or time: now. A date only: 12:00. |
| `latitude` | number | no | Latitude of the place. |
| `longitude` | number | no | Longitude of the place. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Planet positions

`get_planet_positions`

Where is each planet on a day? Needs nothing. Gives signs, degrees and the Moon phase. For aspects and meanings use get_sky_now. For reflection, not medical, legal or financial advice.

- Account: none needed
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `date` | string | no | YYYY-MM-DD. Defaults to today. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Moon phase and sign

`get_moon`

What is the Moon doing today? Needs nothing. Gives the Moon's phase, sign and void-of-course status. For void windows over days use get_void_of_course_moon; for coming new and full Moons, get_lunations. For reflection, not medical, legal or financial advice.

- Account: none needed
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `date` | string | no | YYYY-MM-DD. Defaults to today. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Void-of-course Moon windows

`get_void_of_course_moon`

When is the Moon void of course? Needs nothing. Gives the void-of-course windows over a date range, one row per day. For reflection, not medical, legal or financial advice.

- Account: none needed
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `start` | string | no | Window start, YYYY-MM-DD. |
| `end` | string | no | Window end, YYYY-MM-DD. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Retrogrades and shadows

`get_retrogrades`

Which planets are retrograde or in shadow? Needs nothing. Gives retrograde and shadow phases on a date, for all planets or one. For reflection, not medical, legal or financial advice.

- Account: none needed
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `date` | string | no | YYYY-MM-DD. Defaults to today. |
| `planet` | `mercury`, `venus`, `mars`, `jupiter`, `saturn`, `uranus`, `neptune`, `pluto`, `chiron` | no | One planet only. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Upcoming eclipses

`get_eclipses`

When are the next eclipses? Needs nothing. Gives solar and lunar eclipses from start_date (today by default) to end_date, or the next count: each with its date and time in UTC, and in your timezone when one is sent; its kind in plain words; its sign and degree; the lunar node it falls near; and its magnitude (umbral or penumbral for a lunar eclipse). The magnitude is our own figure and may differ slightly from published tables. Dates run from 1900 to 2100; one search covers at most 5 years. For reflection, not medical, legal or financial advice.

- Account: none needed
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `start_date` | string | no | First day to search, YYYY-MM-DD, from 1900-01-01 to 2100-12-31. Defaults to today in timezone. |
| `end_date` | string | no | Last day to search, YYYY-MM-DD, at most 5 years after start_date and no later than 2100-12-31. Send end_date or count, not both. With neither, the search runs one year. |
| `count` | whole number, 1 to 20 | no | How many eclipses from start_date on (1-20). |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### New and full Moons

`get_lunations`

When are the next new and full Moons? Needs nothing. Gives each one from start_date (today by default) to end_date, or the next count: the phase, its date and time in UTC, and in your timezone when one is sent, and the sign and degree of the Moon. Dates run from 1900 to 2100; one search covers at most 2 years. For reflection, not medical, legal or financial advice.

- Account: none needed
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `start_date` | string | no | First day to search, YYYY-MM-DD, from 1900-01-01 to 2100-12-31. Defaults to today in timezone. |
| `end_date` | string | no | Last day to search, YYYY-MM-DD, at most 2 years after start_date and no later than 2100-12-31. Send end_date or count, not both. With neither, the search runs six months. |
| `count` | whole number, 1 to 48 | no | How many new and full Moons from start_date on (1-48). |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Planetary hours

`get_planetary_hours`

Which planet rules this hour? Needs latitude and longitude. Gives the planetary hours for a day at a location. For reflection, not medical, legal or financial advice.

- Account: none needed
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `date` | string | no | YYYY-MM-DD. Defaults to today. |
| `latitude` | number | yes | Latitude of the place. |
| `longitude` | number | yes | Longitude of the place. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Sunrise and sunset

`get_sunrise_sunset`

When does the Sun rise and set here? Needs latitude and longitude. Gives sunrise and sunset times for a date there. For reflection, not medical, legal or financial advice.

- Account: none needed
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `date` | string | no | YYYY-MM-DD. Defaults to today. |
| `latitude` | number | yes | Latitude of the place. |
| `longitude` | number | yes | Longitude of the place. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Ritual for today's sky

`get_ritual`

What ritual fits today's sky? Needs nothing. Gives step-by-step ritual practices matched to the sky: a new or full Moon ritual on those days, an eclipse ritual on an eclipse, a retrograde review while a planet is retrograde or stationing, a seasonal ritual on the day the Sun enters a new season, and grounding, transit and integration practices any day. Each says what in the sky it matches. For reflection, not medical, legal or financial advice.

- Account: none needed
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `type` | `lunar`, `grounding`, `transit`, `retrograde`, `integration`, `seasonal` | no | Kind of ritual. |
| `max_minutes` | whole number, 1 to 120 | no | Longest ritual, in minutes. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Draw tarot cards

`draw_tarot`

What do the cards say about this? Needs nothing. Gives an auditable draw of 1 to 3 major arcana cards with meanings, upright or reversed. A question is echoed, never stored. Each draw is new. For reflection, not medical, legal or financial advice.

- Account: none needed
- Reads only: it works out an answer and returns it.
- Each call is a new draw or a new cast for the present moment.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `count` | whole number, 1 to 3 | no | Cards to draw (1-3). Defaults to 1. |
| `question` | string | no | Optional; echoed back, never stored. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it gives the draw's time on your clock beside UTC. Defaults to UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Cast the I Ching

`cast_i_ching`

What does the I Ching say about this? Needs nothing. Gives an auditable three-coin cast: the primary hexagram with judgment and image; when lines change, their counsel and the transformed hexagram. An optional question is echoed, never stored. Each cast is new. For reflection, not medical, legal or financial advice.

- Account: none needed
- Reads only: it works out an answer and returns it.
- Each call is a new draw or a new cast for the present moment.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `question` | string | no | Optional; echoed back, never stored. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it gives the draw's time on your clock beside UTC. Defaults to UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Mayan Tzolk'in day

`get_mayan_day`

What is the Mayan day? Needs nothing; birth data adds your own sign. Gives today's day sign and trecena, each with its interpretation, and your natal galactic signature when birth data is given. For reflection, not medical, legal or financial advice.

- Account: none needed
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | no | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `date` | string | no | YYYY-MM-DD. Defaults to today. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to birth_timezone, else UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Numerology profile

`get_numerology`

What do my numbers say? Needs birth_date only, no place. Gives the life path and personal year, month and day numbers, each interpreted; add name for the expression, soul urge and personality numbers. For reflection, not medical, legal or financial advice.

- Account: none needed
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | yes | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `date` | string | no | YYYY-MM-DD. Defaults to today. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to birth_timezone, else UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Eclipse debrief

`debrief_sky_event`

What does this eclipse mean? Needs the eclipse date. By default it reads the eclipse for everyone: its sign, its node and what it asks of all of us. With birth data, and a signed-in account with access, it is personalized to the chart: which house it lights up, which of your planets it touches, and how to work it. To find eclipse dates, use get_eclipses. For reflection, not medical, legal or financial advice.

- Account: none needed
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | no | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `date` | string | yes | Eclipse date, YYYY-MM-DD. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to birth_timezone, else UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Save a shareable reading page

`save_reading_page`

Can I get a link to keep or share my reading? Needs birth data. Creates a shareable, unlisted, auto-expiring web page of a natal chart and reading, and returns its link. A page saved without a signed-in account cannot be taken down before it expires. Only call when the person asks for one. For reflection, not medical, legal or financial advice.

- Account: none needed
- Saves something: see the description.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | yes | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `ttl_days` | whole number, 1 to 365 | no | Days until the page expires (1-365). Defaults to 90. |
| `burn` | true or false | no | View-once page: deleted the first time the link is opened. |
| `e2ee` | true or false | no | Encrypt at rest; the key lives only in the link fragment. |

## Tools that need a Celestium account

### Compare two charts

`compare_charts`

How do our two charts meet? Needs both people's birth data. Gives synastry, composite or Davison. With a kind of relationship (bond), the synastry pairs are also read through it. For reflection, not medical, legal or financial advice. Needs a Celestium account.

- Account: needs a Celestium account
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | yes | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `partner` | birth data | yes | The second person's birth data; coordinates in decimal degrees. See [Birth data](#birth-data). |
| `method` | `synastry`, `composite`, `davison` | no | Synastry reads how the two charts interact. Composite makes the relationship its own chart, from the midpoints. Davison casts it for the midpoint in time and place of the two births, and needs both birth times. |
| `bond` | `general`, `romance`, `friendship`, `family`, `business` | no | Kind of relationship the synastry is read through. For each pair that has it, adds how the pair works inside that kind of bond; romance also adds how the pair moves under its aspect. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Transit report

`get_transits`

What are the planets doing to my chart over these dates? Needs birth data. Gives the full transit report to your natal chart over a window. For dated events use get_transit_timeline; for how transits combine, get_transit_themes; for the outer planets on one day, get_transit_perfections. For reflection, not medical, legal or financial advice. Needs a Celestium account.

- Account: needs a Celestium account
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | yes | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `start` | string | no | Window start, YYYY-MM-DD. |
| `end` | string | no | Window end, YYYY-MM-DD. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to birth_timezone, else UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Transit timeline

`get_transit_timeline`

When do my transits happen over these dates? Needs birth data with a birth time. Gives a transit timeline to your chart over a window, event by event. For what each transit means, use get_transits. For reflection, not medical, legal or financial advice. Needs a Celestium account.

- Account: needs a Celestium account
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | yes | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `start` | string | no | Window start, YYYY-MM-DD. |
| `end` | string | no | Window end, YYYY-MM-DD. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to birth_timezone, else UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Transit themes

`get_transit_themes`

What bigger themes are my transits making? Needs birth data. Gives compound transit dynamics: how simultaneous transits combine into larger themes. For reflection, not medical, legal or financial advice. Needs a Celestium account.

- Account: needs a Celestium account
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | yes | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `date` | string | no | YYYY-MM-DD. Defaults to today. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to birth_timezone, else UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Outer-planet transits in orb

`get_transit_perfections`

Which slow planets are touching my chart now? Needs birth data. Gives the outer-planet transits to your chart on a date, each with its orb and whether it is applying or separating. For reflection, not medical, legal or financial advice. Needs a Celestium account.

- Account: needs a Celestium account
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | yes | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `date` | string | no | YYYY-MM-DD. Defaults to today. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to birth_timezone, else UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Time lords

`get_time_lords`

Which planet rules this chapter of my life? Needs birth data with a birth time. Gives time-lord techniques: profections, firdaria, zodiacal releasing. For reflection, not medical, legal or financial advice. Needs a Celestium account.

- Account: needs a Celestium account
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | yes | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `date` | string | no | YYYY-MM-DD. Defaults to today. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to birth_timezone, else UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Progressions and today's solar arc

`get_progressions`

How has my chart grown since birth? Needs birth data. Gives secondary progressions for a date, plus solar-arc directions for today (these need the birth time). For reflection, not medical, legal or financial advice. Needs a Celestium account.

- Account: needs a Celestium account
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | yes | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `date` | string | no | YYYY-MM-DD. Defaults to today. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to birth_timezone, else UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Solar or lunar return

`get_return_chart`

What does my solar or lunar return say? Needs birth data with a birth time. Gives the return charts, each with its debrief. For the year in one reading, use get_year_ahead. For reflection, not medical, legal or financial advice. Needs a Celestium account.

- Account: needs a Celestium account
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | yes | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `return_type` | `solar`, `lunar` | no | Solar is the yearly return of the Sun; lunar is the monthly return of the Moon. Defaults to solar. |
| `date` | string | no | YYYY-MM-DD. Defaults to today. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to birth_timezone, else UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Year-ahead reading

`get_year_ahead`

What is my year ahead about? Needs birth data. Gives the current solar-return debrief (theme, headline, what to lean into, what to watch for) woven with the profection year lord and firdaria chapter. Without a birth time, it gives only what your birth date can show of the year lords, and no solar return. For reflection, not medical, legal or financial advice. Needs a Celestium account.

- Account: needs a Celestium account
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | yes | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `date` | string | no | YYYY-MM-DD. Defaults to today. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to birth_timezone, else UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Find good windows

`find_auspicious_windows`

When is a good time to do this? Needs birth data and an activity. Finds auspicious windows over a date range, each with a verdict. Every hour of the day is searched unless hours is waking. To score one moment, use rate_moment. For reflection, not medical, legal or financial advice. Needs a Celestium account.

- Account: needs a Celestium account
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | yes | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `activity` | `marriage`, `business`, `travel`, `legal_matter`, `creative_work`, `investment`, `medical_treatment`, `home_property`, `community`, `spiritual_practice` | yes | What the window is for. |
| `start` | string | no | Window start, YYYY-MM-DD. |
| `end` | string | no | Window end, YYYY-MM-DD. |
| `limit` | whole number, 1 to 20 | no | Most windows (1-20). Defaults to 10. |
| `latitude` | number | no | Latitude of where it will happen. Defaults to the birthplace. |
| `longitude` | number | no | Longitude of where it will happen. Defaults to the birthplace. |
| `hours` | `all`, `waking` | no | All ranks every hour of the day, and is the default. Waking keeps only the part of each window from 7 AM to 10 PM local time, in timezone, or in birth_timezone when no timezone is sent. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to birth_timezone, else UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Review a period

`review_period`

What shaped this past week or month? Needs birth data. Reviews a period against your chart: the transit events that shaped it, their guidance, reflection prompts, and an integration practice. For reflection, not medical, legal or financial advice. Needs a Celestium account.

- Account: needs a Celestium account
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | yes | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `period` | `week`, `month` | no | A week is 7 days and a month is 30, ending on date. Ignored when start and end are given. |
| `date` | string | no | YYYY-MM-DD. Defaults to today. |
| `start` | string | no | Window start, YYYY-MM-DD. |
| `end` | string | no | Window end, YYYY-MM-DD. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to birth_timezone, else UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Correlate a journal with the sky

`correlate_journal`

Do my journal days line up with the sky? Needs birth data and entries. Send up to 100 entries and get which transits to your chart were active around each entry and how they line up with what you reported. For reflection, not medical, legal or financial advice. Needs a Celestium account.

- Account: needs a Celestium account
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | yes | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `entries` | list of object | yes | Journal entries; analyzed and returned, never stored. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to birth_timezone, else UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Common threads across traditions

`find_common_threads`

What do the traditions agree on today? Needs no birth data. Gives each tradition (Moon, Tzolk'in, numerology when a birth date is given, plus any tarot draw or I Ching cast you pass) surfaced whole and attributed, with a thin woven layer that names a shared theme when they rhyme and says so when they diverge. A synthesis, not a verdict; nothing is stored. For reflection, not medical, legal or financial advice. Needs a Celestium account.

- Account: needs a Celestium account
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | no | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `date` | string | no | YYYY-MM-DD. Defaults to today. |
| `tarot` | object | no | A draw_tarot answer to weave in. |
| `iching` | object | no | A cast_i_ching answer to weave in. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to birth_timezone, else UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Relocated chart

`get_relocated_chart`

How does my chart change if I live there? Needs birth data and the place's latitude and longitude. With a birth time, it leads with any of your planets on an angle there, then the day's transits to your chart's angles, each weighted, and their total. For one score per area of life use score_location; to search the world, find_travel_destinations. For reflection, not medical, legal or financial advice. Needs a Celestium account.

- Account: needs a Celestium account
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | yes | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `latitude` | number | yes | Latitude of the place. |
| `longitude` | number | yes | Longitude of the place. |
| `city` | string | no | Place name, only to label the answer. |
| `date` | string | no | YYYY-MM-DD. Defaults to today. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to birth_timezone, else UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Score a location

`score_location`

How good is this place for me? Needs birth data and the place's latitude and longitude. Gives a relocation score for your chart there, area by area of life. For reflection, not medical, legal or financial advice. Needs a Celestium account.

- Account: needs a Celestium account
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | yes | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `latitude` | number | yes | Latitude of the place. |
| `longitude` | number | yes | Longitude of the place. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Rank travel destinations

`find_travel_destinations`

Where in the world suits my chart for these dates? Needs birth data with a birth time. Gives world cities ranked for your chart over a travel window. For reflection, not medical, legal or financial advice. Needs a Celestium account.

- Account: needs a Celestium account
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | yes | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `start` | string | no | Window start, YYYY-MM-DD. |
| `end` | string | no | Window end, YYYY-MM-DD. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to birth_timezone, else UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Horary question

`ask_horary`

What does the sky say about my question, asked now? Needs the question, the house of the matter, latitude and longitude. Casts a horary chart for this moment: verdict, timing estimate, and the traditional considerations interpreted. Each cast is new and never reused, and promises no outcome. For reflection, not medical, legal or financial advice. Needs a Celestium account.

- Account: needs a Celestium account
- Reads only: it works out an answer and returns it.
- Each call is a new draw or a new cast for the present moment.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `question` | string | yes | The question, in one sentence; echoed back, never stored. |
| `house` | whole number, 1 to 12 | yes | House of the matter (1-12). |
| `latitude` | number | yes | Latitude of the place. |
| `longitude` | number | yes | Longitude of the place. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### BaZi Four Pillars

`get_bazi`

What do my Four Pillars say? Needs no birth data, but birth data makes it personal. Gives day master, the four pillars and ten gods, each with its interpretation, plus the luck pillars (ten-year periods) as stem and branch. Without birth data, today only. For reflection, not medical, legal or financial advice. Needs a Celestium account.

- Account: needs a Celestium account
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | no | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `gender` | `male`, `female` | no | Sets the direction of the luck pillars, as BaZi counts them. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to birth_timezone, else UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Sidereal positions

`get_sidereal_positions`

Where are the planets in the sidereal zodiac? Needs no birth data. Gives sidereal positions for a date in the lahiri, raman or kp system. With birth data it also gives your natal sidereal chart: each planet's sidereal sign with its interpretation, plus the lagna and whole-sign houses when the birth time is known. Without a birth time, a planet that changes sign during the birth day (often the Moon) is marked uncertain, with each sign it could be in. For reflection, not medical, legal or financial advice. Needs a Celestium account.

- Account: needs a Celestium account
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | no | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `date` | string | no | YYYY-MM-DD. Defaults to today. |
| `system` | `lahiri`, `raman`, `kp` | no | Ayanamsha: lahiri (default), raman or kp (Krishnamurti). |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to birth_timezone, else UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Heliacal phases

`get_heliacal_phases`

Which planets are rising or setting with the Sun? Needs no birth data or place. Gives the heliacal rising and setting phases of the five visible planets on a date. They depend on the Sun-planet angle only, so no place is needed. For reflection, not medical, legal or financial advice. Needs a Celestium account.

- Account: needs a Celestium account
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `date` | string | no | YYYY-MM-DD. Defaults to today. |
| `latitude` | number | no | Ignored; no place is needed. |
| `longitude` | number | no | Ignored; no place is needed. |
| `planet` | `mercury`, `venus`, `mars`, `jupiter`, `saturn` | no | One planet only. |
| `timezone` | string | no | IANA zone, e.g. Europe/Paris; it sets today, now and the local times. Defaults to UTC. |
| `sections` | list of string | no | Names in more.sections to get in full. |

### Advanced chart technique

`get_chart_technique`

What do the finer techniques show in my chart? Needs birth data and a technique: Uranian midpoints, harmonic charts, antiscia, or declination (parallels and out-of-bounds). For reflection, not medical, legal or financial advice. Needs a Celestium account.

- Account: needs a Celestium account
- Reads only: it works out an answer and returns it.

| Input | Kind | Required | What it is |
| --- | --- | --- | --- |
| `birth` | birth data | yes | Birth data. Charts also need the birthplace latitude and longitude in decimal degrees. birth_time and birth_timezone make houses, angles and time lords exact. See [Birth data](#birth-data). |
| `technique` | `midpoints`, `harmonic`, `antiscia`, `declination` | yes | Midpoints: Uranian midpoints; harmonic: a harmonic chart; antiscia: solstice mirror points; declination: parallels and out-of-bounds planets. |
| `number` | whole number, 1 to 360 | no | Harmonic number (harmonic only). |
| `orb` | number | no | Orb in degrees (antiscia only). |
| `sections` | list of string | no | Names in more.sections to get in full. |
