// ------- 해인 작업 부분 -------
// 만남 기록: 기본 기록(data/records.json)과 내가 쓴 기록(localStorage)을 합쳐서 사용합니다.

function getMyRecords() {
  return JSON.parse(localStorage.getItem("myRecords")) || [];
}

function saveMyRecords(records) {
  localStorage.setItem("myRecords", JSON.stringify(records));
}

// 기록을 모두 불러온 뒤 callback 함수에 넘겨 줍니다.
function loadRecords(callback) {
  fetch("data/records.json")
    .then((response) => response.json())
    .then((data) => {
      callback(data.records.concat(getMyRecords()));
    })
    .catch((error) => {
      console.error("만남 기록을 불러오지 못했어요.", error);
      callback(getMyRecords());
    });
}

// "2026-10-15" 같은 날짜 글자를 숫자 20261015로 바꿉니다.
// 연도는 Math.floor(숫자 / 10000), 월은 Math.floor(숫자 / 100) % 100, 일은 숫자 % 100
function toDateNumber(date) {
  return parseInt(date.replace("-", "").replace("-", ""));
}

// 숫자를 두 자리 글자로 바꿉니다. 예: 9 → "09"
function twoDigits(number) {
  if (number < 10) {
    return "0" + number;
  }
  return number.toString();
}

// 20261015 → "2026.10.15"
function toDotDate(dateNumber) {
  const year = Math.floor(dateNumber / 10000);
  const month = Math.floor(dateNumber / 100) % 100;
  const day = dateNumber % 100;
  return year + "." + twoDigits(month) + "." + twoDigits(day);
}

// 배열 안에 같은 값이 있는지 확인합니다.
function hasItem(list, value) {
  for (let i = 0; i < list.length; i++) {
    if (list[i] === value) {
      return true;
    }
  }
  return false;
}

// 장소별 기록 수를 더해서 많이 기록된 순서로 정렬합니다.
// place.count는 다른 눈송이들의 기록 수, records는 내 캘린더 기록입니다.
function rankPlaces(places, records) {
  for (let i = 0; i < places.length; i++) {
    let myCount = 0;
    for (let j = 0; j < records.length; j++) {
      if (records[j].place === places[i].name) {
        myCount++;
      }
    }
    places[i].total = places[i].count + myCount;
  }

  // 앞뒤 두 장소를 비교해서 기록이 더 많은 장소를 앞으로 보냅니다.
  for (let i = 0; i < places.length; i++) {
    for (let j = 0; j < places.length - 1 - i; j++) {
      if (places[j].total < places[j + 1].total) {
        const temp = places[j];
        places[j] = places[j + 1];
        places[j + 1] = temp;
      }
    }
  }
  return places;
}
// ---------------------
