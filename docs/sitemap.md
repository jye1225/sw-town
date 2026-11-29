# SM TOWN 사이트맵

## 화면 목록

| 화면 | HTML | CSS | 담당 |
| --- | --- | --- | --- |
| 홈 | `index.html` | `common.css`, `index.css` | 해인 |
| 로그인 | `login.html` | `common.css`, `auth.css` | 해인 |
| 회원가입 | `signup.html` | `common.css`, `auth.css` | 해인 |
| 친구 찾기 | `friend.html` | `common.css`, `friend.css` | 효원 |
| 내 친구 목록 | `friends.html` | `common.css`, `friend.css` | 효원 |
| 친구 프로필 | `friend-profile.html` | `common.css`, `profile.css`, `friend.css` | 효원 |
| 소모임 목록 | `group.html` | `common.css`, `group.css` | 예은 |
| 소모임 상세 | `group-detail.html` | `common.css`, `group.css` | 예은 |
| 만남 기록 캘린더 | `calendar.html` | `common.css`, `calendar.css` | 해인 |
| 마이페이지 | `mypage.html` | `common.css`, `profile.css` | 예은 |
| 프로필 수정 | `profile-edit.html` | `common.css`, `profile.css` | 예은 |
| 친구와 공강 맞추기 | `timetable.html` | `common.css`, `friend.css` | 효원 |

기말 추가 화면: `about.html`(서비스 소개), `record-write.html`(만남 기록 작성), `notice.html`(공지, FAQ), `hotplace.html`(핫플레이스), `trade.html`(나눔), `group-create.html`(소모임 만들기), `settle.html`(정산). 현재 HTML은 19개입니다.

모든 화면은 공통 다크모드용 `theme.css`와 `theme.js`도 연결합니다.

## 화면 구조

```text
홈 (index.html)
├── 친구 찾기 (friend.html)
│   ├── 내 친구 목록 (friends.html)
│   │   └── 친구 프로필 (friend-profile.html)
│   └── 친구 프로필 (friend-profile.html)
├── 소모임 목록 (group.html)
│   ├── 소모임 만들기 (group-create.html)
│   └── 소모임 상세 (group-detail.html#모임-id)
│       └── 정산 계산기 (settle.html?group=모임-id)
├── 만남 기록 캘린더 (calendar.html)
│   └── 만남 기록 작성, 수정 (record-write.html)
├── 핫플레이스 (hotplace.html)
├── 눈송이 나눔 장터 (trade.html)
├── 서비스 소개 (about.html)
├── 공지, FAQ (notice.html)
├── 마이페이지 (mypage.html)
│   ├── 프로필 수정 (profile-edit.html)
│   ├── 내 친구 목록 (friends.html)
│   ├── 만남 기록 캘린더 (calendar.html)
│   ├── 만남 기록 작성, 수정 (record-write.html)
│   └── 참여 중인 소모임 (group-detail.html#모임-id)
└── 로그인 (login.html) ⇄ 회원가입 (signup.html)
```

## 공통 네비게이션

기본 헤더 메뉴는 아래와 같습니다. 서비스 소개와 로그인, 회원가입은 간단한 헤더를 사용하며, 팀원 작업에 따라 일부 화면에는 TRADE가 아직 연결되지 않았습니다.

| 메뉴 | 이동 화면 |
| --- | --- |
| 로고 `SM TOWN.` | `index.html` |
| HOME | `index.html` |
| FRIEND | `friend.html` |
| GROUP | `group.html` |
| CALENDAR | `calendar.html` |
| TRADE | `trade.html` |
| MY PAGE | `mypage.html` |
| 프로필 버튼 | 로그인 전 `login.html`, 로그인 후 `mypage.html` (해당 로그인 스크립트가 연결된 화면) |

로그인, 회원가입 화면의 헤더에는 홈으로 가는 로고만 있습니다.

## 화면 이동 흐름

| 시작 화면 | 동작 | 이동 화면 |
| --- | --- | --- |
| 홈 | 친구 찾기 카드 | `friend.html` |
| 홈 | 소모임 찾기 카드 | `group.html` |
| 홈 | 회원가입하기 링크 | `signup.html` |
| 로그인 | 로그인 버튼 | 저장된 회원 정보 비교 후 로그인 상태 유지 (서버 인증 없는 localStorage 시연) |
| 회원가입 | 회원가입 버튼 | 입력 검사, 회원 저장 → 가입 완료 화면 → 프로필 수정 또는 홈 |
| 친구 찾기 | 하트 버튼 | 친구 목록에 추가 |
| 친구 찾기 | 프로필 보기 | `friend-profile.html` |
| 내 친구 목록 | 친구 카드 | `friend-profile.html` |
| 소모임 목록 | 모임 카드 | `group-detail.html#baseball` 등 모임별 주소 |
| 마이페이지 | 프로필 수정 버튼 | `profile-edit.html` |

소모임 상세는 `data/groups.json`과 직접 만든 모임을 읽고 주소 뒤의 ID로 해당 모임을 찾아 표시합니다. 기존 `#baseball`, `#reading`, `#cafe`, `#exhibition`, `#photo`, `#walk` 주소도 유지합니다.

만든 모임은 목록과 마이페이지의 만든 모임 탭에 표시되고, 참여, 찜한 모임도 마이페이지에서 각각 확인합니다. 상세의 정산 버튼은 해당 모임 ID를 전달해 참여 인원과 이름을 불러옵니다.

## 친구 파트의 현재 상세 화면 전환

- 친구 프로필: `#flower`, `#star`, `#moon`, `#spring`
- 공강 비교: `#with-flower`, `#with-star`, `#with-moon`, `#with-spring`

친구 프로필, 공강 비교의 기존 CSS 선택은 유지했습니다. 예은 담당 소모임, 프로필의 전환과 저장은 JS 이벤트로 처리하며, 캘린더도 팀원이 구현한 JS 달력을 사용합니다.
