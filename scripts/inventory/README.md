# Site inventory scripts

Rebuilds the "Site Inventory: Main site" and "Site Inventory: Blog" sheets
(Drive: 00 Company Brain / 06 SEO data).

1. `NEXT_FONT_GOOGLE_MOCKED_RESPONSES=/path/to/fontmock.js npx next build`
   (the mock is only needed where fonts.googleapis.com is unreachable).
2. `python3 scripts/inventory/build_inventory.py > inventory.json`
3. Export Search Console pages (Ahrefs `gsc-pages`, project 7002803) as CSV.
4. `python3 scripts/inventory/to_xlsx.py inventory.json gsc.csv main verdicts.json issues.json main.xlsx`
   (and again with `blog`), then upload to Drive with conversion.

Issues tabs are living lists: never delete rows, change Status.
