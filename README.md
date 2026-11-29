# SM TOWN

> 눈송이들의 취향이 만나는 곳

웹프로그래밍 1분반 **16팀 SM TOWN** 프로젝트입니다.
취향이 맞는 친구와 소모임을 찾고, 함께한 만남을 기록하는 대학생 소셜 플랫폼을 HTML, CSS, JavaScript로 만듭니다.

**🔗 사이트 바로가기: <https://jye1225.github.io/sw-town/index.html>**

## 주요 화면

| 화면 | 바로가기 | 담당 |
| --- | --- | --- |
| 홈 | [index.html](https://jye1225.github.io/sw-town/index.html) | 해인 |
| 로그인, 회원가입 | [login.html](https://jye1225.github.io/sw-town/login.html), [signup.html](https://jye1225.github.io/sw-town/signup.html) | 해인 |
| 친구 찾기, 목록, 프로필 | [friend.html](https://jye1225.github.io/sw-town/friend.html), [friends.html](https://jye1225.github.io/sw-town/friends.html), [friend-profile.html](https://jye1225.github.io/sw-town/friend-profile.html) | 효원 |
| 소모임 목록, 상세 | [group.html](https://jye1225.github.io/sw-town/group.html), [group-detail.html](https://jye1225.github.io/sw-town/group-detail.html) | 예은 |
| 만남 기록 캘린더 | [calendar.html](https://jye1225.github.io/sw-town/calendar.html) | 해인 |
| 마이페이지, 프로필 수정, 공강 비교 | [mypage.html](https://jye1225.github.io/sw-town/mypage.html), [profile-edit.html](https://jye1225.github.io/sw-town/profile-edit.html), [timetable.html](https://jye1225.github.io/sw-town/timetable.html) | 예은, 효원 |

기말 예은 파트에는 `group-create.html`(소모임 만들기), `settle.html`(정산 계산기)이 추가되었습니다. 모임 목록, 상세, 마이페이지에서 연결됩니다.

화면별 연결 관계와 CSS 파일은 [사이트맵](docs/sitemap.md)에 정리되어 있습니다.

## 로컬에서 실행하기

패키지 설치나 빌드 과정은 없습니다. JSON을 fetch로 읽으므로 HTML 파일을 직접 열지 말고 아래 로컬 서버를 사용합니다.

```sh
git clone https://github.com/jye1225/sw-town.git
cd sw-town
```

**VS Code + Live Server (권장)**

1. `sw-town` 폴더를 VS Code에서 엽니다.
2. 권장 확장 프로그램 **Live Server**를 설치합니다.
3. `index.html`을 우클릭하고 **Open with Live Server**를 선택합니다.
4. `http://127.0.0.1:5500`에서 확인합니다.

**Python 사용 시**

```sh
python -m http.server 5500 --bind 127.0.0.1
```

`http://127.0.0.1:5500`을 열고, 종료할 때는 터미널에서 `Ctrl+C`를 누릅니다.

## 폴더 구조

```text
sw-town/
├── index.html              # 홈
├── login.html              # 로그인
├── signup.html             # 회원가입
├── friend.html             # 친구 찾기
├── friends.html            # 내 친구 목록
├── friend-profile.html     # 친구 프로필
├── group.html              # 소모임 목록
├── group-detail.html       # 소모임 상세
├── group-create.html       # 소모임 만들기
├── settle.html             # 모임 정산 계산기
├── calendar.html           # 만남 기록 캘린더
├── mypage.html             # 마이페이지
├── profile-edit.html       # 프로필 수정
├── timetable.html          # 친구와 공강 맞추기
├── about.html              # 서비스 소개
├── record-write.html       # 만남 기록 작성, 수정
├── notice.html             # 공지사항, FAQ
├── hotplace.html           # 카테고리별 핫플레이스
├── trade.html              # 눈송이 나눔 장터
├── css/
│   ├── common.css          # 공통 변수, 헤더, 푸터, 버튼 등
│   ├── index.css           # 홈
│   ├── auth.css            # 로그인, 회원가입
│   ├── friend.css          # 친구 화면, 시간표
│   ├── group.css           # 소모임 화면
│   ├── profile.css         # 마이페이지, 프로필 수정
│   └── calendar.css        # 캘린더
├── js/                    # 페이지별 DOM 이벤트, 저장, 공통 테마
├── data/                  # 기본 데이터 JSON (소모임은 groups.json)
├── images/
│   ├── main/               # 홈 카드 사진
│   ├── group/              # 소모임 일러스트
│   ├── memory/             # 캘린더 만남 기록 사진
│   ├── profile/            # 프로필 이미지
│   └── logo/
├── src/
│   └── fonts/              # 웹폰트(이서윤체)와 출처
├── docs/
│   ├── planning.md         # 기획
│   └── sitemap.md          # 사이트맵
├── .vscode/                # 팀 공통 편집, Live Server 설정
├── .editorconfig
├── .gitattributes
└── .gitignore
```

빈 이미지 폴더는 `.gitkeep`으로 Git에 보관합니다.

## 작성 규칙

- 파일명은 소문자와 하이픈을 사용합니다. 예: `friend-profile.html`
- UTF-8, LF 줄바꿈, 공백 2칸 들여쓰기를 사용합니다.
- CSS는 `common.css` → 화면 전용 CSS → `theme.css` 순서로 연결합니다.
- 색상, 여백 등 공통 값은 `common.css`의 CSS 변수(`--color-*` 등)를 사용합니다.
- 헤더와 네비게이션은 모든 화면에 같은 마크업을 복사해 사용하고, 현재 화면 메뉴에만 `is-active`와 `aria-current="page"`를 붙입니다.
- 이미지와 페이지 경로는 상대 경로로 작성합니다.

## 협업 방법

팀원은 저장소의 collaborator로 초대받아야 push할 수 있습니다.
담당 작업 브랜치에서 작업한 뒤 Pull Request로 `main`에 합칩니다.

```sh
git switch main
git pull --ff-only origin main
git switch -c feature/작업-이름
# 담당 HTML과 CSS 수정 후
git add 수정한-파일
git commit -m "feat: 작업 내용"
git push -u origin feature/작업-이름
```

push한 뒤 GitHub에서 **Compare & pull request**를 눌러 PR을 만듭니다.

## 문서

- [기획](docs/planning.md): 프로젝트 소개, 팀 구성, 디자인 규칙, 개발 범위
- [사이트맵](docs/sitemap.md): 화면 목록, 화면 간 이동, CSS 연결

## 기말 예은 파트

| 화면 | 동작 | JavaScript |
| --- | --- | --- |
| 소모임 목록 | JSON과 직접 만든 모임 합치기, 카테고리, 검색, 정렬, 찜 | `group.js` |
| 소모임 상세 | 참여, 취소, 아바타, 마감 시간, 댓글, 삭제, 준비물 체크, 지도 | `group-detail.js` |
| 소모임 만들기 | 입력 검사, 모임 저장, 만든 사람을 참여자로 등록 | `group-create.js` |
| 정산 계산기 | 균등 분배, 직접 입력, 정수 금액과 인원 검사, 합계 확인 | `settle.js` |
| 마이페이지 | 프로필, 참여, 찜, 직접 만든 모임, 시간표, 활동 배지, 다크모드, 로그아웃 | `mypage.js` |
| 프로필 수정 | 닉네임, 관심사, 소개, 사진 저장, 로그인 닉네임도 갱신 | `profile-edit.js` |

- `community.js`: 모임 데이터, 카드 만들기, 참여, 찜과 프로필 저장을 함께 사용합니다.
- `theme.js`와 `theme.css`: 모든 페이지에서 같은 다크모드 설정을 읽습니다.
- 칩, 버튼, 모임 카드, 입력, 제목 간격은 `common.css`에서 관리합니다. 반응형 기준은 480px, 768px, 1024px입니다.
- 예은 담당 화면의 전환과 저장은 JS 이벤트를 사용하며, 폼에는 `label`, `required`, `min`, `max` 등 기본 HTML을 사용합니다.

### 팀원과 공유하는 저장 규칙

| 키 | 내용 |
| --- | --- |
| `users`, `loginUser` | 기존 로그인 정보. 프로필 저장 시 닉네임만 갱신 |
| `sm-town-friends`, `sm-town-timetable`, `myRecords` | 기존 친구, 시간표, 만남 기록을 읽음. 새 만남 기록은 작성자 `ownerEmail`도 저장 |
| `sm-town-profile:이메일` | 내 프로필, 관심사, 사진 |
| `sm-town-saved-groups:이메일` | 찜한 모임 ID 목록 |
| `sm-town-created-groups` | 만든 모임. `ownerEmail`로 구분 |
| `sm-town-group-joins` | 모임 ID별 추가 참여자. 이메일, 닉네임 저장 |
| `sm-town-group-comments` | 모임 댓글. 작성자 이메일로 본인 삭제 구분 |
| `sm-town-checklist:이메일:모임ID` | 사용자별 준비물 체크 |
| `sm-town-theme` | `light` 또는 `dark` |

기본 소모임은 `data/groups.json`에 있고, 기존 `#baseball`, `#reading`, `#cafe` 등의 상세 주소도 유지합니다.

첫 만남 기록 배지는 작성자 이메일이 현재 로그인 계정과 같은 기록만 셉니다. 작성자 정보가 없는 예전 기록은 임의로 배정하지 않으며, 해당 계정으로 수정해 저장하면 작성자가 기록됩니다.

localStorage를 사용하는 수업용 시연입니다. 같은 브라우저, 주소에서 새로고침해도 데이터가 유지되며, 다른 기기와 실시간으로 공유되지는 않습니다. 기존 친구, 시간표, 만남 기록은 팀원이 만든 브라우저 공통 키를 그대로 읽습니다. 프로필과 찜, 준비물은 로그인 이메일별로 나눠 저장합니다.

### 확인 순서

1. 회원가입 또는 로그인 → 프로필 수정 → 마이페이지 반영을 확인합니다.
2. 미래 날짜로 소모임을 만들고 상세의 아바타, 참여 인원과 마이페이지의 만든 모임을 확인합니다.
3. 다른 모임을 찜, 참여하고 새로고침 후 상태, 준비물 체크, 댓글 작성, 삭제를 확인합니다.
4. 상세에서 정산으로 이동해 10,000원/3명 균등 분배와 직접 입력 합계 오류를 확인합니다.
5. 마이페이지의 다크모드를 켜고 다른 페이지로 이동합니다.

## 중간 제출 자료

[제출 준비](docs/submission.md)와 `scripts/prepare-submission.py`는 HTML/CSS 중심의 중간 제출 기준입니다. 기말 ZIP을 준비할 때는 JS, JSON도 포함하도록 최종 제출 양식에 맞춰 별도로 확인해야 합니다.
