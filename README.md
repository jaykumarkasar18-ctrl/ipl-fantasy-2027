# IPL Fantasy League 2027
Run: `npm install` then `npm run dev`. Build: `npm run build`.

## Editing squads: src/data/ipl2027Squads.json
One player per line. JSON does not allow comments, so the instructions live here.
    {"id": "csk-new-player", "name": "New Player", "team": "CSK", "role": "BAT", "credits": 8.0, "isOverseas": false}
- `role`: WK, BAT, AR or BOWL. `credits`: 7.0 to 10.5.
- `id` must be unique. Never change or delete an id that a saved team uses.
- No trailing comma after the last player. Commit and push to publish.

Squads are the 17 Nov 2026 retentions and trades. Add auction buys (16 Dec 2026). Credits and roles are estimates.

## How a match week works
1. Friends open the link, create teams, tap Export (Contests tab) and send the file to the admin.
2. Admin uses "add new entries" for each file, locks the match, ticks payments, enters stats, marks the result final.
3. Admin exports and sends the file back; friends use "replace".

Data is stored in each browser only. The passcode (in Admin.jsx) is visible in the code, so it is not real security.

## Scoring notes
Only the highest run bonus (30/50/100) and highest wicket-haul bonus apply.
