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


---

## Preacher pages, church pages, Reformed standards index and scripture links (added Dec 15 2026): flags and how to undo

Flags in network.json (all independent; each off = nothing is written and the files are deleted on the next build):
  "enable_preacher_pages": true     -> preachers.html (index + one section per preacher at preachers.html#<slug>)
  "enable_church_pages": true       -> churches.html + churches/<church>.html (one page per directory church)
  "enable_confessions_index": true  -> confessions.html, built only when at least one sermon names a Reformed standard (otherwise the page is not written)
  "enable_scripture_links": true    -> scripture-links.js (every scripture reference becomes a tap target with an NIV / ESV sheet that opens BibleGateway in a new tab)
Metadata only: nothing here touches transcripts, captions or the guard. No Bible text is stored. sermon_index.json is only read.

Code (standard library only; identical copies in /workspace/harvest-sermons/scripts/): scripts/site_extras.py (orchestrator, called once from build_site.py), preacher_pages.py,
church_pages.py, confessions_index.py, pages_common.py, scripture_links.py. bible_passages.py gained two optional arguments and a .scr class on its scripture line.
Hand-reviewed data file: enrichment/preacher_aliases.json (exclude / map / merge lists; delete an entry to undo a merge). Logs written on every build:
enrichment/people_merge_log.json and enrichment/people_church_confessions_report.json.

### Turn one feature off
1. Set its flag to false (or delete the key) in network.json.
2. Rebuild + publish (scripts/weekly.sh does the same on Monday): cd /workspace/catalyst-sermons && venv/bin/python scripts/build_site.py && venv/bin/python scripts/check_isolation.py
   cd /workspace/catalyst-sermons-site && git add -A && git commit -m "Turn off <feature>" && git pull --ff-only && git push origin main
   The build deletes that feature's files and its header links.

### Full undo of the code
Backups from just before: backups/people-church-confessions-2026-12-15/ (scripts/, site_template/, network.json, FEATURES.md, REVERT.md, README.md, previous index.html and passages.html).
Restore scripts/build_site.py and scripts/bible_passages.py from there, delete scripts/{site_extras,preacher_pages,church_pages,confessions_index,pages_common,scripture_links}.py and
enrichment/preacher_aliases.json, remove the four flags, rebuild, then in the site repo delete preachers.html churches.html churches/ confessions.html scripture-links.js and publish.
Files changed in build_site.py: a per-entry list _recs.append(...) in the rows loop, one try-block before the Bible passage block (calls site_extras.run), two arguments to
bible_passages.build_page, the extra link row (PG_LINK) and a script tag added to index.html just before it is written.


---

## Series pages, per-sermon pages, git-size check (added Dec 15 2026): flags and how to undo

Flags in network.json (each off = nothing is written and the files are deleted on the next build):
  "enable_series_pages": true  -> series.html + "Series:" tags/links (explicit series text only; per church; never guessed)
  "enable_sermon_pages": true  -> s/<slug>.html for every regular sermon (about 9,950 small files), sermon-page.css/.js, sitemap.xml, robots.txt, and the "Details" links. OFF removes them all.
Slug: the YouTube video id for yt: ids, otherwise x + the first 9 hex characters of sha1(sermon id). Pages contain no build time (a rebuild changes only pages whose data changed). Metadata only: no transcripts or captions anywhere;
the player is a tap-to-load youtube-nocookie embed. scripts/weekly.sh (build_site.py) regenerates them and git add -A stages deletions.
Git size: scripts/site_git_trim.py (Harvest-style) is called at the end of weekly.sh. It only REPORTS the .git size unless network.json has "git_trim_enabled": true (then, above git_trim_mb = 400, it squashes history older than the
newest git_keep_commits = 5 commits into one base commit, keeps a bundle backup in backups/, verifies the files are identical and force-pushes). Left OFF because the user's force-push approval so far covers the Harvest site repo only.
Turn off pages: set the flag(s) false, rebuild + publish as above. Full undo: backups/series-sermon-pages-2026-12-15/ holds the previous scripts/, site_template/, network.json and docs; restore, delete series_index.py series_pages.py
sermon_pages.py site_git_trim.py, remove the flags and the last two lines of weekly.sh, rebuild, delete s/ series.html sermon-page.* sitemap.xml robots.txt in the site repo.
Changes in build_site.py: _SP_ON + pages_common import, slug appended to each row (dropped from the data file unless it cannot be derived from the YouTube url), 'id','prec','songs' added to _recs, extra argument to site_extras.run, META 'sp'.
site_template/app.js + style.css: Details link. NOTE: pages_common.py still contains the shared transcript-viewer code (used by Harvest only); it is never written for Catalyst (no transcript data is passed) and the guard check passes.


---

## Clickable confession references (added Dec 15 2026): flag and how to undo

Flag: "enable_confession_links": true (Harvest: enrichment/pilot_config.json; Catalyst: network.json). Off = confession-links.js is deleted on the next build and the references go back to plain text / plain links to confessions.html.
Code: scripts/confession_links.py (writes confession-links.js; the page-number table is inside it), the "Standards:" chips in pages_common.py (cards), sermon_pages.py (chips + description), confessions_index.py (Great Lakes Catechism detection, .ev text scanned).
Source: the five PDFs on https://arc21.org/creeds-confessions (https://arc21.org/s/HeidelbergCatechism.pdf, BelgicConfession.pdf, CanonsofDordt.pdf, Belhar-Confession_1986.pdf, great_lakes_catechism_on_marriage_and_sexuality_update-2.pdf),
downloaded Dec 15 2026 to /workspace/people-church-work/arc/. They are the CRC/RCA edition (Heidelberg 49 pages, Belgic 44, Canons of Dort 31) and the Belhar (4) / Great Lakes (7) documents; the PDFs carry no copyright page, but they are modern
copyrighted translations/works, so NO standard text is stored or shown: the site only links to ARC's PDF at #page=N and states the page number. Page numbers are physical PDF pages found by scanning each PDF
(Lord's Day headings, "N Q." markers, "Article N", Canons "The ... Main Point" headings). To refresh after ARC replaces a PDF: re-download, re-run the scan (scripts in /workspace/people-church-work/pagemap2.py + mk_cl.py), and rebuild.
Great Lakes Catechism is detected only when named ("Great Lakes Catechism").


---

## Visit counting with GoatCounter (added Dec 15 2026): flag and how to undo

Flag: "enable_goatcounter": true and "goatcounter_code": "harvestsermons" (Catalyst: network.json). Dashboard: https://harvestsermons.goatcounter.com/ (account owned by the site owner; one code covers every network site, the stats keep each site apart by the page path, e.g. /catalyst-sermons/...).
What it adds: just before </body> on every generated page (main page, Bible passages, preachers, churches, series, standards and every s/<id>.html) one tiny inline script plus
<script data-goatcounter="https://harvestsermons.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>. GoatCounter sets no cookies and shows no banner. Nothing else is added.
Your own visits (updated Dec 15 2026): open https://reformedsermonarchive.org/catalyst-sermons/#toggle-goatcounter once on each browser/device (works on page load and when only the # part changes). A banner at the top (no alert(), which iPhone browsers can suppress) says whether counting is now off or on, with a close button and a Check status link; the # is then removed so a refresh does not toggle again. Reliable alternative: https://reformedsermonarchive.org/catalyst-sermons/counting.html shows this browser's status and has two big buttons (Don't count my visits / Count my visits). That page never loads count.js (it is not counted) and is not in sitemap.xml (it has noindex). It exists only while the flag is on (written by scripts/site_extras.py with gc_counting_page() in pages_common.py; removed on the next build when the flag is off). If a page was cached (GitHub Pages max-age 600 s), wait ten minutes or use counting.html.
localStorage belongs to the origin (reformedsermonarchive.org), so one toggle covers both the Harvest and Catalyst sites in that browser.
Code: scripts/pages_common.py (gc_snippet, GC_TAG, page()), scripts/sermon_pages.py (s/ pages), scripts/site_extras.py (sets GC_TAG), main page and passages page in scripts/build_site.py. Backups of the files before the change: backups/goatcounter-2026-12-15/.
### Turn it off
Set "enable_goatcounter": false in network.json, rebuild (bash scripts/weekly.sh, or venv/bin/python scripts/build_site.py) and push the site repo. Every page returns byte-identical to before (no script). Weekly rebuilds use the same flag, so they keep it off.
### Full undo of the code
Copy the files from backups/goatcounter-2026-12-15/ back over scripts/ (and the config file), rebuild and push. Past visit data stays in the GoatCounter account (delete the site there if wanted).

## Page search box (added Dec 15 2026): flag and how to undo
What it adds: one search box (id psq) at the top of the church pages (churches/<slug>.html), preachers.html, confessions.html and series.html. It searches only the sermons listed on that page by title, Bible passage ("John 3", "Jn 3:16", "Romans") and song title, in the browser, from data already on the page (the song titles are added to the page as a small list). New file on the site: page-search.js. METADATA ONLY: no transcripts, captions or transcript data, no Pagefind calls; the shared transcript code in pages_common.py is never switched on here because this network's build has no transcript data (tx is None). scripts/check_isolation.py and scripts/guard.py still pass.
Flag in network.json: "enable_page_search": true|false.
### Turn it off
Set "enable_page_search": false in network.json, rebuild (bash scripts/weekly.sh, or venv/bin/python scripts/build_site.py) and push the site repo. Every page returns byte-identical to before (apart from the build time) and page-search.js is removed. Weekly rebuilds use the same flag.
### Full undo of the code
Copy the files from backups/page-search-2026-12-15/ back over scripts/ (pages_common.py, church_pages.py, preacher_pages.py, confessions_index.py, series_pages.py, sermon_pages.py, site_extras.py) and network.json, rebuild and push. These seven files are identical copies of the Harvest ones; restore both networks together if you undo the code.


## Title opens the sermon page (flag enable_title_to_sermon_page, added 2026-12-15)
What it does: a sermon's TITLE links to its own page (s/<slug>.html) on the main list (site_template/app.js, patched at build time by build_site.py), church pages, preacher pages, standards page (pages_common.py) and the Bible passages page (bible_passages.py), whenever a sermon page exists (same test the old "Details" link used). The old "Details" link becomes a small original-source link ("YouTube" for YouTube links, otherwise "Source"). Sermons without a page keep the old title link. Series pages and page-search results already linked to the sermon page. site_template/app.js and all data files are untouched. METADATA ONLY, no transcripts.
Flag in network.json: "enable_title_to_sermon_page": true|false (also needs enable_sermon_pages).
### Turn it off
Set "enable_title_to_sermon_page": false in network.json, rebuild (bash scripts/weekly.sh, or venv/bin/python scripts/build_site.py) and push the site repo. Every page returns byte-identical to before (apart from the build time). Weekly rebuilds use the same flag.
### Full undo of the code
Copy the files from backups/title-link-2026-12-15/ back over scripts/ (pages_common.py, build_site.py, bible_passages.py, site_extras.py) and network.json, rebuild and push. pages_common.py, bible_passages.py and site_extras.py are identical copies of the Harvest ones; restore both networks together if you undo the code.


## Corrections inbox (flags enable_corrections_overlay and enable_corrections_link, added 2026-12-15)
What it does: (1) a "Send a correction" mailto link (reefpenguin45+corrections@mail.grokbot.com, prefilled subject with site, church and sermon title/date) in the footer of the main page, church pages and sermon pages (pages_common.py corr_link, church_pages.py, sermon_pages.py, build_site.py); (2) an overlay, corrections/corrections.json, of confirmed corrections from a church's official contacts (title, date, preacher, scripture, series, songs, source link, or hide one record), applied to COPIES of the records at build time by scripts/corrections_lib.py (called from build_site.py; series override in series_index.py). sermon_index.json and every other data file are never modified. Support files: corrections/official_contacts.json (addresses published on each church's own site), corrections/log.jsonl, corrections/PLAYBOOK.md, scripts/apply_correction.py, scripts/why_missing.py, scripts/build_official_contacts.py.
Flags in network.json: "enable_corrections_overlay": true|false and "enable_corrections_link": true|false.
### Turn it off
Link only: set "enable_corrections_link": false. Overlay only: set "enable_corrections_overlay": false (corrections stop applying and hidden sermons come back). Then rebuild (bash scripts/weekly.sh, or venv/bin/python scripts/build_site.py) and push the site repo. With both off every page is byte-identical to before (apart from the build time). Weekly rebuilds use the same flags. To undo one correction instead: python3 scripts/apply_correction.py remove --id cor-... and rebuild.
### Full undo of the code
Copy the files from backups/corrections-2026-12-15/ back over scripts/ (build_site.py, pages_common.py, church_pages.py, sermon_pages.py, site_extras.py, series_index.py) and network.json, delete scripts/corrections_lib.py, apply_correction.py, why_missing.py, build_official_contacts.py and the corrections/ folder if you also want the data gone, rebuild and push. pages_common.py, church_pages.py, sermon_pages.py, site_extras.py, series_index.py and corrections_lib.py are identical copies of the other network's; restore both networks together.


## Song pages (flag enable_song_pages, added 2026-12-15)
What it does: songs.html (every song title A-Z with how many services sang it, and a filter box) and songs/<slug>.html (every service that lists the song, newest first, with church and date, linking to the sermon page). Song titles on sermon pages and on the main-page cards (site_template/app.js, patched at build time) link to the song page. Titles are combined only when identical after ignoring case, accents and punctuation. Titles only, never lyrics; METADATA ONLY, no transcripts and no song times on this network. Song pages are in the sitemap and carry the GoatCounter snippet and the "Send a correction" link.
Flag in network.json: "enable_song_pages": true|false.
### Turn it off
Set "enable_song_pages": false in network.json, rebuild (venv/bin/python scripts/build_site.py, or bash scripts/weekly.sh) and push the site repo. Every page returns byte-identical to before (apart from the build time; verified 2026-12-15) and songs.html / songs/ are removed.
### Full undo of the code
Copy the files from backups/timestamps-songpages-2026-12-15/ back over scripts/ (pages_common.py, sermon_pages.py, site_extras.py, build_site.py) and network.json, delete scripts/song_pages.py, rebuild and push. pages_common.py, sermon_pages.py, site_extras.py and song_pages.py are identical copies of the Harvest ones; restore both networks together.

## Calendar view (flag enable_calendar_view, added 2026-12-15)
What it does: calendar.html, a month grid (previous / next month, month and year pickers) where each date with sermons shows its count. Tapping a date lists every church's sermon(s) that day, grouped by church (folded by church when a date has more than 40), with the title opening s/<id>.html (as on the other lists while enable_title_to_sermon_page is on), the preacher, the scripture and the small YouTube/Source link. It opens on the most recent Sunday with sermons; calendar.html#YYYY-MM-DD opens a date. By default it counts what the main list shows by default, including approximate-dated sermons, which carry the same ≈ and note as the main list; "Include upcoming & other uploads" adds the rest. "Calendar" is added to the browse links on the main page and the other pages, and calendar.html is in sitemap.xml. The data is embedded in the page (compact per-date lists); no external libraries. METADATA ONLY, as everywhere on this network. sermon_index.json is only read.
Code: scripts/calendar_pages.py (new, identical copy in the Harvest scripts/ folder), scripts/site_extras.py (flag, Calendar nav entry, writes/removes calendar.html), scripts/build_site.py (adds the category tag and approximate-date note to the in-memory records only). weekly.sh runs build_site.py, so the weekly run refreshes it.
Flag in network.json: "enable_calendar_view": true|false.
### Turn it off
Set "enable_calendar_view": false in network.json, rebuild (venv/bin/python scripts/build_site.py, or bash scripts/weekly.sh) and push the site repo. Every page returns byte-identical to before (apart from the build time and the build version stamp; verified 2026-12-15 by hashing every site file) and calendar.html is removed.
### Full undo of the code
Copy the files from backups/calendar-view-2026-12-15/ back: scripts/build_site.py and scripts/site_extras.py into scripts/, network.json (or just remove the "enable_calendar_view" line), FEATURES.md and REVERT.md; delete scripts/calendar_pages.py, rebuild and push. site_extras.py and calendar_pages.py are identical copies of the Harvest ones; restore both networks together.

## Calendar: estimated dates left off (option calendar_hide_approx, added 2026-12-15)
What it does: on the Catalyst calendar only, entries whose date is only an estimate (the ≈ entries, mostly dated from YouTube's relative upload age) are left out of calendar.html entirely: not on the month grid and not in the day lists, even with "Include upcoming & other uploads" on. A small line under the calendar says "About N older videos have no exact date and aren't shown here; they're on the main list." Dates that only had estimated entries disappear, and the default Sunday and the previous/next date buttons skip them. The main list and all other pages are unchanged. With the option on, the calendar shows 3,103 sermons on 721 dates (3,278 entries counting other uploads), and 7,632 estimated-date entries are left off (2026-12-15).
Code: scripts/calendar_pages.py and scripts/site_extras.py (identical copies of the Harvest ones; Harvest has no "calendar_hide_approx" setting, so its calendar is unchanged, verified byte-identical 2026-12-15).
### Turn it off
Set "calendar_hide_approx": false in network.json (or remove the line), rebuild (venv/bin/python scripts/build_site.py, or bash scripts/weekly.sh) and push the site repo. The calendar shows the estimated-date entries again, as before this change (verified 2026-12-15 by hashing every site file: identical apart from the build time).
### Full undo of the code
Copy the files from backups/calendar-view-2026-12-15/before-hide-approx/ back: scripts/calendar_pages.py and scripts/site_extras.py into scripts/, network.json, FEATURES.md and REVERT.md; rebuild and push. Because those two scripts are shared, copy them to the Harvest scripts/ folder as well.

## Exact upload dates for estimated-date entries (flag enable_exact_upload_dates, added 2026-12-15)
What it does: about 7,632 Catalyst entries had only an estimated date (YouTube's relative upload age, shown as ≈), so the calendar left them off. With Tom's approval (2026-12-15), a slow background pass opens each of those videos' public YouTube pages, one at a time with randomized delays, and records the exact upload date in enrichment/exact_dates_raw.jsonl. scripts/exact_dates_compile.py turns that into the overlay enrichment/exact_upload_dates.json. At build time, when "enable_exact_upload_dates" is true, the overlay is applied to the in-memory copies only, and only to entries whose stored date is an estimate. The date follows the collector's existing rules, using the exact upload date as the reference: a full date written in the title wins, then a full date in the first description lines, then a month and day in the title with the year taken from the exact upload, otherwise the exact upload date itself. Each overlay record stores its source (date_basis) and the exact upload date. Entries that already had an exact date are never changed, and a correction still wins. sermon_index.json is never modified. Resolved entries lose their ≈ and appear on the calendar; the calendar note's count of hidden videos shrinks automatically. METADATA ONLY: only dates, titles and the first description lines are kept; no media and no captions.
Code: scripts/exact_dates_fetch.py (polite resumable fetcher; stops on 429 / Google "sorry" pages and cools down; never contacts YouTube 01:15-02:35 ET; stops when enrichment/exact_dates_STOP exists), scripts/exact_dates_compile.py (offline overlay builder), scripts/exact_dates_publish.py and scripts/exact_dates_supervisor.sh (background recompile, rebuild, test, normal push), scripts/build_site.py (overlay step). Not part of weekly.sh, except that the weekly build applies the overlay while the flag is on.
Status and logs: enrichment/exact_dates_STATUS.txt, enrichment/exact_dates_fetch.log, enrichment/exact_dates_publish.log, enrichment/exact_dates_state.json, enrichment/exact_dates_publish.json.
Flag in network.json: "enable_exact_upload_dates": true|false.
### Turn it off
Set "enable_exact_upload_dates": false in network.json, rebuild (venv/bin/python scripts/build_site.py, or bash scripts/weekly.sh) and push the site repo. The site returns to the estimated dates, byte-identical to before this feature apart from the build time (verified 2026-12-15 by hashing every site file).
### Stop the background pass
touch /workspace/catalyst-sermons/enrichment/exact_dates_STOP (the supervisor and the fetcher exit at their next check).
### Full undo of the code
Stop the pass (above). Copy the files from backups/exact-dates-2026-12-15/ back: scripts/build_site.py into scripts/, network.json, FEATURES.md and REVERT.md (both copies). Delete scripts/exact_dates_fetch.py, scripts/exact_dates_compile.py, scripts/exact_dates_publish.py and scripts/exact_dates_supervisor.sh. The overlay files in enrichment/ (exact_dates_raw.jsonl, exact_upload_dates.json) can stay; they are ignored while the flag is off. Rebuild and push.

### Update 2026-12-15 evening: YouTube Data API v3 instead of watch pages (approved by Tom, t141u-t145u)
The slow watch-page pass was stopped (enrichment/exact_dates_STOP; it had resolved 14 entries before a YouTube block). The remaining entries were fetched with the official YouTube Data API v3 (videos.list, part=snippet,liveStreamingDetails, up to 50 ids per call) by scripts/exact_dates_api.py. The API key is read from the environment variable YOUTUBE_API_KEY only and is never written to disk. Records are appended to the same enrichment/exact_dates_raw.jsonl with source "youtube_data_api"; ids the API does not return are marked unavailable. scripts/exact_dates_compile.py now uses the live start time (Detroit local date) as the reference date when the video was a livestream, otherwise publishedAt (Detroit local date); the title/description rules are unchanged. Result: all 7,632 estimated entries resolved, 0 unavailable. The background supervisor is no longer used; the weekly build applies the overlay while the flag is on. Undo is unchanged (flag off, or restore backups/exact-dates-2026-12-15/ and delete scripts/exact_dates_api.py as well).

## Clickable preacher names (flag link_preacher_names, added 2026-12-15)
What it does: wherever a sermon shows its preacher, the name links to that preacher's section on the preachers page (preachers.html#<slug>, the same anchor the preachers page already uses), but only when that section exists. This covers the main list, Bible passages, calendar, church pages (recent sermons and the full list), the Reformed standards page, page-search results, series pages and song pages. Sermon pages already linked the preacher in their meta line (sermon_pages.py); that link is unchanged. Names with no section (series titles and other non-name values) stay plain text. No name text is changed, and first-name-only preachers are not merged (they link to their own church-specific section). Links use the normal link colour with a subtle dotted underline and work on iPhone; a click on a preacher link does not trigger anything else on the card.
The mapping comes from the preachers.html data of the same build (each preacher's "listed as" variants; first-name-only entries are matched per church). Apostrophes are compared loosely (' and ’).
preachers.html: when opened with a #hash (fresh load or hash change), the preacher's section opens as before, and preacher-links.js now scrolls that heading into view when it would sit in the lower part of the screen (mainly on phones) and highlights it with the soft background colour.
How: scripts/preacher_links.py (identical copy in the Harvest scripts folder) runs as the LAST step of scripts/build_site.py. It writes the static links into church, series and song pages and adds preacher-links.js plus one script tag (marked <!--plinks-->) to every page except counting.html and google83fbca4f7fc95e7a.html. preacher-links.js links the names on pages drawn by JavaScript after they are drawn or redrawn. No separate data file. sermon_index.json is only read.
Flag: "link_preacher_names" in network.json (default on when missing; it also needs enable_preacher_pages).
Verified 2026-12-15: with the flag false, a rebuild after a build with the flag on gave every site file byte-identical to the flag-off build, apart from the build time, and preacher-links.js was removed.
### Turn it off
Set "link_preacher_names": false in network.json, rebuild (cd /workspace/catalyst-sermons && venv/bin/python scripts/build_site.py) and push the site repo.
### Full undo of the code
Copy backups/preacher-links-2026-12-15/build_site.py back to scripts/build_site.py and remove the "link_preacher_names" line from network.json. Delete scripts/preacher_links.py. Rebuild and push. Remove this section and the FEATURES.md entry if wanted. Do not touch google83fbca4f7fc95e7a.html or counting.html.


## Description fills: blank preacher / scripture / sermon title from full YouTube descriptions (flag enable_description_fills, added 2026-12-15, approved by Tom)
What it does: enrichment/description_fills.json fills a sermon_title, scripture or pastor that is still blank after the archive value and the bulletin details (a correction still wins) with a value stated explicitly in the video's full YouTube description, through the same DETAILS/eff() layer the bulletin details use, so the list, sermon pages, preachers, calendar, passages and Pagefind search all pick it up. The descriptions come from enrichment/api_metadata.json (YouTube Data API v3 videos.list, metadata only, fetched 2026-12-15; the key is read from the environment variable YOUTUBE_API_KEY only and was never written to disk; the build makes no API calls). scripts/description_fills_compile.py builds the overlay (each value records the description line it came from; first-name-only and doubtful preachers, unreadable passages and non-sermon uploads are dropped and counted in "dropped"). sermon_index.json is never modified. No transcripts or captions are involved. Result at launch: 2,536 values on 1,329 entries (scripture 1,034, preacher 962, sermon title 540).
### Turn it off
Set "enable_description_fills": false in network.json, rebuild (cd /workspace/catalyst-sermons && venv/bin/python scripts/build_site.py) and push the site repo. With the flag off every site file is byte-identical to before this feature apart from the build time (verified 2026-12-15: flag-off build compared with the previous commit; only the build time/version stamp differed).
### Full undo of the code
Copy backups/description-fills-2026-12-15/build_site.py back to scripts/build_site.py (or delete the block headed "description fills overlay"; keep other workers' later changes) and remove the "enable_description_fills" line from network.json. Delete scripts/description_fills_compile.py. enrichment/description_fills.json and the api_*.json files can stay. Rebuild and push. Remove this section (both copies) and the FEATURES.md entry if wanted. Do not touch google83fbca4f7fc95e7a.html or counting.html.

## Manual loose-ends entries (loose_ends_seed.json, added 2026-12-15)
What it does: scripts/loose_ends.py now reads manual entries from enrichment/loose_ends_seed.json, the same seed mechanism the Harvest loose ends use. The entries are re-read on every run, so the Monday weekly run keeps them. Setting "status": "resolved" on an entry closes it by hand; removing an entry closes it as "removed from loose_ends_seed.json". The first entries are four "preacher_name_check" items (Possible same preacher spelled two ways: confirm with pastors before merging): Mike/Michael VanBuren, Nate/Nathan DeWard, Dan/Daniel DeVries and A. K. Lama/Ajoy Kumar Lama, which Tom wants to run by his pastors. No preacher names were merged, and preacher_aliases.json is unchanged. Internal only: the loose-ends files are not part of the site build, and no site file changed. sermon_index.json is not modified.
### Undo
Copy backups/loose-ends-seed-2026-12-15/loose_ends.py back to scripts/loose_ends.py and loose_ends.json / loose_ends.md back to enrichment/ (or just delete enrichment/loose_ends_seed.json and run venv/bin/python scripts/loose_ends.py; the four items are then marked resolved). No rebuild or push is needed.

## Cross-network preacher links (flag link_preachers_cross_network, added 2026-12-15)
What it does: on preachers.html, when a preacher's section is open, a preacher whose normalized full name is also a full-name preacher on the Harvest preachers page gets a link "Also on Harvest Sermons (N sermons) →" to https://reformedsermonarchive.org/harvest-sermons/preachers.html#<their slug>. N is that preacher's regular sermon count on the other network. Names are matched on letters only (case, spaces and punctuation ignored), the same normalization the preachers pages use. First-name-only entries are never matched, and nothing is linked when a name is ambiguous.
How: scripts/preacher_links.py cross_run() (identical copy in the Harvest scripts folder) runs at the end of scripts/build_site.py, after the preacher-name links. It reads both networks' preachers.html data (this site's folder and /workspace/harvest-sermons-site), writes preacher-xnet.js (separate file holding the matches) and adds one script tag (marked <!--xnet-->) to preachers.html. No other page changes. sermon_index.json is only read.
Flag: "link_preachers_cross_network" in network.json (default on when missing; also needs enable_preacher_pages). Independent of link_preacher_names.
Verified 2026-12-15: with the flag false, a rebuild after a build with the flag on gave every site file byte-identical to the previous build apart from the build time, and preacher-xnet.js was removed.
### Turn it off
Set "link_preachers_cross_network": false in network.json, rebuild (cd /workspace/catalyst-sermons && venv/bin/python scripts/build_site.py) and push the site repo.
### Full undo of the code
Remove the cross-network block at the end of scripts/build_site.py (headed "Cross-network preacher links") and the "link_preachers_cross_network" line from network.json. If the clickable preacher names feature is also removed, delete scripts/preacher_links.py; otherwise keep it. Rebuild and push (delete preacher-xnet.js from the site if it remains). Remove this section and the FEATURES.md entry if wanted. Do not touch google83fbca4f7fc95e7a.html or counting.html.

## Worship songs from YouTube (flag enable_api_songs, added 2026-12-15)
What it does: fills song lists (titles only) for cards with none, from enrichment/api_songs.json (compiled by /workspace/api-metadata-work/api_songs_compile.py from already-fetched YouTube playlists and descriptions: Rockford playlists, Fellowship Hudsonville and Lifeline descriptions). The block headed "api songs overlay" in scripts/build_site.py runs after the corrections overlay and never touches a card that has songs or whose songs a correction set or cleared. sermon_index.json is not modified.
### Turn off
Set "enable_api_songs": false in network.json, rebuild (cd /workspace/catalyst-sermons && venv/bin/python scripts/build_site.py) and push. Flag off = byte-identical output apart from the build time and the version stamp (verified 2026-12-15).
### Full undo of the code
Copy backups/api-features-2026-12-15/build_site.py back (or delete the "api songs overlay" block; keep other workers' later changes), remove the flag line, rebuild, push. Do not touch google83fbca4f7fc95e7a.html or counting.html.

## "Jump to sermon" from YouTube chapters (flag enable_chapter_sermon_starts, added 2026-12-15)
What it does: sermon pages show "Jump to sermon" (the same button Harvest uses) from explicit "Message"/"Sermon" chapters and Fellowship Hudsonville "By Rev." outline lines (enrichment/chapter_sermon_starts.json). Metadata only; nothing is transcribed and no captions are fetched (check_isolation.py passes). Code: the block headed "chapter sermon starts" in scripts/build_site.py builds _CHAP_EXTRA, passed to site_extras.run as extra['ts']; the PC.TS line in scripts/site_extras.py (identical copy in the Harvest scripts folder) also accepts this flag. With it on, sermon-page.js includes the seek script, so every sermon page's sermon-page.js version tag changes.
### Turn off
Set "enable_chapter_sermon_starts": false in network.json, rebuild, push (flag off = byte-identical apart from build time, verified).
### Full undo of the code
Delete that block, change "dict({...}, **_CHAP_EXTRA)" in the site_extras.run call back to the plain dict, restore the PC.TS line from backups/api-features-2026-12-15/site_extras.py only if Harvest is undone too (the two copies must stay identical), remove the flag line, rebuild, push.

## Review-only files: playlist series candidates and missing channel videos (flags enable_playlist_series and enable_missing_services, both false; added 2026-12-15)
What it does: nothing on the site. The flags exist in the config set to false and no build code reads them; the data files are enrichment/playlist_series_candidates.json and enrichment/missing_services_candidates.json (review copies in /workspace/api-metadata-work/series_review.* and missing_services_review.*). Output is byte-identical with them present.
### Undo
Remove the two flag lines from the config and delete the two enrichment files if wanted. No rebuild needed.

## Correction link opens a page instead of an e-mail (changed 2026-12-16, still under flag enable_corrections_link)
What changed: with Tom's approval (2026-12-16, t208u), "Send a correction" no longer uses a mailto: link, which made Windows ask which app to open and did not work for people without a desktop mail program. The link now opens correction.html on the same site (../correction.html from s/, churches/ and songs/). That page shows reefpenguin45+corrections@mail.grokbot.com as text with a "Copy address" button, and asks the visitor to send the correction from the email they already use and say what is wrong and what it should say instead. The church, sermon title, date and record id that the mailto subject/body used to carry are passed in the URL (?church=&title=&date=&rec=, all optional) and shown on the page as text. No form, no new service. The corrections address, rules, inbox and overlay are unchanged.
Code: pages_common.py (corr_link builds the page link; new CORR_PAGE and corr_page), sermon_pages.py (passes prefix='../'), site_extras.py (writes correction.html when enable_corrections_link is on, removes it when off). build_html.py (Harvest) / build_site.py (Catalyst) needed no change: they call corr_link() with no context, so the main page links to correction.html. pages_common.py, sermon_pages.py and site_extras.py are identical copies in both networks.
### Turn it off
Set "enable_corrections_link": false (in network.json), rebuild and push. The links disappear and correction.html is removed.
### Go back to the old mailto link
Copy backups/correction-page-2026-12-16/pages_common.py, sermon_pages.py and site_extras.py back over scripts/ in BOTH networks, delete correction.html from the site repo(s), rebuild (Harvest: cd /workspace/harvest-sermons && venv/bin/python scripts/build_html.py, then copy harvest-network-sermons.html to /workspace/harvest-sermons-site/index.html; Catalyst: cd /workspace/catalyst-sermons && venv/bin/python scripts/build_site.py), commit and push. Those backups are from just before this change, so later edits to those three files would be lost; check their dates first.
