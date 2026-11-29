// ------- 해인 작업 부분 -------
// 만남 기록 캘린더: Date 객체로 달력을 만들고, 날짜를 누르면 그날의 기록을 보여 줍니다.

const monthTitle = document.getElementById("month-title");
const calendarDays = document.getElementById("calendar-days");
const recordDetail = document.getElementById("record-detail");
const friendFilter = document.getElementById("friend-filter");
const weekNames = ["일", "월", "화", "수", "목", "금", "토"];
const emptyMessage = "<p>사진이 있는 날짜를 선택하면 기록이 열려요.</p>";

const today = new Date();
let year = today.getFullYear();
let month = today.getMonth() + 1; // 1월 ~ 12월
let allRecords = [];
let selectedDate = 0; // 선택한 날짜 숫자 (예: 20261015), 없으면 0

// 기록을 저장하고 돌아오면 그 날짜가 있는 달을 엽니다.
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

// 원하는 연, 월, 일로 Date 객체를 만듭니다. (10주 Date의 set 메소드)
// 날짜를 1일로 먼저 바꿔 두어야 월을 바꿀 때 날짜가 넘치지 않습니다.
function makeDate(y, m, d) {
  const date = new Date();
  date.setDate(1);
  date.setFullYear(y);
  date.setMonth(m - 1);
  date.setDate(d);
  return date;
}

// 이번 달의 마지막 날짜: 28일부터 31일까지 날짜를 넣어 보고, 같은 달인 날까지만 셉니다.
function getLastDate() {
  let last = 28;
  for (let d = 29; d <= 31; d++) {
    if (makeDate(year, month, d).getMonth() === month - 1) {
      last = d;
    }
  }
  return last;
}

// 친구 필터에 맞는 기록만 돌려줍니다.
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

// 지금 보고 있는 달의 기록만 돌려줍니다. 예: 2026년 10월 → 202610
function getRecordsOfMonth() {
  return getVisibleRecords().filter(
    (record) => Math.floor(toDateNumber(record.date) / 100) === year * 100 + month
  );
}

// 기록에 나오는 친구 이름으로 필터 목록을 만듭니다.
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

// 1. 달력 그리기
function showMonth() {
  monthTitle.innerText = year + "." + twoDigits(month);

  const firstDay = makeDate(year, month, 1).getDay(); // 1일의 요일
  const lastDate = getLastDate(); // 이번 달 마지막 날짜
  let html = "";

  // 1일 앞의 빈칸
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

  // 새로 만든 날짜 버튼마다 클릭 이벤트를 연결합니다.
  const dayButtons = document.querySelectorAll(".day__link");
  for (const button of dayButtons) {
    button.addEventListener("click", () => {
      selectDate(parseInt(button.getAttribute("value")));
    });
  }

  showSummary();

  // 선택한 날짜가 이번 달이 아니면 상세 기록을 비웁니다.
  if (Math.floor(selectedDate / 100) !== year * 100 + month) {
    selectedDate = 0;
    recordDetail.innerHTML = emptyMessage;
  }
}

// 2. 이번 달 요약: 만난 날 수, 가장 많이 만난 친구, 자주 간 장소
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

// 배열에서 가장 많이 나온 값을 찾습니다. 비어 있으면 "-"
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

// 3. 날짜를 선택하면 아래에 그날의 기록을 보여 줍니다.
function selectDate(dateNumber) {
  selectedDate = dateNumber;
  showMonth(); // 선택 테두리를 다시 그립니다.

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
          <p class="record__meta">${toDotDate(dateNumber)} · ${record.place}</p>
          <p class="record__friend">함께한 친구 · ${record.friends.join(", ")}</p>
          <p class="record__memo">${record.memo}</p>
          ${getRecordButtons(record)}
        </div>
      </article>`;
  }
  recordDetail.innerHTML = html;

  // 수정 링크: 어떤 기록을 고칠지 저장한 뒤 링크대로 작성 페이지로 이동합니다.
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

// 내가 쓴 기록(mine이 true)에만 수정, 삭제 버튼을 붙입니다.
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
    recordDetail.innerHTML = "<p>기록이 삭제되었어요.</p>";
  }
}

// 4. 이전 달, 다음 달 버튼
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

// 5. 친구 필터를 바꾸면 달력과 요약을 다시 그립니다.
friendFilter.addEventListener("change", () => {
  selectedDate = 0;
  showMonth();
  recordDetail.innerHTML = emptyMessage;
});

// 6. 날짜를 고른 상태에서 기록 남기기를 누르면 그 날짜가 미리 입력됩니다.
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
