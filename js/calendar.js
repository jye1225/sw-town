/* ------- 해인 작업 부분 ------- */
/* 만남 기록 캘린더 */

const monthTitle = document.getElementById("month-title");
const calendarDays = document.getElementById("calendar-days");
const recordDetail = document.getElementById("record-detail");
const friendFilter = document.getElementById("friend-filter");
const weekNames = ["일", "월", "화", "수", "목", "금", "토"];

const today = new Date();
let year = today.getFullYear();
let month = today.getMonth() + 1;
let allRecords = [];
let selectedDate = 0;

/* 날짜 안 골랐을 때는 숨김 */
function hideDetail() {
  recordDetail.innerHTML = "";
  recordDetail.style.display = "none";
}
hideDetail();

const showDate = localStorage.getItem("showDate");
localStorage.removeItem("showDate");
if (showDate) {
  const showNumber = toDateNumber(showDate);
  year = Math.floor(showNumber / 10000);
  month = Math.floor(showNumber / 100) % 100;
}

loadRecords((records) => {
  allRecords = records;
  fillFriendOptions();
  if (showDate) {
    selectDate(toDateNumber(showDate));
  } else {
    showMonth();
  }
});


function makeDate(y, m, d) {
  const date = new Date();
  date.setDate(1);
  date.setFullYear(y);
  date.setMonth(m - 1);
  date.setDate(d);
  return date;
}

function getLastDate() {
  let last = 28;
  for (let d = 29; d <= 31; d++) {
    if (makeDate(year, month, d).getMonth() === month - 1) {
      last = d;
    }
  }
  return last;
}

function getVisibleRecords() {
  const friend = friendFilter.value;
  if (friend === "전체") {
    return allRecords;
  }
  return allRecords.filter((record) => hasItem(record.friends, friend));
}

function getRecordsOfDate(dateNumber) {
  return getVisibleRecords().filter(
    (record) => toDateNumber(record.date) === dateNumber
  );
}

function getRecordsOfMonth() {
  return getVisibleRecords().filter(
    (record) => Math.floor(toDateNumber(record.date) / 100) === year * 100 + month
  );
}

function fillFriendOptions() {
  const names = [];
  for (const record of allRecords) {
    for (const friend of record.friends) {
      if (!hasItem(names, friend)) {
        names.push(friend);
      }
    }
  }

  for (const name of names) {
    const option = document.createElement("option");
    option.setAttribute("value", name);
    option.innerText = name;
    friendFilter.appendChild(option);
  }
}

function showMonth() {
  monthTitle.innerText = year + "." + twoDigits(month);

  const firstDay = makeDate(year, month, 1).getDay(); // 1일의 요일
  const lastDate = getLastDate(); // 이번 달 마지막 날짜
  let html = "";

  for (let i = 0; i < firstDay; i++) {
    html += '<li class="day day--empty"></li>';
  }

  for (let day = 1; day <= lastDate; day++) {
    const dateNumber = year * 10000 + month * 100 + day;
    const records = getRecordsOfDate(dateNumber);

    let dayClass = "day";
    if (
      year === today.getFullYear() &&
      month === today.getMonth() + 1 &&
      day === today.getDate()
    ) {
      dayClass = "day day--today";
    }

    if (records.length > 0) {
      let buttonClass = "day__link";
      if (dateNumber === selectedDate) {
        buttonClass = "day__link day__link--selected";
      }
      html += `
        <li class="${dayClass} day--record">
          <button type="button" class="${buttonClass}" value="${dateNumber}">
            <span class="day__number">${day}</span>
            <img class="day__photo" src="${records[0].photo}" alt="${day}일 사진" />
            <span class="day__count">기록 ${records.length}개</span>
          </button>
        </li>`;
    } else {
      html += `<li class="${dayClass}"><span class="day__number">${day}</span></li>`;
    }
  }

  calendarDays.innerHTML = html;

  const dayButtons = document.querySelectorAll(".day__link");
  for (const button of dayButtons) {
    button.addEventListener("click", () => {
      selectDate(parseInt(button.getAttribute("value")));
    });
  }

  showSummary();

  if (Math.floor(selectedDate / 100) !== year * 100 + month) {
    selectedDate = 0;
    hideDetail();
  }
}

/* 이번 달 요약 */
function showSummary() {
  const monthRecords = getRecordsOfMonth();
  const dates = [];
  const friends = [];
  const places = [];

  for (const record of monthRecords) {
    if (!hasItem(dates, record.date)) {
      dates.push(record.date);
    }
    for (const friend of record.friends) {
      friends.push(friend);
    }
    places.push(record.place);
  }

  document.getElementById("summary-days").innerText = dates.length + "일";
  document.getElementById("summary-friend").innerText = getMostCommon(friends);
  document.getElementById("summary-place").innerText = getMostCommon(places);
}

function getMostCommon(list) {
  const counts = {};
  let best = "-";
  let bestCount = 0;

  for (const item of list) {
    if (counts[item]) {
      counts[item] = counts[item] + 1;
    } else {
      counts[item] = 1;
    }

    if (counts[item] > bestCount) {
      best = item;
      bestCount = counts[item];
    }
  }
  return best;
}

/* 날짜 선택 > 기록 보여주기 */
function selectDate(dateNumber) {
  selectedDate = dateNumber;
  showMonth();

  const records = getRecordsOfDate(dateNumber);
  const day = dateNumber % 100;
  const weekDay = makeDate(year, month, day).getDay();
  let html = `<h3 class="record-detail__date">${month}월 ${day}일 (${weekNames[weekDay]}) · 기록 ${records.length}개</h3>`;

  for (const record of records) {
    html += `
      <article class="record">
        <img class="record__photo" src="${record.photo}" alt="${record.title} 사진" />
        <div class="record__body">
          <h4 class="record__title">${record.title}</h4>
          <p class="record__meta">${getMetaText(record, dateNumber)}</p>
          <p class="record__friend">함께한 친구 · ${record.friends.join(", ")}</p>
          <p class="record__memo">${record.memo}</p>
          ${getRecordButtons(record)}
        </div>
      </article>`;
  }
  recordDetail.innerHTML = html;
  recordDetail.style.display = "block";

  /* 수정 */
  const editLinks = document.querySelectorAll(".record__edit");
  for (const link of editLinks) {
    link.addEventListener("click", () => {
      localStorage.setItem("editRecordId", link.getAttribute("value"));
    });
  }

  const deleteButtons = document.querySelectorAll(".record__delete");
  for (const button of deleteButtons) {
    button.addEventListener("click", () => {
      deleteRecord(button.getAttribute("value"));
    });
  }
}

function getMetaText(record, dateNumber) {
  let text = toDotDate(dateNumber);
  if (record.time) {
    text += " " + record.time;
  }
  text += " · ";
  if (record.placeType) {
    text += record.placeType + " · ";
  }
  return text + record.place;
}

function getRecordButtons(record) {
  if (!record.mine) {
    return "";
  }
  return `
    <div class="record__actions">
      <a href="record-write.html" class="btn btn--sm record__edit" value="${record.id}">수정</a>
      <button type="button" class="btn btn--sm record__delete" value="${record.id}">삭제</button>
    </div>`;
}

function deleteRecord(id) {
  if (!confirm("이 기록을 삭제할까요?")) {
    return;
  }

  const myRecords = getMyRecords().filter((record) => record.id !== id);
  saveMyRecords(myRecords);
  allRecords = allRecords.filter((record) => record.id !== id);

  if (getRecordsOfDate(selectedDate).length > 0) {
    selectDate(selectedDate);
  } else {
    selectedDate = 0;
    showMonth();
    hideDetail();
  }
}

document.getElementById("prev-month").addEventListener("click", () => {
  month--;
  if (month < 1) {
    month = 12;
    year--;
  }
  showMonth();
});

document.getElementById("next-month").addEventListener("click", () => {
  month++;
  if (month > 12) {
    month = 1;
    year++;
  }
  showMonth();
});

friendFilter.addEventListener("change", () => {
  selectedDate = 0;
  showMonth();
  hideDetail();
});

document.getElementById("write-btn").addEventListener("click", () => {
  localStorage.removeItem("editRecordId");
  if (selectedDate) {
    const writeDate =
      Math.floor(selectedDate / 10000) +
      "-" +
      twoDigits(Math.floor(selectedDate / 100) % 100) +
      "-" +
      twoDigits(selectedDate % 100);
    localStorage.setItem("writeDate", writeDate);
  }
});
// ---------------------
