// ------- 해인 작업 부분 -------
/* 만남 기록 */

function getMyRecords() {
  return JSON.parse(localStorage.getItem("myRecords")) || [];
}

function saveMyRecords(records) {
  localStorage.setItem("myRecords", JSON.stringify(records));
}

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
/* "2026-10-15" to 숫자 변환 */
function toDateNumber(date) {
  return parseInt(date.replace("-", "").replace("-", ""));
}

function twoDigits(number) {
  if (number < 10) {
    return "0" + number;
  }
  return number.toString();
}

function toDotDate(dateNumber) {
  const year = Math.floor(dateNumber / 10000);
  const month = Math.floor(dateNumber / 100) % 100;
  const day = dateNumber % 100;
  return year + "." + twoDigits(month) + "." + twoDigits(day);
}

function hasItem(list, value) {
  for (let i = 0; i < list.length; i++) {
    if (list[i] === value) {
      return true;
    }
  }
  return false;
}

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
