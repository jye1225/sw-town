/* ------- 해인 작업 부분 -------*/
/* 핫플레이스 */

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


function hasKeyword(text, keyword) {
  if (keyword === "") {
    return true;
  }
  return text.replace(keyword, "") !== text;
}

function showPlaces() {
  const keyword = placeSearch.value;
  let html = "";

  for (let i = 0; i < rankedPlaces.length; i++) {
    const place = rankedPlaces[i];
    const categoryMatch = currentCategory === "전체" || place.category === currentCategory;
    if (categoryMatch && hasKeyword(place.name, keyword)) {
      html += `
        <li class="hotplace-card">
          <img src="${place.image}" alt="${place.name} 사진" class="hotplace-card__img detail-open" value="${i}" />
          <span class="place-card__rank">${i + 1}</span>
          <div class="hotplace-card__body">
            <span class="tag tag--olive">${place.category}</span>
            <h2 class="hotplace-card__name detail-open" value="${i}">${place.name}</h2>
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

  /* 지도 버튼 + 상세 팝업 */
  const detailOpeners = document.querySelectorAll(".detail-open");
  for (const opener of detailOpeners) {
    opener.addEventListener("click", () => {
      openPlaceModal(rankedPlaces[parseInt(opener.getAttribute("value"))]);
    });
  }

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

placeSearch.addEventListener("keyup", showPlaces);
// ---------------------
