# Catalyst Network Sermons (ARC)

Sermon **metadata** archive for the Michigan Catalyst Network of the Alliance of Reformed Churches (ARC).

- Live site: https://reformedsermonarchive.org/catalyst-sermons/
- Repo: https://github.com/CTG-1987/catalyst-sermons (GitHub Pages, branch `main`, root)
- Sister site: [Harvest Network Sermons (ARC)](https://reformedsermonarchive.org/harvest-sermons/)

What is listed: title, date, preacher, scripture, link, short description and church, only as each church publishes them
(blank when the source doesn't say). Sources: public church websites, YouTube channel RSS feeds and listings, and podcast
feeds. Facebook is never collected.

**No transcripts.** This network is metadata only by design: no captions are fetched, no transcripts are generated or
stored, and there is no transcript search. The pipeline enforces this in code (`scripts/guard.py`, `network.json`
`"transcripts": false`).

## How the page stays small
- `index.html` (~30 KB) holds the layout, the church directory and per-church/per-year counts, but no sermon rows.
- Browsing downloads one year file at a time (`data/y<year>.json`) and only the years the current page needs.
- Search uses [Pagefind](https://pagefind.app) over the metadata: a search downloads small index chunks plus one small
  fragment for each result shown (50 per page).
- `data/catalyst-sermons.csv` is the full archive, downloaded only when someone taps "Download CSV".

## Data folder (on the bot's computer): /workspace/catalyst-sermons
| File | Purpose |
|---|---|
| network.json | network config (name, site, pacing, **transcripts: false**) |
| sources.json | living list of churches and their sources (built by scripts/build_sources.py) |
| sermon_index.json | the archive: `items` dict keyed by id (`yt:<videoId>`, `pod:<link>`) |
| sermons_archive.csv | CSV export of the archive |
| digests/<date>.json/.md | weekly digests |
| backfill_raw/ | raw channel listings / podcast feeds used by the backfill |
| collection_log.jsonl | one line per run: requests, YouTube requests, blocks, errors, counts |
| fetch_state.json | YouTube cooldown after a block (24 h) |

## Weekly run
```
bash /workspace/catalyst-sermons/scripts/weekly.sh
```
(collect last 8 days -> build site -> isolation check -> commit + push the site repo).
