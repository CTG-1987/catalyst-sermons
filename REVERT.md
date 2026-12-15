# Catalyst Network site - revert / remove notes

Everything for this network lives in two folders plus one GitHub repo. Nothing in the Harvest Network data
(/workspace/harvest-sermons), site (/workspace/harvest-sermons-site, CTG-1987/harvest-sermons) or routines was changed.

## Undo a bad weekly update
```
cd /workspace/catalyst-sermons-site && git log --oneline | head   # find the last good commit
git revert --no-edit <bad-commit> && git push origin main
```
The data folder keeps the archive: restore `sermon_index.json` from `backups/` (weekly.sh does not overwrite backups)
or rebuild it from `backfill_raw/` with `venv/bin/python scripts/backfill.py` (parse only, no network) followed by a
collect run.

## Remove the network completely
1. Delete the weekly routine for Catalyst (if one was created).
2. Turn off Pages / delete the repo (needs the owner's OK): `gh repo delete CTG-1987/catalyst-sermons`.
3. Remove /workspace/catalyst-sermons-site and /workspace/catalyst-sermons.
Harvest keeps working unchanged; the only link between the two is a cross-link on the Catalyst page.

## Transcription
Never enabled for this network. If anyone ever wants it, it would be a deliberate change to `network.json` and
`scripts/guard.py` and must not reuse Harvest's daily caption allowance.

## Bulletin songs and bulletin sermon details (added Dec 2026)
Song titles (titles only, never lyrics) and blank sermon title / scripture / preacher fills come from each church's own
public bulletins. They live in separate files and are merged into the site only at build time. sermon_index.json is not changed.

Data files (in /workspace/catalyst-sermons/enrichment/, internal, not copied to the site repo):
- <church-slug>_songs.json - per church: bulletins, song titles, matched cards ("videos"), unmatched services, bulletin details.
- bulletin_details.json - overlay keyed by card id; each entry has field, value, source_url and bulletin_date.
- bulletin_songs_cache/ - downloaded bulletins and listing snapshots (Rockford snapshots build up history week by week).
- bulletin_songs_log.json - bulletins skipped or unclear.
- loose_ends.json, loose_ends.md - internal loose-ends list (unmatched services, skipped bulletins), with first_seen and resolved.
- bulletin_song_pins.json - manual pins ({"pins": [{"church_slug", "date", "archive_row_id"}]}); bulletin_song_attachments.json - remembered attachments.

Switches in network.json:
- use_bulletin_songs (true/false) and bulletin_songs_churches (per church slug).
- use_bulletin_details (true/false) and bulletin_details_churches (per church slug).
Set a switch to false and rebuild (venv/bin/python scripts/build_site.py) to hide that data; the files can stay.

Scripts: scripts/bulletin_parsers.py, scripts/bulletin_songs_collect.py (--mode weekly|backfill, --rematch-only, --no-network),
scripts/loose_ends.py. scripts/build_site.py and site_template/app.js / style.css show songs as "Songs: ..." and use filled details.
scripts/weekly.sh runs the weekly bulletin collection and loose ends before the build.

Remove completely:
1. Set use_bulletin_songs and use_bulletin_details to false in network.json (or delete those keys).
2. Remove the two bulletin lines and the loose-ends line from scripts/weekly.sh.
3. Optionally delete the enrichment files listed above and restore scripts/build_site.py and site_template from the first build commit.
4. Rebuild and push the site.

### Sources used (Dec 2026) and how to switch each one off
Per-church switches in network.json (songs and details are separate): fourth-reformed-church, fellowship-reformed-church-hudsonville,
rockford-reformed-church, first-reformed-church-portage, lifeline-community-church (details also: community-reformed-church-zeeland).
- Fourth Reformed, Fellowship Hudsonville, Community Zeeland: bulletin PDFs on the church site (Zeeland: details only, its bulletin lists no songs).
- Rockford: the current bulletin page, plus the dated Spotify playlists linked from rockfordreformedchurch.org/sundays/songs (track titles only, last ~5 Sundays;
  the bulletin wins for the same date; a playlist may omit songs that are not on Spotify).
- First Reformed Portage: bulletin posts (PDF until Nov 2025, page images read by OCR after; a few obvious OCR letter confusions are fixed in fix_ocr_title()).
- Lifeline: the one current bulletin PDF linked from /weekly-bulletin ("Today's message / Today's worship" lines). Only the current week is online, so history builds weekly.
To drop one church: set its switch to false and rebuild. To drop only the Spotify part for Rockford: delete enrichment/bulletin_songs_cache/rockford-reformed-church/spotify_*.json
and the rockford_spotify() call in scripts/bulletin_songs_collect.py, then run bulletin_songs_collect.py --rematch-only and rebuild.
Orchard Hill bulletins were checked and NOT used: no song lists, and the "Bible Reading" line often differs from the sermon passage.



---

## Bible passage browsing (added Dec 2026): flag and how to undo

Flag in `network.json`: `"enable_bible_passages": true`. Metadata only; nothing here touches transcripts, captions or the guard.
- What it does: `scripts/build_site.py` writes `passages.html` into the site folder (pick a book, then a chapter; every sermon touching it across all churches, counts per book and chapter, an "other" list for unclear lines)
  and adds a "Browse by Bible passage" link to the header of `index.html` (placeholder `%%PGLINK%%` in `site_template/index.html`). It uses the same rows as the main page, so bulletin scripture fills are included, and is rebuilt on every build (`scripts/weekly.sh` already runs the build and `git add -A`).
- Parser and page generator: `scripts/bible_passages.py` (standard library only, no network, identical to the copy in Harvest). Anything unclear goes to "other" and is never guessed.
- Undo: set the flag to false (or delete the key) and rebuild: `cd /workspace/catalyst-sermons && venv/bin/python scripts/build_site.py`. The build deletes `passages.html` and the header link; then commit and push the site repo (`git add -A && git commit -m "Remove passages page" && git push origin main`).
- Files changed: `scripts/build_site.py` (one block after the years list, one line in the template replacements, one write after index.html), `site_template/index.html` (one placeholder line), `network.json` (flag). Backups from just before: `backups/passages-features-2026-12-14/`.
- Visitor-facing summary of the whole site: `/workspace/catalyst-sermons/FEATURES.md`.
