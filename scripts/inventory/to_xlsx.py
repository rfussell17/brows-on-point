#!/usr/bin/env python3
"""Write the inventory workbook (README, Summary, Issues, one tab per URL).

Usage: python3 to_xlsx.py inventory.json gsc_pages.csv main|blog verdicts.json issues.json out.xlsx
Upload the xlsx to Drive with conversion to get the Google Sheet.
"""
import json, sys, subprocess
from openpyxl import Workbook
from openpyxl.styles import Font

inv_p, gsc_p, section, ver_p, iss_p, out = sys.argv[1:7]
data = json.loads(subprocess.check_output([sys.executable, __file__.replace('to_xlsx.py', 'to_sheet_requests.py'), inv_p, gsc_p, section, ver_p]))
wb = Workbook()
ws = wb.active; ws.title = 'README'
for row in [
    [f'Site inventory: {"Blog" if section == "blog" else "Main site"} (browsonpointkelowna.com)'],
    ['Built from a local production build of main @ c1b6459 on 2026-12-20 by scripts/inventory/ in the repo.'],
    ['Rebuild: npx next build, then build_inventory.py > inventory.json, then to_xlsx.py.'],
    ['Search Console numbers: 2026-08-02 to 2026-10-31 via Ahrefs (the Ahrefs GSC feed stops after Oct 31).'],
    ['Issues tab is a living list: never delete rows, change Status instead.'],
]:
    ws.append(row)
ws['A1'].font = Font(bold=True, size=14)
ws = wb.create_sheet('Summary')
for line in data['summary_tsv'].split('\n'):
    ws.append(line.split('\t'))
ws = wb.create_sheet('Issues')
ws.append(['#', 'Issue', 'Pages', 'Severity', 'Fix', 'Phase', 'Status'])
for r in json.load(open(iss_p)).get(section, []):
    ws.append(r)
for s in (wb['Summary'], wb['Issues']):
    for c in s[1]:
        c.font = Font(bold=True)
    s.freeze_panes = 'A2'
reqs = data['requests']
for i in range(0, len(reqs), 2):
    title = reqs[i]['addSheet']['properties']['title'].replace('/', '_').strip('_') or 'home'
    ws = wb.create_sheet(title[:31])
    for line in reqs[i + 1]['pasteData']['data'].split('\n'):
        ws.append(line.split('\t'))
    ws['A1'].font = Font(bold=True); ws['B1'].font = Font(bold=True)
    ws.column_dimensions['A'].width = 34; ws.column_dimensions['B'].width = 120
wb.save(out)
