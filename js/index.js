// ------- 해인 작업 부분 -------
/* 핫플레이스 */

const greeting = document.getElementById("hero-greeting");
const firstVisit = document.getElementById("first-visit");
const firstVisitClose = document.getElementById("first-visit-close");
const placeList = document.getElementById("place-list");
const placeTabs = document.querySelectorAll("#place-tabs .chip");

let rankedPlaces = [];

const user = getLoginUser();
if (user) {
  greeting.innerText = `${user.nickname}님, 오늘도 반가워요!`;
  document.getElementById("guide-title").innerText = "오늘의 만남을 남겨 볼까요?";
  document.getElementById("guide-desc").innerText =
    "함께한 친구와 장소를 기록하면 캘린더와 핫플레이스에 반영돼요.";
  const guideLink = document.getElementById("guide-link");
  guideLink.setAttribute("href", "record-write.html");
  guideLink.innerText = "만남 기록 남기기 →";
}

/* 첫 방문 안내 */
if (localStorage.getItem("visited")) {
  firstVisit.style.display = "none";
}

firstVisitClose.addEventListener("click", () => {
  localStorage.setItem("visited", "true");
  firstVisit.style.display = "none";
});

/* 핫플레이스 */
fetch("data/places.json")
  .then((response) => response.json())
  .then((data) => {
    loadRecords((records) => {
      rankedPlaces = rankPlaces(data.places, records);
      showPlaces("전체");
    });
  })
  .catch((error) => {
    console.error("핫플레이스를 불러오지 못했어요.", error);
    placeList.innerHTML = "<li>핫플레이스를 불러오지 못했어요.</li>";
  });

function showPlaces(category) {
  let filtered = rankedPlaces;
  if (category !== "전체") {
    filtered = rankedPlaces.filter((place) => place.category === category);
  }

  const topPlaces = filtered.slice(0, 4);
  let html = "";
  for (let i = 0; i < topPlaces.length; i++) {
    const place = topPlaces[i];
    html += `
      <li class="place-item">
        <a href="hotplace.html" class="place-card" value="${i}">
          <img src="${place.image}" alt="${place.name} 사진" class="place-card__img" />
          <span class="place-card__rank">${i + 1}</span>
          <div class="place-card__body">
            <h3 class="place-card__name">${place.name}</h3>
            <p class="place-card__count">${place.category} · 만남 기록 ${place.total}개</p>
          </div>
        </a>
      </li>`;
  }
  placeList.innerHTML = html;

/* 상세 팝업 */
  const placeCards = document.querySelectorAll(".place-card");
  for (const card of placeCards) {
    card.addEventListener("click", (event) => {
      event.preventDefault();
      openPlaceModal(topPlaces[parseInt(card.getAttribute("value"))]);
    });
  }
}

for (const tab of placeTabs) {
  tab.addEventListener("click", () => {
    for (const other of placeTabs) {
      other.setAttribute("class", "chip");
    }
    tab.setAttribute("class", "chip chip--active");
    showPlaces(tab.getAttribute("value"));
  });
}

/* 나눔 글 */
const tradePreview = document.getElementById("trade-preview");

function showTradePreview(trades) {
  let html = "";
  let count = 0;
  for (let i = trades.length - 1; i >= 0 && count < 3; i--) {
    const trade = trades[i];
    if (!trade.claimed) {
      let photo = '<div class="trade-item__photo trade-item__photo--empty">사진 없음</div>';
      if (trade.photo) {
        photo = `<img class="trade-item__photo" src="${trade.photo}" alt="${trade.name} 사진" />`;
      }
      html += `
        <li class="trade-item">
          <a href="trade.html" class="trade-item__link">
            ${photo}
            <strong class="trade-item__name">${trade.name}</strong>
            <span class="trade-item__place">${trade.place}</span>
          </a>
        </li>`;
      count++;
    }
  }

  if (html === "") {
    html = "<li>지금은 나눔 중인 물건이 없어요.</li>";
  }
  tradePreview.innerHTML = html;
}

const savedTrades = JSON.parse(localStorage.getItem("sm-town-trades"));
if (savedTrades) {
  showTradePreview(savedTrades);
} else {
  fetch("trade-data.json")
    .then((response) => response.json())
    .then((data) => {
      showTradePreview(data.trades);
    })
    .catch((error) => {
      console.error("나눔 글을 불러오지 못했어요.", error);
      tradePreview.innerHTML = "<li>나눔 글을 불러오지 못했어요.</li>";
    });
}

/* 오늘의 강의 */
const weekNames = ["일", "월", "화", "수", "목", "금", "토"];
const classTimes = ["09-11", "11-13", "13-15", "15-17", "17-19"];
const defaultTimetable = [
  "대학의 이해", "", "대학의 이해", "", "",
  "", "영어회화", "", "영어회화", "",
  "교양 수업", "", "교양 수업", "", "",
  "", "", "", "", "",
  "", "", "", "", "",
];

const now = new Date();
const todayDay = now.getDay(); // 0 일요일 ~ 6 토요일
document.getElementById("today-date").innerText =
  `${now.getMonth() + 1}월 ${now.getDate()}일 ${weekNames[todayDay]}요일`;

let timetable = JSON.parse(localStorage.getItem("sm-town-timetable"));
if (!timetable || timetable.length !== 25) {
  timetable = defaultTimetable;
}

const todayClasses = document.getElementById("today-classes");
let classHtml = "";
if (todayDay >= 1 && todayDay <= 5) {
  for (let row = 0; row < 5; row++) {
    const course = timetable[row * 5 + (todayDay - 1)];
    if (course) {
      classHtml += `<li><span class="today-list__time">${classTimes[row]}</span> ${course}</li>`;
    }
  }
}
if (classHtml === "") {
  classHtml = '<li>오늘은 수업이 없어요. <a href="group.html">함께할 소모임을 찾아보세요!</a></li>';
}
todayClasses.innerHTML = classHtml;

/* 오늘의 날씨 */
const weatherBox = document.getElementById("weather");

/* 이모지로 날씨 표시 */
function getWeather(code) {
  if (code === 0) {
    return { icon: "☀️", text: "맑음" };
  } else if (code === 1) {
    return { icon: "🌤️", text: "대체로 맑음" };
  } else if (code === 2) {
    return { icon: "⛅", text: "구름 조금" };
  } else if (code === 3) {
    return { icon: "☁️", text: "흐림" };
  } else if (code === 45 || code === 48) {
    return { icon: "🌫️", text: "안개" };
  } else if (code >= 51 && code <= 67) {
    return { icon: "🌧️", text: "비" };
  } else if (code >= 71 && code <= 77) {
    return { icon: "🌨️", text: "눈" };
  } else if (code >= 80 && code <= 82) {
    return { icon: "🌦️", text: "소나기" };
  } else if (code >= 85 && code <= 86) {
    return { icon: "🌨️", text: "눈 소나기" };
  }
  return { icon: "⛈️", text: "뇌우" };
}

const todayText =
  now.getFullYear() + "-" + twoDigits(now.getMonth() + 1) + "-" + twoDigits(now.getDate());

fetch(
  "https://api.open-meteo.com/v1/forecast?latitude=37.546&longitude=126.964" +
    "&current=temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code" +
    "&hourly=temperature_2m,weather_code" +
    "&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunset" +
    "&wind_speed_unit=ms&timezone=Asia%2FSeoul&forecast_days=2"
)
  .then((response) => response.json())
  .then((data) => {
    const current = data.current;
    const weather = getWeather(current.weather_code);
    const sunset = data.daily.sunset[0].replace(todayText + "T", ""); // "17:14"

    let hoursHtml = "";
    for (let i = 1; i <= 5; i++) {
      const index = now.getHours() + i * 3;
      const hourWeather = getWeather(data.hourly.weather_code[index]);
      hoursHtml += `
        <li class="weather__hour">
          <span>${index % 24}시</span>
          <span class="weather__hour-icon">${hourWeather.icon}</span>
          <strong>${Math.round(data.hourly.temperature_2m[index])}°</strong>
        </li>`;
    }

    weatherBox.innerHTML = `
      <div class="weather__main">
        <span class="weather__icon">${weather.icon}</span>
        <div class="weather__now">
          <p class="weather__temp">${Math.round(current.temperature_2m)}°</p>
          <p class="weather__desc">${weather.text} · 체감 ${Math.round(current.apparent_temperature)}°</p>
        </div>
        <div class="weather__range">
          <p>최고 ${Math.round(data.daily.temperature_2m_max[0])}°</p>
          <p>최저 ${Math.round(data.daily.temperature_2m_min[0])}°</p>
        </div>
      </div>
      <ul class="weather__stats">
        <li><span>습도</span><strong>${current.relative_humidity_2m}%</strong></li>
        <li><span>바람</span><strong>${current.wind_speed_10m}m/s</strong></li>
        <li><span>강수 확률</span><strong>${data.daily.precipitation_probability_max[0]}%</strong></li>
        <li><span>일몰</span><strong>${sunset}</strong></li>
      </ul>
      <ul class="weather__hours">${hoursHtml}</ul>`;

    document.getElementById("weather-time").innerText =
      twoDigits(now.getHours()) + ":" + twoDigits(now.getMinutes()) + " 기준";
  })
  .catch((error) => {
    console.error("날씨를 불러오지 못했어요.", error);
    weatherBox.innerHTML =
      '<p class="weather__error">날씨 정보를 불러오지 못했어요. 인터넷 연결을 확인해 주세요.</p>';
  });

/* 공지사항과 FAQ 미리 보기 */
fetch("data/notice.json")
  .then((response) => response.json())
  .then((data) => {
    let noticeHtml = "";
    for (const notice of data.notices.slice(0, 3)) {
      noticeHtml += `
        <li><a href="notice.html" class="notice-preview__link">
          <span class="notice-preview__title">${notice.title}</span>
          <span class="notice-preview__date">${notice.date.replace("-", ".").replace("-", ".")}</span>
        </a></li>`;
    }
    document.getElementById("notice-preview").innerHTML = noticeHtml;

    let faqHtml = "";
    for (const faq of data.faqs.slice(0, 3)) {
      faqHtml += `
        <li><a href="notice.html" class="notice-preview__link faq-link">
          <span class="notice-preview__title">Q. ${faq.question}</span>
        </a></li>`;
    }
    document.getElementById("faq-preview").innerHTML = faqHtml;

    const faqLinks = document.querySelectorAll(".faq-link, #faq-more");
    for (const link of faqLinks) {
      link.addEventListener("click", () => {
        localStorage.setItem("noticeTab", "faq");
      });
    }
  })
  .catch((error) => {
    console.error("공지사항을 불러오지 못했어요.", error);
  });
// ---------------------
