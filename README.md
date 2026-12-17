# 민주적 AI 관측소 · Democratic AI Observatory

AI의 소유·결정·이익을 시민이 함께 갖는 실천을 지켜보고 모으는 정적 사이트. 피스코드(PeaceCode) 권오현의 개인 연구 작업.

- 한국어: `/` · English: `/en/`
- 사례 데이터: `data/cases.json` (서류함 「피스테크 사례 색인」 2026-12-01 판에서 옮김)
- 도메인: `CNAME` → democratic-ai.peacecode.net

## 구조
```
index.html        한국어 페이지
en/index.html     영문 페이지
assets/style.css  공통 스타일 (피스코드 브랜드: Ultra Violet #5F4B8B)
assets/app.js     사례 디렉토리 (필터·검색, 한/영)
data/cases.json   사례 목록
data/threats.json 위협 관측소(시범) — 축·유형·사례(사례에 판정은 없고 근거 강도만 표시)
```

## 사례 한 줄의 필드
`ko` `en` 이름 · `country` · `branch` 갈래 · `domain` 영역 · `verdict` 판정 · `stage` 단계 · `of` `by` `for` (서/일부/빔/·) · `overlap` 겹친 갈래 · `combo` 결합 유형 · `reviewed` 검토 여부

GitHub Pages: Settings → Pages → Deploy from branch `main` / root.

## 관련 글과 발표

- 「글」과 「언론」 목록은 `data/writing.json`이 정본이다. 한 줄에 날짜 · 주소 · 한 · 영 · 일 제목 · 매체(세 언어)를 넣고 `tools/build.py`를 돌리면 세 언어 페이지가 함께 바뀐다. 영 · 일 페이지는 번역 제목을 보이고 원제는 마우스를 올리면 뜬다.

## 주간 갱신 (서재 · 주간 의제 조사와 맞추기)

- 사례 목록의 정본은 서재 「피스테크 사례 색인」이다. 이 저장소의 `data/cases.json`은 그 색인과 같은 목록을 담고, 층 태그(`layer`)와 언어별 설명(`desc`)은 이 저장소가 정본이다.
- 주간 의제 조사(토 · 수)가 서재에 새 사례 카드와 색인 행을 넣으면, 같은 실행에서 `tools/add_cases.py`로 그 사례를 덧붙이고 `tools/build.py`를 돌려 커밋 · 푸시한다.
- 판정 범위 — AI의 한 층(데이터 · 모델 · 컴퓨트 · AI 서비스 · AI 규율)을 직접 다루는 사례만 세 축으로 판정한다. 그렇지 않은 사례는 `verdict`를 「기반 사례」, `scope`를 `base`로 넣는다. AI를 도구로 쓰는 공론 플랫폼은 서비스 층(`layer` 맨 앞 `service`)에서 판정한다.
- 사례를 빼거나 판정을 바꾸는 일은 대화에서 서재와 함께 고친다.
- 위협 관측소(시범)의 정본은 `data/threats.json`이다. 사례는 서재 카드(허브 카드 「위협 관측소 시범」)의 출처란에서 확인한 URL만 쓰고, `tools/build.py`가 세 언어 페이지의 `<!--THREATS-->` 영역을 채운다. 위협 사례는 `cases.json` 색인과 건수에 들어가지 않는다. 「공공성」 축 이름은 2026-12-17 확정했다.
