#!/usr/bin/env python3
"""Fill shared regions of the three language pages (idempotent).

Regions are marked <!--NAME--> ... <!--/NAME--> after the first run.
Run from the repository root:  python3 tools/build.py
"""
import json, re, html, datetime, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = "https://democratic-ai.peacecode.net"
TODAY = datetime.date.today().isoformat()

LANGS = {
    "ko": dict(path="index.html", url=f"{SITE}/", base="", label="한국어", locale="ko_KR",
               title="민주적 AI 관측소 — 함께 향유하고, 통제하고, 소유하는 AI 기술",
               desc="AI의 소유·결정·이익을 시민이 함께 갖는 실천을 지켜보는 관측소입니다. 누구의 것인가, 누가 결정하는가, 누구를 위한 것인가 — of·by·for 세 물음과 여섯 틀로 전 세계 민주적 AI 사례 {n}건을 읽고 모읍니다.",
               keywords="민주적 AI, 민주적 기술, AI 거버넌스, 데이터 협동조합, 플랫폼 협동조합, 공공 AI, 디지털 공공재, 사회연대경제, AI 민주주의, 피스코드",
               site_name="민주적 AI 관측소", author="권오현 (PeaceCode)"),
    "en": dict(path="en/index.html", url=f"{SITE}/en/", base="../", label="English", locale="en_US",
               title="Democratic AI Observatory — AI technology we enjoy, govern and own together",
               desc="An observatory of practices in which citizens share the ownership, governance and benefits of AI. {n} democratic AI cases worldwide, read through three questions — of, by and for — and six frames.",
               keywords="democratic AI, democratic technology, AI governance, data cooperative, platform cooperative, public AI, digital commons, social solidarity economy, AI ownership",
               site_name="Democratic AI Observatory", author="Ohyeon Kweon (PeaceCode)"),
    "ja": dict(path="ja/index.html", url=f"{SITE}/ja/", base="../", label="日本語", locale="ja_JP",
               title="民主的AIオブザーバトリー — ともに享受し、統制し、所有するAI技術",
               desc="AIの所有・決定・利益を市民がともに持つ実践を見守るオブザーバトリーです。of・by・forの三つの問いと六つの枠組みで、世界の民主的AIの事例{n}件を読み解き、集めます。",
               keywords="民主的AI, 民主的テクノロジー, AIガバナンス, データ協同組合, プラットフォーム協同組合, 公共AI, デジタル公共財, 社会連帯経済",
               site_name="民主的AIオブザーバトリー", author="権五鉉（PeaceCode）"),
}

cases = json.loads((ROOT / "data/cases.json").read_text(encoding="utf-8"))
N = len(cases)
VERDICT = {"ko": {}, "en": {"민주적 AI": "Democratic AI", "공익 기술": "Public-interest tech", "인접 범주": "Adjacent", "경계선": "Borderline", "반례": "Counterexample", "기반 사례": "Groundwork"},
           "ja": {"민주적 AI": "民主的AI", "공익 기술": "公益テクノロジー", "인접 범주": "隣接カテゴリー", "경계선": "境界線", "반례": "反例", "기반 사례": "基盤事例"}}
ORDER = ["민주적 AI", "공익 기술", "인접 범주", "경계선", "반례", "기반 사례"]


def region(text, name, content):
    """Replace <!--NAME-->[...<!--/NAME-->] with a fresh filled region."""
    pat = re.compile(r"<!--%s-->.*?<!--/%s-->" % (name, name), re.S)
    new = f"<!--{name}-->{content}<!--/{name}-->"
    if pat.search(text):
        return pat.sub(lambda m: new, text)
    assert f"<!--{name}-->" in text, name
    return text.replace(f"<!--{name}-->", new, 1)


def head(lang):
    L = LANGS[lang]
    desc = L["desc"].format(n=N)
    alts = "\n".join(f'<link rel="alternate" hreflang="{k}" href="{v["url"]}">' for k, v in LANGS.items())
    alts += f'\n<link rel="alternate" hreflang="x-default" href="{LANGS["ko"]["url"]}">'
    og_alt = "\n".join(f'<meta property="og:locale:alternate" content="{v["locale"]}">' for k, v in LANGS.items() if k != lang)
    ld = {
        "@context": "https://schema.org",
        "@graph": [
            {"@type": "WebSite", "@id": f"{SITE}/#website", "url": L["url"], "name": L["site_name"],
             "alternateName": ["Democratic AI Observatory", "민주적 AI 관측소", "民主的AIオブザーバトリー"],
             "inLanguage": lang, "description": desc,
             "author": {"@id": f"{SITE}/#author"}},
            {"@type": "Person", "@id": f"{SITE}/#author", "name": "Ohyeon Kweon", "alternateName": ["권오현", "權五鉉"],
             "url": "https://peacecode.net/about-kweon-ohyeon/", "sameAs": ["https://peacecode.net", "https://linkedin.com/in/ohyeon-kweon", "https://medium.com/@rest515"]},
            {"@type": "Dataset", "name": L["site_name"] + (" — 사례 디렉토리" if lang == "ko" else " — case directory" if lang == "en" else " — 事例ディレクトリ"),
             "description": desc, "url": L["url"] + "#cases", "inLanguage": lang,
             "creator": {"@id": f"{SITE}/#author"}, "dateModified": TODAY,
             "keywords": [k.strip() for k in L["keywords"].split(",")],
             "variableMeasured": ["of (ownership)", "by (governance)", "for (benefit)", "verdict", "domain", "country"],
             "distribution": {"@type": "DataDownload", "encodingFormat": "application/json", "contentUrl": f"{SITE}/data/cases.json"}},
        ],
    }
    return f"""
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(L['title'])}</title>
<meta name="description" content="{html.escape(desc)}">
<meta name="keywords" content="{html.escape(L['keywords'])}">
<meta name="author" content="{html.escape(L['author'])}">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#5F4B8B">
<link rel="canonical" href="{L['url']}">
{alts}
<meta property="og:type" content="website">
<meta property="og:site_name" content="{html.escape(L['site_name'])}">
<meta property="og:title" content="{html.escape(L['title'])}">
<meta property="og:description" content="{html.escape(desc)}">
<meta property="og:url" content="{L['url']}">
<meta property="og:image" content="{SITE}/assets/og-{lang}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="{L['locale']}">
{og_alt}
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{html.escape(L['title'])}">
<meta name="twitter:description" content="{html.escape(desc)}">
<meta name="twitter:image" content="{SITE}/assets/og-{lang}.png">
<link rel="preconnect" href="https://cdn.jsdelivr.net">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="{L['base']}assets/style.css">
<link rel="icon" href="{L['base']}assets/favicon.svg" type="image/svg+xml">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
"""


def langs_nav(lang):
    out = []
    for k, v in LANGS.items():
        href = (LANGS[lang]["base"] + ("" if k == "ko" else k + "/")) or "./"
        if k == lang:
            out.append(f'<span aria-current="true">{v["label"]}</span>')
        else:
            out.append(f'<a hreflang="{k}" href="{href}">{v["label"]}</a>')
    return '<span class="lang">' + " · ".join(out) + "</span>"


def foot_langs(lang):
    return "".join(f'<p><a hreflang="{k}" href="{(LANGS[lang]["base"] + ("" if k == "ko" else k + "/")) or "./"}">{v["label"]}</a></p>'
                   for k, v in LANGS.items() if k != lang)


AXE = {'서': '●', '일부': '◐', '빔': '○', '·': '–'}


def static_cases(lang):
    """Plain list for crawlers and no-JS readers; app.js replaces it on load."""
    rows = sorted(cases, key=lambda r: (ORDER.index(r["verdict"]), not r["reviewed"]))
    items = []
    for r in rows:
        name = r["ko"] if lang == "ko" else r["en"]
        v = VERDICT[lang].get(r["verdict"], r["verdict"])
        items.append(f'<article class="item"><h5><span class="vb">{html.escape(v)}</span>{html.escape(name)}</h5>' +
                     (f'<div class="meta"><span>of {AXE[r["of"]]} · by {AXE[r["by"]]} · for {AXE[r["for"]]}</span></div></article>' if r["verdict"] != "기반 사례" else '</article>'))
    return "".join(items)


TH = json.load(open(ROOT / "data/threats.json", encoding="utf-8"))
CASE_NAME = {r["id"]: r for r in cases}
TH_TXT = {
    "ko": dict(resp="연결된 응답 사례", counter="반론", src={"1차": "1차 자료", "보도": "보도", "보조": "보조 자료"}, source="출처"),
    "en": dict(resp="Linked responses", counter="Counterpoint", src={"1차": "Primary", "보도": "Press", "보조": "Secondary"}, source="Source"),
    "ja": dict(resp="対応する事例", counter="反論", src={"1차": "一次資料", "보도": "報道", "보조": "補助資料"}, source="出典"),
}


def threats_html(lang):
    """Static threat list: four axes, types under each, one article per case."""
    x = TH_TXT[lang]
    esc = lambda s: html.escape(s, quote=False)
    out = []
    for ax in TH["axes"]:
        out.append(f'<div class="tax" id="threat-{ax["id"]}"><h3>{esc(ax[lang])}</h3><p class="tq">{esc(ax["q"][lang])}</p>')
        if ax.get("note"):
            out.append(f'<p class="tnote">{esc(ax["note"][lang])}</p>')
        for ty in [t for t in TH["types"] if t["axis"] == ax["id"]]:
            rows = [c for c in TH["cases"] if c["type"] == ty["id"]]
            if not rows:
                continue
            out.append(f'<h4>{esc(ty[lang])}</h4><div class="tcases">')
            for c in rows:
                badge = f'<span class="vb v-ev-{c["evidence"]}">{esc(TH["evidence"][c["evidence"]][lang])}</span>'
                if c.get("counter"):
                    badge += f'<span class="vb v-counter">{x["counter"]}</span>'
                meta = f'<span>{esc(c["country"][lang])}</span><span>{c["year"]}</span>' \
                       f'<span><a href="{html.escape(c["source"])}" target="_blank" rel="noopener">{x["source"]} · {x["src"][c["srckind"]]}</a></span>'
                resp = ""
                if c["responses"]:
                    links = "".join(f'<a href="#case-{i}">{esc(CASE_NAME[i]["ko" if lang == "ko" else "en"])}</a>' for i in c["responses"])
                    resp = f'<div class="tresp">{x["resp"]}: {links}</div>'
                out.append(f'<article class="item threat" id="threat-{c["id"]}"><h5>{badge}{esc(c[lang])}</h5>'
                           f'<div class="meta">{meta}</div><p class="td">{esc(c["desc"][lang])}</p>{resp}</article>')
            out.append('</div>')
        out.append('</div>')
    return "".join(out)


LAYER_N = __import__("collections").Counter(l for r in json.load(open(ROOT / "data/cases.json", encoding="utf-8")) for l in r.get("layer", []))
UPD_LABEL = {"ko": "최종 업데이트", "en": "Last updated", "ja": "最終更新"}


def main():
    W = json.load(open(ROOT / "data/writing.json", encoding="utf-8"))

    def rlist(rows, lang):
        def li(r):
            tip = f' title="{html.escape(r["ko"])}"' if lang != "ko" else ""
            return (f'<li><span class="d">{r["d"]}</span><a href="{html.escape(r["u"])}" target="_blank" rel="noopener" hreflang="ko"{tip}>'
                    f'{html.escape(r[lang], quote=False)}</a><span class="v">{html.escape(r["v"][lang], quote=False)}</span></li>')
        return '<ul class="rlist">\n        ' + "\n        ".join(li(r) for r in rows) + '\n      </ul>'
    for lang, L in LANGS.items():
        p = ROOT / L["path"]
        t = p.read_text(encoding="utf-8")
        t = region(t, "HEAD", head(lang))
        t = region(t, "LANGS", langs_nav(lang))
        t = region(t, "FOOTLANGS", foot_langs(lang))
        t = region(t, "CASES", static_cases(lang))
        t = region(t, "UPDATED", f'{UPD_LABEL[lang]} <time datetime="{TODAY}">{TODAY}</time>')
        t = region(t, "THREATS", threats_html(lang))
        t = re.sub(r'data-tn="threats">\d+', f'data-tn="threats">{len(TH["cases"])}', t)
        t = re.sub(r'data-stat="total">\d+', f'data-stat="total">{N}', t)
        t = re.sub(r'(data-filter="layer:(\w+)">)([^<]*?)\d+', lambda m: m.group(1) + m.group(3) + str(LAYER_N[m.group(2)]), t)
        t = region(t, "WRITING_LIST", rlist(W["writing"], lang))
        t = region(t, "PRESS_LIST", rlist(W["press"], lang))
        p.write_text(t, encoding="utf-8")
    urls = "".join(
        f"<url><loc>{v['url']}</loc><lastmod>{TODAY}</lastmod>"
        + "".join(f'<xhtml:link rel="alternate" hreflang="{k}" href="{w["url"]}"/>' for k, w in LANGS.items())
        + "</url>" for v in LANGS.values())
    (ROOT / "sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">'
                                      + urls + "</urlset>\n", encoding="utf-8")
    (ROOT / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {SITE}/sitemap.xml\n", encoding="utf-8")
    print("built", N, "cases")


if __name__ == "__main__":
    main()
