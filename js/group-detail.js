// ------- 예은 작업 부분 -------
let currentGroup = null;
let countdownTimer = null;
const detailArea = document.getElementById("group-detail-content");

function showMembers(group) {
  const members = getGroupMembers(group);
  const user = getCurrentUser();
  const profile = getProfile();
  const list = document.getElementById("member-list");
  list.textContent = "";
  document.getElementById("member-count").textContent = members.length + "명";
  for (let i = 0; i < members.length; i++) {
    const item = createElement("li", "member");
    const avatar = createElement("span", "member-avatar");
    if (user && members[i].email === user.email) {
      const photo = createElement("img", "");
      photo.src = profile.photo;
      photo.alt = "내 프로필";
      avatar.appendChild(photo);
    } else {
      avatar.textContent = members[i].nickname.slice(0, 1);
    }
    item.appendChild(avatar);
    item.appendChild(createElement("strong", "", members[i].nickname));
    list.appendChild(item);
  }
}

function updateJoin() {
  const button = document.getElementById("join-button");
  const joined = hasJoinedGroup(currentGroup);
  const closed = isGroupClosed(currentGroup);
  if (joined) button.textContent = "참여 취소하기";
  else if (closed) button.textContent = "모집 마감";
  else button.textContent = "참여 신청하기";
  button.disabled = !joined && closed;
  document.getElementById("group-status").textContent = closed
    ? "모집 마감"
    : "모집 중";
  document.getElementById("capacity-text").textContent =
    getGroupMembers(currentGroup).length + " / " + currentGroup.capacity + "명";
  showMembers(currentGroup);
}

function updateCountdown() {
  if (!currentGroup) return;
  const seconds = Math.max(
    0,
    Math.floor((new Date(currentGroup.deadline) - new Date()) / 1000),
  );
  let text = "모집이 마감됐어요";
  if (getGroupMembers(currentGroup).length >= currentGroup.capacity)
    text = "정원이 모두 찼어요";
  else if (seconds > 0) {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    text = `마감까지 ${days}일 ${hours}시간 ${minutes}분 ${seconds % 60}초`;
  }
  document.getElementById("countdown").textContent = text;
  updateJoin();
  countdownTimer = setTimeout(updateCountdown, 1000);
}

function showComments() {
  const user = getCurrentUser();
  let comments = readStorage("sm-town-group-comments", []);
  if (!Array.isArray(comments)) comments = [];
  const list = document.getElementById("comment-list");
  list.textContent = "";
  const visible = comments.filter(function (item) {
    return item.groupId === currentGroup.id;
  });
  if (visible.length === 0)
    list.appendChild(createElement("li", "muted", "첫 인사를 남겨 보세요."));
  for (let i = 0; i < visible.length; i++) {
    const comment = visible[i];
    const item = createElement("li", "comment-item");
    item.appendChild(createElement("strong", "", comment.nickname));
    item.appendChild(createElement("p", "comment-text", comment.text));
    item.appendChild(
      createElement("small", "muted", formatDateTime(comment.date)),
    );
    if (user && comment.email === user.email) {
      const remove = createElement("button", "text-button", "삭제");
      remove.type = "button";
      remove.addEventListener("click", function () {
        if (!confirm("내 댓글을 삭제할까요?")) return;
        let all = readStorage("sm-town-group-comments", []);
        all = all.filter(function (other) {
          return other.id !== comment.id;
        });
        if (saveStorage("sm-town-group-comments", all)) showComments();
      });
      item.appendChild(remove);
    }
    list.appendChild(item);
  }
}

function showChecklist() {
  const list = document.getElementById("supplies-list");
  list.textContent = "";
  const saved = readStorage(
    userStorageKey("checklist") + ":" + currentGroup.id,
    [],
  );
  for (let i = 0; i < currentGroup.supplies.length; i++) {
    const label = createElement("label", "check-item");
    const input = createElement("input", "");
    input.type = "checkbox";
    input.value = String(i);
    input.checked = saved.indexOf(String(i)) !== -1;
    input.disabled = !getCurrentUser();
    input.addEventListener("change", function () {
      const selected = [];
      const inputs = list.querySelectorAll("input");
      for (let j = 0; j < inputs.length; j++)
        if (inputs[j].checked) selected.push(inputs[j].value);
      saveStorage(
        userStorageKey("checklist") + ":" + currentGroup.id,
        selected,
      );
    });
    label.appendChild(input);
    label.appendChild(document.createTextNode(currentGroup.supplies[i]));
    list.appendChild(label);
  }
}

function showDetail() {
  clearTimeout(countdownTimer);
  let id;
  try {
    id = decodeURIComponent(location.hash.slice(1));
  } catch (error) {
    id = "";
  }
  if (!id) id = "baseball";
  currentGroup = allGroups.find((group) => group.id === id);
  if (!currentGroup) {
    detailArea.hidden = true;
    document.getElementById("detail-missing").hidden = false;
    return;
  }
  detailArea.hidden = false;
  document.getElementById("detail-missing").hidden = true;
  document.getElementById("group-title").textContent = currentGroup.name;
  document.getElementById("group-category").textContent = currentGroup.category;
  document.getElementById("group-introduction").textContent =
    currentGroup.introduction;
  document.getElementById("group-date").textContent = formatDateTime(
    currentGroup.date,
  );
  document.getElementById("group-deadline").textContent = formatDateTime(
    currentGroup.deadline,
  );
  document.getElementById("group-place").textContent = currentGroup.place;
  document.getElementById("group-cover").src = currentGroup.image;
  document.getElementById("group-cover").alt =
    currentGroup.category + " 모임 일러스트";
  const saveArea = document.getElementById("detail-save");
  saveArea.textContent = "";
  saveArea.appendChild(createSaveButton(currentGroup));
  document.getElementById("settle-link").href =
    "settle.html?group=" + encodeURIComponent(currentGroup.id);
  document.getElementById("group-owner").textContent =
    currentGroup.ownerName || "SM TOWN 모임장";
  showChecklist();
  showComments();
  updateCountdown();
}

document.getElementById("join-button").addEventListener("click", function () {
  if (currentGroup && toggleGroupParticipation(currentGroup)) {
    updateJoin();
    showMessage(
      hasJoinedGroup(currentGroup)
        ? "참여 신청했어요. 마이페이지에서도 확인할 수 있어요."
        : "참여 신청을 취소했어요.",
    );
  }
});
document.getElementById("group-place").addEventListener("click", function () {
  if (currentGroup)
    window.open(
      "https://map.naver.com/p/search/" +
        encodeURIComponent(currentGroup.place),
      "_blank",
      "noopener,noreferrer",
    );
});
document
  .getElementById("comment-form")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    const user = requireLogin();
    if (!user || !currentGroup) return;
    const input = document.getElementById("comment-text");
    const text = input.value.trim();
    if (!text) {
      showMessage("댓글 내용을 입력해 주세요.");
      return;
    }
    let comments = readStorage("sm-town-group-comments", []);
    if (!Array.isArray(comments)) comments = [];
    comments.push({
      id: "comment-" + Date.now(),
      groupId: currentGroup.id,
      email: user.email,
      nickname: getProfile().nickname,
      text: text,
      date: new Date().toISOString(),
    });
    if (saveStorage("sm-town-group-comments", comments)) {
      input.value = "";
      showComments();
    }
  });
window.addEventListener("hashchange", showDetail);
window.addEventListener("pagehide", function () {
  clearTimeout(countdownTimer);
});
loadGroups(showDetail);
// ---------------------
