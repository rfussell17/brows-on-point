#!/usr/bin/env python3
"""Turn inventory.json + GSC CSV into Google Sheets batchUpdate requests.

Usage: python3 to_sheet_requests.py inventory.json gsc_pages.csv main|blog > requests.json
One tab per URL (Field / Value rows), plus a Summary tab. README and Issues
tabs are written separately.
"""
import csv, json, sys

inv = json.load(open(sys.argv[1]))
gsc = {}
for r in csv.DictReader(open(sys.argv[2])):
    path = r['page'].replace('https://www.browsonpointkelowna.com', '') or '/'
    gsc[path] = r
section = sys.argv[3]
pages = [p for p in inv if (p['url'].startswith('/blog/') if section == 'blog' else not p['url'].startswith('/blog/'))]
VERDICT = json.load(open(sys.argv[4])) if len(sys.argv) > 4 else {}

def clean(s):
    return str(s).replace('\t', ' ').replace('\n', ' ')

def tsv(rows):
    return '\n'.join('\t'.join(clean(c) for c in r) for r in rows)

reqs, summary = [], [['URL', 'Title', 'Title len', 'Meta len', 'H1', 'Words', 'Canonical?', 'Schema', 'Imgs no alt', 'GSC clicks (Aug-Oct 26)', 'GSC impr', 'GSC pos', 'Top query', 'Verdict']]
for i, p in enumerate(pages):
    sid = 1000 + i
    name = (p['url'] if p['url'] != '/' else '/home')[:90]
    g = gsc.get(p['url'], {})
    v = VERDICT.get(p['url'], '')
    rows = [['Field', 'Value'],
            ['URL', 'https://www.browsonpointkelowna.com' + p['url']],
            ['Title', p['title']], ['Title length', len(p['title'])],
            ['Meta description', p['meta_description']], ['Meta length', len(p['meta_description'])],
            ['H1', ' | '.join(p['h1'])], ['H2s', ' | '.join(p['h2'])],
            ['Word count (main)', p['word_count']], ['Canonical', p['canonical'] or 'MISSING'],
            ['Schema types', ', '.join(sorted(set(p['schema'])))],
            ['Internal links (count)', len(p['internal_links'])],
            ['Internal links', ' | '.join(f"{l['anchor']} -> {l['href']}" for l in p['internal_links'])],
            ['CTAs and targets', ' | '.join(f"{c['label']} -> {c['href']}" for c in p['ctas'])],
            ['Images (count)', len(p['images'])], ['Images missing alt', p['images_missing_alt']],
            ['Images and alt', ' | '.join(f"{im['src'].split('?')[0]} [{im['alt'] or 'NO ALT'}]" for im in p['images'])],
            ['OG image', p['og_image']], ['OG url', p['og_url'] or 'MISSING'],
            ['GSC clicks (2026-08-02 to 10-31)', g.get('clicks', '0')], ['GSC impressions', g.get('impressions', '0')],
            ['GSC avg position', g.get('position', '')], ['GSC top query', g.get('top_keyword', '')],
            ['Verdict', v]]
    reqs.append({'addSheet': {'properties': {'sheetId': sid, 'title': name, 'gridProperties': {'frozenRowCount': 1}}}})
    reqs.append({'pasteData': {'coordinate': {'sheetId': sid, 'rowIndex': 0, 'columnIndex': 0}, 'data': tsv(rows), 'delimiter': '\t', 'type': 'PASTE_NORMAL'}})
    summary.append([p['url'], p['title'], len(p['title']), len(p['meta_description']), ' | '.join(p['h1']), p['word_count'],
                    'Yes' if p['canonical'] else 'No', ', '.join(sorted(set(p['schema']))), p['images_missing_alt'],
                    g.get('clicks', '0'), g.get('impressions', '0'), g.get('position', ''), g.get('top_keyword', ''), v])
print(json.dumps({'requests': reqs, 'summary_tsv': tsv(summary)}))
