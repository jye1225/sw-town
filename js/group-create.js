// ------- 예은 작업 부분 -------
const createForm = document.getElementById("group-create-form");
if (!getCurrentUser()) document.getElementById("create-submit").disabled = true;

createForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const user = requireLogin();
  if (!user) return;
  const name = document.getElementById("group-name").value.trim();
  const category = document.getElementById("group-category").value;
  const date = document.getElementById("group-date").value;
  const deadline = document.getElementById("group-deadline").value;
  const place = document.getElementById("group-place").value.trim();
  const capacity = Number(document.getElementById("group-capacity").value);
  const introduction = document
    .getElementById("group-introduction")
    .value.trim();
  if (
    !name ||
    !place ||
    !introduction ||
    groupCategories.indexOf(category) === -1
  ) {
    showMessage("모임 이름, 카테고리, 장소와 소개를 모두 입력해 주세요.");
    return;
  }
  if (!Number.isInteger(capacity) || capacity < 2 || capacity > 30) {
    showMessage("정원은 2명부터 30명까지의 정수로 입력해 주세요.");
    return;
  }
  if (
    !date ||
    !deadline ||
    new Date(date) <= new Date() ||
    new Date(deadline) <= new Date() ||
    new Date(deadline) > new Date(date)
  ) {
    showMessage(
      "앞으로의 모임 일정을 선택하고, 모집 마감은 지금 이후부터 모임 시작 전까지로 정해 주세요.",
    );
    return;
  }
  const images = {
    운동: "baseball.svg",
    독서: "books.svg",
    카페: "coffee.svg",
    문화: "art.svg",
    산책: "walk.svg",
  };
  const group = {
    id: "group-" + Date.now(),
    name: name,
    category: category,
    date: date,
    deadline: deadline,
    place: place,
    capacity: capacity,
    introduction: introduction,
    image: "images/group/" + images[category],
    participants: [],
    ownerEmail: user.email,
    ownerName: getProfile().nickname,
    createdAt: new Date().toISOString(),
    supplies: ["모임 일정 확인", "만나는 장소 확인"],
  };
  const groups = getCreatedGroups();
  groups.push(group);
  if (!saveStorage("sm-town-created-groups", groups)) return;
  // 정원에 모임장도 포함되므로 만들 때 함께 등록합니다.
  const joins = readStorage("sm-town-group-joins", {});
  joins[group.id] = [{ email: user.email, nickname: getProfile().nickname }];
  if (!saveStorage("sm-town-group-joins", joins)) return;
  location.href = "group-detail.html#" + group.id;
});
// ---------------------
