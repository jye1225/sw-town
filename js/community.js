// ------- 예은 작업 부분 -------
let allGroups = [];
const groupCategories = ["운동", "독서", "카페", "문화", "산책"];

function readStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value === null ? fallback : value;
  } catch (error) {
    return fallback;
  }
}

function saveStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    showMessage(
      "저장 공간이 부족하거나 저장이 차단됐어요. 사진 크기를 줄이고 다시 시도해 주세요.",
    );
    return false;
  }
}

function showMessage(text) {
  const message = document.getElementById("page-message");
  if (message) {
    message.textContent = text;
    message.hidden = false;
    message.scrollIntoView({ block: "nearest" });
  }
}

function getCurrentUser() {
  const user = readStorage("loginUser", null);
  return user && user.email ? user : null;
}

function requireLogin() {
  const user = getCurrentUser();
  if (!user)
    showMessage(
      "로그인 후 이용할 수 있어요. 위쪽 로그인 메뉴에서 로그인해 주세요.",
    );
  return user;
}

function userStorageKey(name) {
  const user = getCurrentUser();
  return "sm-town-" + name + ":" + (user ? user.email : "guest");
}

function getProfile() {
  const user = getCurrentUser();
  const saved = readStorage(userStorageKey("profile"), {});
  return {
    nickname: saved.nickname || (user ? user.nickname : "눈송이"),
    age: saved.age || 22,
    department: saved.department || "숙명여자대학교",
    mbti: saved.mbti || "INFP",
    interests: Array.isArray(saved.interests)
      ? saved.interests
      : ["독서", "영화", "산책", "카페"],
    song: saved.song === undefined ? "밤편지 - 아이유" : saved.song,
    introduction:
      saved.introduction === undefined
        ? "책 읽기와 산책을 좋아해요."
        : saved.introduction,
    photo: saved.photo || "images/profile/snow-avatar.svg",
  };
}

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function formatDateTime(value) {
  const date = new Date(value);
  if (isNaN(date.getTime())) return "일정 확인 중";
  const days = ["일", "월", "화", "수", "목", "금", "토"];
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${date.getMonth() + 1}월 ${date.getDate()}일 (${days[date.getDay()]}) ${hours}:${minutes}`;
}

function getCreatedGroups() {
  const groups = readStorage("sm-town-created-groups", []);
  return Array.isArray(groups) ? groups : [];
}

function loadGroups(callback) {
  return fetch("data/groups.json")
    .then(function (response) {
      if (!response.ok) throw new Error("모임 불러오기 실패");
      return response.json();
    })
    .then(function (data) {
      allGroups = data.groups.concat(getCreatedGroups());
    })
    .catch(function () {
      allGroups = getCreatedGroups();
      showMessage(
        "기본 모임을 불러오지 못했어요. 새로고침하거나 잠시 후 다시 방문해 주세요.",
      );
    })
    .then(function () {
      callback(allGroups);
    });
}

function getGroupMembers(group) {
  const joins = readStorage("sm-town-group-joins", {});
  const added = Array.isArray(joins[group.id]) ? joins[group.id] : [];
  return group.participants.concat(added);
}

function hasJoinedGroup(group) {
  const user = getCurrentUser();
  if (!user) return false;
  return getGroupMembers(group).some((member) => member.email === user.email);
}

function isGroupClosed(group) {
  return (
    getGroupMembers(group).length >= group.capacity ||
    new Date(group.deadline).getTime() <= Date.now()
  );
}

function toggleGroupParticipation(group) {
  const user = requireLogin();
  if (!user) return false;
  const joins = readStorage("sm-town-group-joins", {});
  let members = Array.isArray(joins[group.id]) ? joins[group.id] : [];
  if (hasJoinedGroup(group)) {
    if (!confirm("이 모임의 참여 신청을 취소할까요?")) return false;
    members = members.filter(function (member) {
      return member.email !== user.email;
    });
  } else {
    if (isGroupClosed(group)) {
      showMessage("모집이 마감됐어요. 다른 모임을 둘러보세요.");
      return false;
    }
    members.push({ email: user.email, nickname: getProfile().nickname });
  }
  joins[group.id] = members;
  return saveStorage("sm-town-group-joins", joins);
}

function getSavedGroupIds() {
  const ids = readStorage(userStorageKey("saved-groups"), []);
  return Array.isArray(ids) ? ids : [];
}

function toggleSavedGroup(groupId) {
  if (!requireLogin()) return false;
  const ids = getSavedGroupIds();
  const index = ids.indexOf(groupId);
  if (index === -1) ids.push(groupId);
  else ids.splice(index, 1);
  return saveStorage(userStorageKey("saved-groups"), ids);
}

function createSaveButton(group) {
  const saved = getSavedGroupIds().indexOf(group.id) !== -1;
  const button = createElement(
    "button",
    "save-group",
    saved ? "♥ 찜 취소" : "♡ 찜하기",
  );
  button.type = "button";
  button.addEventListener("click", function () {
    if (toggleSavedGroup(group.id)) {
      const selected = getSavedGroupIds().indexOf(group.id) !== -1;
      button.textContent = selected ? "♥ 찜 취소" : "♡ 찜하기";
    }
  });
  return button;
}

function createGroupCard(group) {
  const card = createElement("article", "group-card");
  const href = "group-detail.html#" + encodeURIComponent(group.id);
  const cover = createElement("a", "group-card__cover");
  cover.href = href;
  const image = createElement("img", "group-card__image");
  image.src = group.image;
  image.alt = group.category + " 모임 일러스트";
  cover.appendChild(image);
  card.appendChild(cover);
  const body = createElement("div", "group-card__body");
  const meta = createElement("div", "group-card__meta");
  meta.appendChild(createElement("span", "tag", group.category));
  meta.appendChild(
    createElement(
      "span",
      "group-status",
      isGroupClosed(group) ? "모집 마감" : "모집 중",
    ),
  );
  body.appendChild(meta);
  const title = createElement("h2", "");
  const titleLink = createElement("a", "group-title-link", group.name);
  titleLink.href = href;
  title.appendChild(titleLink);
  body.appendChild(title);
  body.appendChild(createElement("p", "muted", group.introduction));
  body.appendChild(
    createElement("p", "group-card__info", formatDateTime(group.date)),
  );
  body.appendChild(createElement("p", "group-card__info", group.place));
  const footer = createElement("div", "group-card__footer");
  footer.appendChild(
    createElement(
      "span",
      "",
      getGroupMembers(group).length + " / " + group.capacity + "명",
    ),
  );
  footer.appendChild(createSaveButton(group));
  body.appendChild(footer);
  const detailLink = createElement("a", "text-link", "모임 보기");
  detailLink.href = href;
  body.appendChild(detailLink);
  card.appendChild(body);
  return card;
}

function renderGroupCards(container, groups, emptyText) {
  container.textContent = "";
  if (groups.length === 0)
    container.appendChild(createElement("p", "empty-state", emptyText));
  for (let i = 0; i < groups.length; i++)
    container.appendChild(createGroupCard(groups[i]));
}

const accountUser = getCurrentUser();
const hint = document.getElementById("login-hint");
if (hint) hint.hidden = Boolean(accountUser);
const account = document.getElementById("profile-btn");
if (account && accountUser) account.textContent = getProfile().nickname;
const logoutButton = document.getElementById("member-logout");
if (logoutButton) {
  logoutButton.hidden = !accountUser;
  logoutButton.addEventListener("click", function () {
    logout();
    location.href = "index.html";
  });
}
// ---------------------
