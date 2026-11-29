// ------- 예은 작업 부분 -------
const profile = getProfile();
document.getElementById("my-photo").src = profile.photo;
document.getElementById("my-name").textContent = profile.nickname;
document.getElementById("my-mbti").textContent = profile.mbti;
document.getElementById("my-info").textContent =
  profile.age + "세, " + profile.department;
document.getElementById("my-introduction").textContent =
  profile.introduction || "나를 소개하는 한마디를 적어 보세요.";
document.getElementById("my-song").textContent =
  profile.song || "요즘 좋아하는 노래를 등록해 보세요.";
const interestTags = document.getElementById("my-interests");
for (let i = 0; i < profile.interests.length; i++)
  interestTags.appendChild(createElement("span", "tag", profile.interests[i]));
if (profile.interests.length === 0)
  interestTags.appendChild(
    createElement("p", "muted", "좋아하는 관심사를 골라 보세요."),
  );
const friendIds = readStorage("sm-town-friends", []);
document.getElementById("my-friend-count").textContent =
  (Array.isArray(friendIds) ? friendIds.length : 0) + "명";
if (new URLSearchParams(location.search).get("saved") === "1")
  showMessage("프로필을 저장했어요.");

// 시간표 페이지와 같은 순서로 읽어야 요일과 과목이 맞습니다.
let timetable = readStorage("sm-town-timetable", null);
const defaultCourses = [
  "대학의 이해",
  "",
  "대학의 이해",
  "",
  "",
  "",
  "영어회화",
  "",
  "영어회화",
  "",
  "교양 수업",
  "",
  "교양 수업",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
  "",
];
if (!Array.isArray(timetable) || timetable.length !== 25)
  timetable = defaultCourses;
const times = ["09-11", "11-13", "13-15", "15-17", "17-19"];
const tableBody = document.getElementById("my-week-body");
for (let row = 0; row < 5; row++) {
  const tr = document.createElement("tr");
  const th = createElement("th", "", times[row]);
  th.scope = "row";
  tr.appendChild(th);
  for (let day = 0; day < 5; day++) {
    const course = timetable[row * 5 + day];
    tr.appendChild(
      createElement("td", course ? "course" : "free-time", course || "공강"),
    );
  }
  tableBody.appendChild(tr);
}

let selectedGroupTab = "joined";
const groupTabButtons = document.querySelectorAll("#my-group-tabs button");
const myGroupsList = document.getElementById("my-groups-list");
function showMyGroups() {
  const user = getCurrentUser();
  const saved = getSavedGroupIds();
  const groups = allGroups.filter(function (group) {
    if (!user) return false;
    if (selectedGroupTab === "saved") return saved.indexOf(group.id) !== -1;
    if (selectedGroupTab === "created") return group.ownerEmail === user.email;
    return hasJoinedGroup(group);
  });
  // ------- 해인 작업 부분: 대표 이미지, 이름, 장소, 시간만 보여 주는 간단한 목록 -------
  myGroupsList.innerHTML = "";
  if (groups.length === 0) {
    let emptyText = "로그인하면 내 모임을 모아 볼 수 있어요.";
    if (getCurrentUser()) {
      emptyText = "아직 모임이 없어요. 좋아하는 모임을 찾아보세요.";
    }
    myGroupsList.appendChild(createElement("li", "empty-state", emptyText));
  }
  for (let i = 0; i < groups.length; i++) {
    const item = createElement("li", "my-group");
    const link = createElement("a", "my-group__link");
    link.setAttribute("href", "group-detail.html#" + groups[i].id);

    const image = createElement("img", "my-group__img");
    image.setAttribute("src", groups[i].image);
    image.setAttribute("alt", groups[i].name + " 대표 이미지");

    const body = createElement("div", "my-group__body");
    body.appendChild(createElement("strong", "my-group__name", groups[i].name));
    body.appendChild(createElement("span", "my-group__meta", "장소 · " + groups[i].place));
    body.appendChild(
      createElement("span", "my-group__meta", "시간 · " + groups[i].date.replace("T", " ")),
    );

    link.appendChild(image);
    link.appendChild(body);
    item.appendChild(link);
    myGroupsList.appendChild(item);
  }
  // ---------------------
}
for (let j = 0; j < groupTabButtons.length; j++) {
  groupTabButtons[j].addEventListener("click", function (event) {
    selectedGroupTab = event.currentTarget.value;
    for (let k = 0; k < groupTabButtons.length; k++)
      groupTabButtons[k].className = "chip";
    event.currentTarget.className = "chip chip--active";
    showMyGroups();
  });
}

function showActivity(groups) {
  const user = getCurrentUser();
  const joined = groups.filter(function (group) {
    return hasJoinedGroup(group);
  });
  const created = groups.filter(function (group) {
    return user && group.ownerEmail === user.email;
  });
  document.getElementById("my-join-count").textContent = joined.length + "개";
  const records = readStorage("myRecords", []);
  let myRecordCount = 0;
  for (let n = 0; n < records.length; n++) {
    if (user && records[n].ownerEmail === user.email) myRecordCount++;
  }
  const badges = [
    {
      title: "첫 만남 기록",
      done: myRecordCount > 0,
      description: "만남 기록을 1개 이상 남겼어요",
    },
    {
      title: "소모임 첫 참여",
      done: joined.length >= 1,
      description: "소모임에 처음 참여했어요",
    },
    {
      title: "소모임 3개 참여",
      done: joined.length >= 3,
      description: "소모임 3개 이상에 참여했어요",
    },
    {
      title: "첫 소모임 개설",
      done: created.length >= 1,
      description: "직접 소모임을 만들었어요",
    },
  ];
  // ------- 해인 작업 부분: 게임 도전과제 느낌으로 ------- //
  const list = document.getElementById("badge-list");
  for (let i = 0; i < badges.length; i++) {
    let badgeClass = "activity-badge";
    let badgeText = "아직 획득하지 않았어요";
    if (badges[i].done) {
      badgeClass = "activity-badge earned";
      badgeText = badges[i].description;
    }
    const badge = createElement("li", badgeClass);
    badge.setAttribute("title", badgeText);

    const icon = createElement("img", "badge-icon");
    icon.setAttribute("src", "images/badge/16_badge_" + (i + 1) + ".png");
    icon.setAttribute("alt", badges[i].title + " 배지");
   /* 임시로 비워둠 */
    const emptyIcon = createElement("span", "badge-icon badge-icon--empty", i + 1);
    icon.addEventListener("error", function () {
      icon.style.display = "none";
      emptyIcon.style.display = "block";
    });

    badge.appendChild(icon);
    badge.appendChild(emptyIcon);
    badge.appendChild(createElement("strong", "badge-title", badges[i].title));
    badge.appendChild(createElement("span", "badge-desc", badgeText));
    list.appendChild(badge);
  }
  // ---------------------
  showMyGroups();
}
loadGroups(showActivity);

// ---------------------
