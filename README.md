# 민주적 AI 관측소 · Democratic AI Observatory

AI의 소유·결정·이익을 시민이 함께 갖는 실천을 지켜보고 모으는 정적 사이트. 피스코드(PeaceCode) 권오현의 개인 연구 작업.

- 한국어: `/` · English: `/en/`
- 사례 데이터: `data/cases.json` (서류함 「피스테크 사례 색인」 2026-11-28 판에서 옮김)
- 도메인: `CNAME` → democratic-ai.peacecode.net

## 구조
```
index.html        한국어 페이지
en/index.html     영문 페이지
assets/style.css  공통 스타일 (피스코드 브랜드: Ultra Violet #5F4B8B)
assets/app.js     사례 디렉토리 (필터·검색, 한/영)
data/cases.json   사례 목록
```

## 사례 한 줄의 필드
`ko` `en` 이름 · `country` · `branch` 갈래 · `domain` 영역 · `verdict` 판정 · `stage` 단계 · `of` `by` `for` (서/일부/빔/·) · `overlap` 겹친 갈래 · `combo` 결합 유형 · `reviewed` 검토 여부

GitHub Pages: Settings → Pages → Deploy from branch `main` / root.
