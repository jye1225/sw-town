// ------- 해인 작업 부분 -------
// 메인 페이지: 로그인 인사, 첫 방문 안내, 카테고리별 핫플레이스 상위 3곳

const greeting = document.getElementById("hero-greeting");
const firstVisit = document.getElementById("first-visit");
const firstVisitClose = document.getElementById("first-visit-close");
const placeList = document.getElementById("place-list");
const placeTabs = document.querySelectorAll("#place-tabs .chip");

let rankedPlaces = [];

// 1. 로그인한 사용자에게 인사하고, 아래 안내 문구를 기록 남기기로 바꿉니다.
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

// 2. 처음 방문했을 때만 서비스 소개 안내를 보여 줍니다.
if (localStorage.getItem("visited")) {
  firstVisit.style.display = "none";
}

firstVisitClose.addEventListener("click", () => {
  localStorage.setItem("visited", "true");
  firstVisit.style.display = "none";
});

// 3. 핫플레이스: 장소 정보와 만남 기록을 불러와 순위를 계산합니다.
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

  const topPlaces = filtered.slice(0, 3);
  let html = "";
  for (let i = 0; i < topPlaces.length; i++) {
    const place = topPlaces[i];
    html += `
      <li class="place-item">
        <a href="${place.link}" class="place-card">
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
}

// 카테고리 버튼을 누르면 선택 표시를 옮기고 목록을 다시 그립니다.
for (const tab of placeTabs) {
  tab.addEventListener("click", () => {
    for (const other of placeTabs) {
      other.setAttribute("class", "chip");
    }
    tab.setAttribute("class", "chip chip--active");
    showPlaces(tab.getAttribute("value"));
  });
}
// ---------------------
