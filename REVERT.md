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
