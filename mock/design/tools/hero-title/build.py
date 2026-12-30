#!/usr/bin/env python3
# トップの見出し（#hero-title）の書体を作り、frontend/src/styles/hero-title.css を書き出す（2026-12-27）。
# 使い方：python3 mock/design/tools/hero-title/build.py   （見出しの文を変えたら、下の TEXT を直して実行する）
#   Google Fonts から、見出しに使う文字だけの woff2 を取り、CSS に埋め込む（見る人のブラウザーは Google に通信しない）。
import base64, os, re, urllib.parse, urllib.request
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', '..', '..'))
UA = {'User-Agent': 'Mozilla/5.0 (Linux; Android 16) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36'}
FONTS = [   # CSS での名前、Google Fonts の指定、太さ、TEXT、著作権
    ('MS Hero JA', 'LINE Seed JP:wght@800', 800, 'スマホでも読める、リモートデスクトップ。', '© LY Corporation'),
    ('MS Hero EN', 'Nunito:wght@900', 900, 'Remote desktop you can read.', 'Copyright 2014 The Nunito Project Authors (https://github.com/googlefonts/nunito)'),
]
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers=UA)).read()
faces, notes = [], []
for name, spec, weight, text, copy in FONTS:
    chars = ''.join(sorted(set(text)))
    css = get('https://fonts.googleapis.com/css2?family=%s&text=%s' % (urllib.parse.quote(spec, safe=':@'), urllib.parse.quote(chars))).decode()
    urls = re.findall(r"url\((https://fonts\.gstatic\.com/[^)]+)\) format\('woff2'\)", css)
    assert len(urls) == 1, css
    data = get(urls[0]); assert data[:4] == b'wOF2'
    print(name, len(data), 'bytes')
    notes.append('   %s … %s（%s）' % (name, spec.split(':')[0], copy))
    faces.append('@font-face { font-family: "%s"; font-weight: %d; font-style: normal; src: url(data:font/woff2;base64,%s) format("woff2"); }' % (name, weight, base64.b64encode(data).decode()))
rules = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'rules.css'), encoding='utf-8').read()
out = '/* トップの見出しの書体。mock/design/tools/hero-title/build.py が書き出したもの。手で直さない（並びや大きさは、同じ場所の rules.css を直して実行する）。\n   入っているのは見出しに使う文字だけ。どちらも SIL Open Font License 1.1（https://openfontlicense.org）\n' + '\n'.join(notes) + ' */\n' + '\n'.join(faces) + '\n\n' + rules
open(os.path.join(ROOT, 'frontend', 'src', 'styles', 'hero-title.css'), 'w', encoding='utf-8').write(out)
