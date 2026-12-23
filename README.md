# 삼천세계의 여정 — 크림슨 아카이브

TRPG 캠페인 **삼천세계의 여정**의 세션 로그, 캐릭터 시트, 아이템 위키, 규칙 설명을 한곳에서 열람하는 공개 정적 웹사이트입니다.

**사이트:** https://jungys24.github.io/SanzenSekai/

## 기능

| 화면 | 주소 | 내용 |
| --- | --- | --- |
| 대시보드 | `#/home` | 최근 세션 로그 3개, 등록된 캐릭터 요약 |
| 세션 로그 | `#/logs` | 지문 / 대사 / 주사위 판정을 열람 |
| 캐릭터 시트 | `#/sheets` | 프로필 사진, HP·MP 게이지, 능력치 6종, 스킬·특성·소지품, 장비 12칸 |
| 아이템 위키 | `#/items` | 준/기본/초 × 일반~신화 등급 체계, 등급 필터 |
| 규칙 설명 | `#/rules` | 등급 서열표, 장비 슬롯 구성, 하우스 룰 메모 |

- 공개 사이트는 **읽기 전용**입니다. 검색, 인물 선택, 등급 필터를 제외한 추가·편집·삭제·가져오기·초기화 기능을 제공하지 않습니다.
- 모든 방문자는 저장소에 배포된 데이터를 봅니다. 기존 브라우저별 저장본은 삭제하지 않지만 공개 화면에서는 읽지 않습니다.
- 관리자 변경은 GitHub 저장소의 `assets/js/data/default-state.js`를 수정하고 `main`에 반영해 배포합니다. 사이트 자체에는 관리자 로그인이나 편집 화면이 없습니다.

## 폴더 구조

```
.
├── index.html                  # 공개 화면 뼈대(마크업)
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
│       ├── config.js           # 상수(장비 슬롯, 등급, 색상)
│       ├── store.js            # 불변 공개 데이터 및 화면 선택 상태
│       ├── router.js           # 해시 라우터 (#/home 등)
│       ├── utils.js            # escapeHtml, 로그 파서 등
│       ├── data/default-state.js   # 배포되는 공개 데이터
│       └── views/              # 화면별 렌더러
│           ├── home.js  logs.js  sheets.js  items.js  rules.js
└── .github/workflows/deploy.yml    # main 푸시 → gh-pages 배포
```

### 동작 방식

- **라우팅:** 해시(`#/sheets`) 기반이라 정적 호스팅에서도 새로고침·북마크가 됩니다.
- **이벤트:** `main.js`의 허용 목록에 등록된 인물 선택과 아이템 필터만 처리합니다. 검색과 메뉴 이동은 읽기 전용입니다.
- **데이터:** `store.js`가 배포 데이터를 깊은 불변 객체로 유지합니다. 변경사항을 저장하거나 전송하는 기능은 없습니다.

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

## 플레이어별 비공개 열람

이 버전은 Node.js 22 이상에서 서버로 실행합니다. GitHub Pages 같은 정적 호스팅에는 배포하지 않습니다.

- `npm run codes`는 GM과 현재 등록된 플레이어 모두의 새 코드를 발급합니다. 한 명만 재발급할 때는 `npm run codes -- lapis-aquila`처럼 ID를 지정합니다.
- 기본 저장 위치는 `.archive-private/`입니다. `accounts.json`에는 코드 해시만, `issued-*.json`에는 전달용 원본 코드가 있습니다. 두 파일은 모두 서버 비밀로 관리하고 저장소에 넣지 않습니다. 재발급 후 서버를 재시작하면 기존 코드와 세션이 무효화됩니다.
- 개발 실행은 `ARCHIVE_LOCAL_HTTP=1 npm start`입니다. 로컬 테스트 전용이며 운영 배포에서는 이 변수를 설정하지 않습니다.
- 운영은 HTTPS를 제공하는 Node 호스팅에 배포하고 `HOST=0.0.0.0`을 설정합니다. 시작 명령은 `npm start`입니다. 호스팅의 비밀 파일 기능으로 `accounts.json`을 공급하고, 그 파일이 들어 있는 디렉터리를 `ARCHIVE_PRIVATE_DIR`로 지정합니다. 세션은 최대 30일 유지되며 서버 재시작 시 다시 로그인해야 합니다.
- 새 로그나 참가자 정정은 `server/access.js`의 로그 ID별 열람자 목록에 반영합니다. 목록에 없는 로그는 GM에게만 표시됩니다. 1막 1장의 경우 본문에서 이름이 확인된 4명만 우선 지정했습니다. 베아트리체와 라그니스는 이름만 등록되어 있습니다.
- 비공개 주소에서 정상 작동을 확인한 뒤, 기존 공개 GitHub Pages를 중단하고 소스 저장소를 비공개로 전환해야 합니다. 이미 복사된 공개 기록은 되돌릴 수 없습니다.
