#!/usr/bin/env python3
"""Build the site inventory from a local production build.

Usage:
  NEXT_FONT_GOOGLE_MOCKED_RESPONSES=... npx next build   # or a normal build
  python3 scripts/inventory/build_inventory.py [.next/server/app] > inventory.json

Reads every prerendered page and prints one JSON record per URL with title,
meta description, H1/H2s, word count, canonical, JSON-LD types, internal
links, CTAs, images/alt text and OG image. Search Console numbers are merged
separately (see merge_gsc.py) so this script needs no network.
"""
import json, os, re, sys
from bs4 import BeautifulSoup

ROOT = sys.argv[1] if len(sys.argv) > 1 else '.next/server/app'
SITE = 'https://www.browsonpointkelowna.com'
CTA_WORDS = re.compile(r'book|contact|call|schedule|appointment|consult', re.I)


def url_for(path):
    rel = os.path.relpath(path, ROOT)[:-5]
    if rel == 'index':
        return '/'
    if rel.startswith('_'):
        return None
    return '/' + rel


def schema_types(soup):
    types = []
    for s in soup.find_all('script', type='application/ld+json'):
        try:
            data = json.loads(s.string or '')
        except Exception:
            types.append('INVALID')
            continue
        stack = data if isinstance(data, list) else [data]
        while stack:
            d = stack.pop()
            if isinstance(d, dict):
                t = d.get('@type')
                if t:
                    types.append(t if isinstance(t, str) else '/'.join(t))
                stack.extend(d.get('@graph', []))
    return types


def record(path):
    soup = BeautifulSoup(open(path, encoding='utf-8').read(), 'html.parser')
    meta = lambda **kw: (soup.find('meta', attrs=kw) or {}).get('content', '')
    canon = soup.find('link', rel='canonical')
    main = soup.find('main') or soup.body
    text = main.get_text(' ', strip=True) if main else ''
    links, ctas = [], []
    for a in (main or soup).find_all('a', href=True):
        href, label = a['href'], a.get_text(' ', strip=True)
        if href.startswith('/') or href.startswith(SITE):
            links.append({'href': href.replace(SITE, '') or '/', 'anchor': label})
        if CTA_WORDS.search(label):
            ctas.append({'label': label, 'href': href})
    imgs = [{'src': i.get('src', ''), 'alt': i.get('alt')} for i in (main or soup).find_all('img')]
    return {
        'url': url_for(path),
        'title': soup.title.get_text(strip=True) if soup.title else '',
        'meta_description': meta(name='description'),
        'robots': meta(name='robots'),
        'h1': [h.get_text(' ', strip=True) for h in soup.find_all('h1')],
        'h2': [h.get_text(' ', strip=True) for h in soup.find_all('h2')],
        'word_count': len(text.split()),
        'canonical': canon['href'] if canon else '',
        'schema': schema_types(soup),
        'internal_links': links,
        'ctas': ctas,
        'images': imgs,
        'images_missing_alt': sum(1 for i in imgs if not i['alt']),
        'og_image': meta(property='og:image'),
        'og_url': meta(property='og:url'),
    }


out = []
for dirpath, _, files in os.walk(ROOT):
    for f in files:
        if f.endswith('.html'):
            p = os.path.join(dirpath, f)
            if url_for(p):
                out.append(record(p))
out.sort(key=lambda r: r['url'])
json.dump(out, sys.stdout, indent=1)
