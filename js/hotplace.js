// ------- 해인 작업 부분 -------
// 핫플레이스: 카테고리 버튼과 검색으로 장소 순위를 걸러 봅니다.

const hotplaceList = document.getElementById("hotplace-list");
const placeTabs = document.querySelectorAll("#place-tabs .chip");
const placeSearch = document.getElementById("place-search");

let rankedPlaces = [];
let currentCategory = "전체";

fetch("data/places.json")
  .then((response) => response.json())
  .then((data) => {
    loadRecords((records) => {
      rankedPlaces = rankPlaces(data.places, records);
      showPlaces();
    });
  })
  .catch((error) => {
    console.error("핫플레이스를 불러오지 못했어요.", error);
    hotplaceList.innerHTML = "<li>핫플레이스를 불러오지 못했어요.</li>";
  });

// 글자 안에 검색어가 들어 있는지 확인합니다.
// replace로 검색어를 지웠을 때 글자가 달라지면 검색어가 들어 있는 것입니다.
function hasKeyword(text, keyword) {
  if (keyword === "") {
    return true;
  }
  return text.replace(keyword, "") !== text;
}

function showPlaces() {
  const keyword = placeSearch.value;
  let html = "";

  // 순위는 전체 기준으로 매기고, 걸러진 장소도 원래 순위를 보여 줍니다.
  for (let i = 0; i < rankedPlaces.length; i++) {
    const place = rankedPlaces[i];
    const categoryMatch = currentCategory === "전체" || place.category === currentCategory;
    if (categoryMatch && hasKeyword(place.name, keyword)) {
      html += `
        <li class="hotplace-card">
          <img src="${place.image}" alt="${place.name} 사진" class="hotplace-card__img" />
          <span class="place-card__rank">${i + 1}</span>
          <div class="hotplace-card__body">
            <span class="tag tag--olive">${place.category}</span>
            <h2 class="hotplace-card__name">${place.name}</h2>
            <p class="hotplace-card__desc">${place.desc}</p>
            <p class="hotplace-card__count">만남 기록 ${place.total}개</p>
            <div class="hotplace-card__links">
              <a href="${place.link}" class="btn btn--sm">관련 소모임</a>
              <button type="button" class="btn btn--sm map-btn" value="${place.name}">
                지도에서 보기
              </button>
            </div>
          </div>
        </li>`;
    }
  }

  if (html === "") {
    hotplaceList.innerHTML = "<li>조건에 맞는 장소가 없어요.</li>";
    return;
  }
  hotplaceList.innerHTML = html;

  // 지도 버튼: 네이버 지도 검색 결과를 새 창으로 엽니다. (10주 window.open)
  const mapButtons = document.querySelectorAll(".map-btn");
  for (const button of mapButtons) {
    button.addEventListener("click", () => {
      const name = button.getAttribute("value");
      window.open(`https://map.naver.com/p/search/${name}`);
    });
  }
}

for (const tab of placeTabs) {
  tab.addEventListener("click", () => {
    for (const other of placeTabs) {
      other.setAttribute("class", "chip");
    }
    tab.setAttribute("class", "chip chip--active");
    currentCategory = tab.getAttribute("value");
    showPlaces();
  });
}

// 검색창에 글자를 입력할 때마다 목록을 다시 거릅니다.
placeSearch.addEventListener("keyup", showPlaces);
// ---------------------
