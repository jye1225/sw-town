// ------- 해인 작업 부분 -------
// 만남 기록 작성, 수정: 입력한 기록을 localStorage(myRecords)에 저장합니다.

const recordForm = document.getElementById("record-form");
const recordError = document.getElementById("record-error");
const dateInput = document.getElementById("record-date");
const titleInput = document.getElementById("record-title");
const placeInput = document.getElementById("record-place");
const memoInput = document.getElementById("record-memo");
const memoCount = document.getElementById("memo-count");
const friendChecks = document.getElementsByClassName("friend-check");
const photoSelect = document.getElementById("record-photo");
const photoPreview = document.getElementById("photo-preview");

// 1. 로그인한 사용자만 기록을 남길 수 있습니다.
if (!getLoginUser()) {
  recordForm.style.display = "none";
  document.getElementById("login-notice").style.display = "block";
}

// 2. 캘린더에서 넘어온 정보: 수정할 기록 id, 미리 고른 날짜
const editId = localStorage.getItem("editRecordId");
const writeDate = localStorage.getItem("writeDate");
localStorage.removeItem("editRecordId");
localStorage.removeItem("writeDate");

// 날짜 기본값은 캘린더에서 고른 날짜, 없으면 오늘입니다.
if (writeDate) {
  dateInput.value = writeDate;
} else {
  const today = new Date();
  dateInput.value =
    today.getFullYear() +
    "-" +
    twoDigits(today.getMonth() + 1) +
    "-" +
    twoDigits(today.getDate());
}

// 수정할 때는 저장된 내용을 입력칸에 채웁니다.
let editRecord = null;
if (editId) {
  const myRecords = getMyRecords();
  for (const record of myRecords) {
    if (record.id === editId) {
      editRecord = record;
    }
  }
}

if (editRecord) {
  document.getElementById("write-title").innerText = "만남 기록 수정하기";
  document.getElementById("save-btn").innerText = "수정 완료";
  dateInput.value = editRecord.date;
  titleInput.value = editRecord.title;
  placeInput.value = editRecord.place;
  memoInput.value = editRecord.memo;
  for (const check of friendChecks) {
    check.checked = hasItem(editRecord.friends, check.value);
  }
  photoSelect.value = editRecord.photo;
}

// 사진을 고르면 아래 미리보기 사진이 바뀝니다.
function updatePreview() {
  photoPreview.setAttribute("src", photoSelect.value);
}
photoSelect.addEventListener("change", updatePreview);
updatePreview();

// 3. 핫플레이스 이름을 버튼으로 보여 주고, 누르면 장소 칸에 입력합니다.
fetch("data/places.json")
  .then((response) => response.json())
  .then((data) => {
    const placeChips = document.getElementById("place-chips");
    for (const place of data.places) {
      const button = document.createElement("button");
      button.setAttribute("type", "button");
      button.setAttribute("class", "chip");
      button.innerText = place.name;
      button.addEventListener("click", () => {
        placeInput.value = place.name;
      });
      placeChips.appendChild(button);
    }
  })
  .catch((error) => {
    console.error("장소 목록을 불러오지 못했어요.", error);
  });

// 4. 메모 글자 수 표시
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

// 5. 저장하기: 입력이 맞으면 저장하고, 폼이 제출되어 캘린더(action)로 이동합니다.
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

  if (memoInput.value.length > 100) {
    showError(event, "메모는 100자 이하로 입력해 주세요.");
    return;
  }

  const friends = [];
  for (const check of friendChecks) {
    if (check.checked) {
      friends.push(check.value);
    }
  }

  if (friends.length === 0) {
    showError(event, "함께한 친구를 한 명 이상 선택해 주세요.");
    return;
  }

  let id = "my-" + new Date().getTime();
  if (editRecord) {
    id = editRecord.id;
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
    date: dateInput.value,
    title: titleInput.value,
    place: placeInput.value,
    friends: friends,
    memo: memoInput.value,
    photo: photoSelect.value,
  };

  // 수정이면 같은 id의 기록을 지우고, 새 내용으로 다시 넣습니다.
  const myRecords = getMyRecords().filter((item) => item.id !== id);
  myRecords.push(record);
  saveMyRecords(myRecords);

  if (editRecord) {
    alert("기록을 수정했어요.");
  } else {
    alert("기록을 저장했어요.");
  }
  localStorage.setItem("showDate", record.date); // 캘린더가 이 날짜를 열어 줍니다.
});
// ---------------------
