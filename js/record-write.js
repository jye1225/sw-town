// ------- 해인 작업 부분 -------
/* 기록 작성 */

const recordForm = document.getElementById("record-form");
const recordError = document.getElementById("record-error");
const dateInput = document.getElementById("record-date");
const titleInput = document.getElementById("record-title");
const placeInput = document.getElementById("record-place");
const memoInput = document.getElementById("record-memo");
const memoCount = document.getElementById("memo-count");
const placeTypeBox = document.getElementById("place-type-chips");
const placeTypeNameInput = document.getElementById("place-type-name");
const friendChips = document.getElementById("friend-chips");
const friendNameInput = document.getElementById("friend-name");
const photoInput = document.getElementById("record-photo");
const photoPreview = document.getElementById("photo-preview");
const defaultPhoto = "images/profile/snow-avatar.svg";

let placeType = ""; // 고른 장소 종류
let selectedFriends = []; // 고른 친구 이름들
let photoData = ""; // 올린 사진 (글자로 바꾼 사진 데이터)

/* 로그인 여부 체크 */
if (!getLoginUser()) {
  recordForm.style.display = "none";
  document.getElementById("login-notice").style.display = "block";
}

const editId = localStorage.getItem("editRecordId");
const writeDate = localStorage.getItem("writeDate");
localStorage.removeItem("editRecordId");
localStorage.removeItem("writeDate");

if (writeDate) {
  dateInput.value = writeDate + "T12:00";
} else {
  const now = new Date();
  dateInput.value =
    now.getFullYear() +
    "-" +
    twoDigits(now.getMonth() + 1) +
    "-" +
    twoDigits(now.getDate()) +
    "T" +
    twoDigits(now.getHours()) +
    ":" +
    twoDigits(now.getMinutes());
}

let editRecord = null;
if (editId) {
  const myRecords = getMyRecords();
  for (const record of myRecords) {
    if (record.id === editId) {
      editRecord = record;
    }
  }
}

/* 장소 칩 */
function selectPlaceType(value) {
  placeType = value;
  const placeTypeChips = document.querySelectorAll("#place-type-chips .chip");
  for (const chip of placeTypeChips) {
    if (chip.getAttribute("value") === value) {
      chip.setAttribute("class", "chip chip--active");
    } else {
      chip.setAttribute("class", "chip");
    }
  }
}

function addPlaceTypeChip(value) {
  const chip = document.createElement("button");
  chip.setAttribute("type", "button");
  chip.setAttribute("class", "chip");
  chip.setAttribute("value", value);
  chip.innerText = value;
  placeTypeBox.appendChild(chip);
  connectPlaceTypeChip(chip);
}

function connectPlaceTypeChip(chip) {
  chip.addEventListener("click", () => {
    selectPlaceType(chip.getAttribute("value"));
  });
}

const firstPlaceTypeChips = document.querySelectorAll("#place-type-chips .chip");
const placeTypeNames = [];
for (const chip of firstPlaceTypeChips) {
  placeTypeNames.push(chip.getAttribute("value"));
  connectPlaceTypeChip(chip);
}

/* 칩 추가 */
function addNewPlaceType() {
  const name = placeTypeNameInput.value;
  if (name === "") {
    return;
  }
  if (!hasItem(placeTypeNames, name)) {
    placeTypeNames.push(name);
    addPlaceTypeChip(name);
  }
  selectPlaceType(name);
  placeTypeNameInput.value = "";
}

document.getElementById("place-type-add-btn").addEventListener("click", addNewPlaceType);
placeTypeNameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    addNewPlaceType();
  }
});

/* 친구 칩 */
const friendNames = ["꽃송이", "별송이", "달송이", "봄송이"];

function addFriendChip(name, selected) {
  const chip = document.createElement("button");
  chip.setAttribute("type", "button");
  chip.setAttribute("class", "chip");
  chip.innerText = name;

  if (selected) {
    selectedFriends.push(name);
    chip.setAttribute("class", "chip chip--active");
  }

  chip.addEventListener("click", () => {
    if (hasItem(selectedFriends, name)) {
      selectedFriends = selectedFriends.filter((friend) => friend !== name);
      chip.setAttribute("class", "chip");
    } else {
      selectedFriends.push(name);
      chip.setAttribute("class", "chip chip--active");
    }
  });

  friendChips.appendChild(chip);
}

/* 칩 추가 */
function addNewFriend() {
  const name = friendNameInput.value;
  if (name === "") {
    return;
  }

  if (!hasItem(friendNames, name)) {
    friendNames.push(name);
    addFriendChip(name, true);
  }
  friendNameInput.value = "";
}

document.getElementById("friend-add-btn").addEventListener("click", addNewFriend);

friendNameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    addNewFriend();
  }
});

if (editRecord) {
  for (const name of editRecord.friends) {
    if (!hasItem(friendNames, name)) {
      friendNames.push(name);
    }
  }
}

for (const name of friendNames) {
  addFriendChip(name, editRecord && hasItem(editRecord.friends, name));
}

/* 사진 업로드 기능 */
const photoTypes = ["image/jpeg", "image/png", "image/webp"];

photoInput.addEventListener("change", () => {
  const file = photoInput.files[0];
  if (!file) {
    return;
  }

  if (!hasItem(photoTypes, file.type)) {
    alert("JPG, PNG, WebP 사진만 올릴 수 있어요.");
    photoInput.value = "";
    return;
  }

  if (file.size > 1000000) {
    alert("사진은 1MB 이하로 골라 주세요.");
    photoInput.value = "";
    return;
  }

  const reader = new FileReader();
  reader.addEventListener("load", () => {
    photoData = reader.result;
    photoPreview.setAttribute("src", photoData);
  });
  reader.readAsDataURL(file);
});

if (editRecord) {
  document.getElementById("write-title").innerText = "만남 기록 수정하기";
  document.getElementById("save-btn").innerText = "수정 완료";
  let time = "12:00";
  if (editRecord.time) {
    time = editRecord.time;
  }
  dateInput.value = editRecord.date + "T" + time;
  titleInput.value = editRecord.title;
  placeInput.value = editRecord.place;
  memoInput.value = editRecord.memo;
  if (editRecord.placeType) {
    if (!hasItem(placeTypeNames, editRecord.placeType)) {
      placeTypeNames.push(editRecord.placeType);
      addPlaceTypeChip(editRecord.placeType);
    }
    selectPlaceType(editRecord.placeType);
  }
  photoData = editRecord.photo;
  photoPreview.setAttribute("src", photoData);
}

function updateMemoCount() {
  memoCount.innerText = memoInput.value.length + " / 100자";
}
memoInput.addEventListener("keyup", updateMemoCount);
memoInput.addEventListener("change", updateMemoCount);
updateMemoCount();

function showError(event, message) {
  event.preventDefault();
  recordError.innerText = message;
  recordError.style.display = "block";
}

/* 세이브 */
recordForm.addEventListener("submit", (event) => {
  // ------- 예은 작업 부분: 활동 배지에 사용할 작성자 확인 -------
  const recordUser = getLoginUser();
  if (!recordUser) {
    showError(event, "로그인 후 기록을 저장해 주세요.");
    return;
  }
  // ---------------------
  if (titleInput.value.length > 20) {
    showError(event, "제목은 20자 이하로 입력해 주세요.");
    return;
  }

  if (placeType === "") {
    showError(event, "장소 종류를 하나 골라 주세요.");
    return;
  }

  if (selectedFriends.length === 0) {
    showError(event, "함께한 친구를 한 명 이상 선택해 주세요.");
    return;
  }

  if (memoInput.value.length > 100) {
    showError(event, "메모는 100자 이하로 입력해 주세요.");
    return;
  }

  const dateNumber = toDateNumber(dateInput.value);
  const date =
    Math.floor(dateNumber / 10000) +
    "-" +
    twoDigits(Math.floor(dateNumber / 100) % 100) +
    "-" +
    twoDigits(dateNumber % 100);
  const time = dateInput.value.replace(date + "T", "");

  let id = "my-" + new Date().getTime();
  if (editRecord) {
    id = editRecord.id;
  }

  let photo = defaultPhoto;
  if (photoData !== "") {
    photo = photoData;
  }

  const record = {
    id: id,
    mine: true,
    // ------- 예은 작업 부분: 기록을 수정해도 기존 작성자는 유지 -------
    ownerEmail:
      editRecord && editRecord.ownerEmail
        ? editRecord.ownerEmail
        : recordUser.email,
    // ---------------------
    date: date,
    time: time,
    title: titleInput.value,
    placeType: placeType,
    place: placeInput.value,
    friends: selectedFriends,
    memo: memoInput.value,
    photo: photo,
  };

  const myRecords = getMyRecords().filter((item) => item.id !== id);
  myRecords.push(record);

/* 공간 부족 */
  try {
    saveMyRecords(myRecords);
  } catch (error) {
    showError(event, "저장할 공간이 부족해요. 더 작은 사진을 골라 주세요.");
    return;
  }

  if (editRecord) {
    alert("기록을 수정했어요.");
  } else {
    alert("기록을 저장했어요.");
  }
  localStorage.setItem("showDate", record.date); // 캘린더가 이 날짜를 열어 줍니다.
});
// ---------------------
