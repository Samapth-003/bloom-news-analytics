# Bloom News Analytics

Function 18 of Bloom, a set of separate tools for Indian markets. This one works entirely on its own.

Tone, events, topics and repeated stories in Indian business news, company by company, in English and Hindi.

## What it does

- Tone that understands finance: a loss that narrows is good, a profit that falls is bad, and "no fraud" is not fraud
- English, Hindi and Hindi typed in English letters
- The words behind every label, so you can check it
- Copies of one story from several sources grouped and counted once
- Each article identified by company, so one report about two companies counts for both
- Events such as orders, results, fund raising, penalties and resignations, and rupee amounts
- Topics, sources, daily counts and words that are becoming more common

## Use it

**On a phone, tablet or computer.** Serve this folder from any web host, GitHub Pages included, and open `index.html`. Your browser can install it to the home screen, and it keeps working offline. Files you load stay on your device.

**On your own computer.** With Node 22.13 or newer and nothing to install:

```sh
npm start        # opens a local server and prints its address
npm test
node cli.js src/sample.json
```

Opening `index.html` by double-clicking does not work, because browsers block script modules on `file://` pages. Use `npm start`.

**From code.**

```js
import { run } from "./src/index.js";
const { summary, records, notes } = run(input);
```

`input` is `{ news, companies, instrument, category, source, country, days, asOf }`. `news` are function 02 records: `{ uid, instrument, title, summary, at, source: { name, url }, category, country }`. `companies` is `[{ key, name }]`. `tone`, `events` and `amounts` can be imported on their own.

## Data

The page opens with sample data: invented companies, prices and events, always labelled. Load a list of articles as CSV or JSON.


## Files

| Path | Holds |
|---|---|
| `src/index.js` | The calculations. No network, storage or clock |
| `src/page.js` | The page |
| `src/lib.js`, `src/kit.js`, `src/kit.css` | File reading, statistics, forms and charts |
| `shared/` | Unmodified copies of the Bloom contract files |
| `server.js` | Optional server for the Bloom dashboard (`POST /v2/run`) |
| `test/` | Tests, including published worked examples where there are any |

For study and record keeping. Not investment or tax advice. It places no orders.
