# 삼천세계의 여정 — 크림슨 아카이브

TRPG 캠페인 **삼천세계의 여정**의 세션 로그, 캐릭터 시트, 아이템 위키, 규칙 설명을 한곳에서 관리하는 정적 웹사이트입니다.

**사이트:** https://jungys24.github.io/SanzenSekai/

## 기능

| 화면 | 주소 | 내용 |
| --- | --- | --- |
| 대시보드 | `#/home` | 최근 세션 로그 3개, 등록된 캐릭터 요약 |
| 세션 로그 | `#/logs` | 지문 / 대사 / 주사위 판정을 줄 단위로 자동 분류해 기록 |
| 캐릭터 시트 | `#/sheets` | 프로필 사진, HP·MP 게이지, 능력치 6종, 스킬·특성·소지품, 장비 12칸 |
| 아이템 위키 | `#/items` | 준/기본/초 × 일반~신화 등급 체계, 등급 필터 |
| 규칙 설명 | `#/rules` | 등급 서열표, 장비 슬롯 구성, 하우스 룰 메모 |

- 모든 변경 사항은 **브라우저(localStorage)에 자동 저장**됩니다. 다른 기기나 브라우저와는 공유되지 않으므로, 옮길 때는 사이드바의 **JSON 백업 내보내기 / 불러오기**를 사용하세요.
- 업로드한 프로필 사진은 저장 용량을 아끼기 위해 최대 360px로 줄여 저장합니다.

## 폴더 구조

```
.
├── index.html                  # 화면 뼈대(마크업)와 모달
├── 404.html                    # GitHub Pages용 404 페이지
├── .nojekyll                   # Jekyll 처리 비활성화
├── assets/
│   ├── css/
│   │   ├── base.css            # 디자인 토큰(색상·폰트), 리셋, 입력 요소
│   │   ├── layout.css          # 사이드바·메인·그리드·반응형
│   │   ├── components.css      # 버튼·패널·배지·모달·토스트
│   │   └── views.css           # 화면별 스타일
│   ├── img/favicon.svg
│   └── js/
│       ├── main.js             # 진입점: 렌더링 조립 + 이벤트 위임
│       ├── config.js           # 상수(장비 슬롯, 등급, 색상, 저장 키)
│       ├── store.js            # 상태 · localStorage · JSON 백업/복원
│       ├── router.js           # 해시 라우터 (#/home 등)
│       ├── modals.js           # 모달과 폼 제출
│       ├── utils.js            # escapeHtml, 로그 파서 등
│       ├── data/default-state.js   # 첫 방문 샘플 데이터
│       └── views/              # 화면별 렌더러
│           ├── home.js  logs.js  sheets.js  items.js  rules.js
└── .github/workflows/deploy.yml    # main 푸시 → gh-pages 배포
```

### 동작 방식

- **라우팅:** 해시(`#/sheets`) 기반이라 정적 호스팅에서도 새로고침·북마크가 됩니다.
- **이벤트:** HTML에 인라인 `onclick`을 두지 않고, `data-action` / `data-bind` 속성을 `main.js`가 위임 방식으로 처리합니다. 새 버튼은 `data-action="이름"`을 붙이고 `main.js`의 `ACTIONS`에 함수를 추가하면 됩니다.
- **데이터 호환:** `store.js`의 `normalize()`가 예전 버전 저장 데이터의 빠진 필드를 채워 줍니다.

## 로컬에서 실행

ES 모듈을 쓰기 때문에 `index.html`을 더블클릭(file://)하면 동작하지 않습니다. 간단한 로컬 서버로 여세요.

```bash
python -m http.server 8000
# 또는
npx serve .
```

그다음 http://localhost:8000 에 접속합니다.

## 배포

`main` 브랜치에 푸시하면 GitHub Actions(`deploy.yml`)가 사이트 파일을 `gh-pages` 브랜치로 올립니다.
처음 한 번은 저장소 **Settings → Pages → Build and deployment**에서 Source를 **Deploy from a branch**, Branch를 **gh-pages / (root)** 로 지정해야 할 수 있습니다.
