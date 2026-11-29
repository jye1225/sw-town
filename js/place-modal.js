// ------- 해인 작업 부분 -------
/* 핫플레이스 상세 팝업 */

const placeModal = document.createElement("div");
placeModal.setAttribute("class", "place-modal");
placeModal.innerHTML = `
  <div class="place-modal__box">
    <button type="button" class="place-modal__close" id="place-modal-close" title="닫기">✕</button>
    <img class="place-modal__img" id="place-modal-img" src="" alt="" />
    <div class="place-modal__body">
      <span class="tag tag--olive" id="place-modal-category"></span>
      <h2 class="place-modal__name" id="place-modal-name"></h2>
      <p class="place-modal__desc" id="place-modal-desc"></p>
      <p class="place-modal__count" id="place-modal-count"></p>
      <div class="place-modal__links">
        <a href="group.html" class="btn btn--sm" id="place-modal-link">관련 소모임</a>
        <button type="button" class="btn btn--sm btn--primary btn--inline" id="place-modal-map">
          지도에서 보기
        </button>
      </div>
    </div>
  </div>`;
document.body.appendChild(placeModal);

let modalPlace = null; // 지금 팝업에 보이는 장소

function openPlaceModal(place) {
  modalPlace = place;
  document.getElementById("place-modal-img").setAttribute("src", place.image);
  document.getElementById("place-modal-img").setAttribute("alt", place.name + " 사진");
  document.getElementById("place-modal-category").innerText = place.category;
  document.getElementById("place-modal-name").innerText = place.name;
  document.getElementById("place-modal-desc").innerText = place.desc;
  document.getElementById("place-modal-count").innerText =
    "눈송이들의 만남 기록 " + place.total + "개";
  document.getElementById("place-modal-link").setAttribute("href", place.link);
  placeModal.style.display = "flex";
}

function closePlaceModal() {
  placeModal.style.display = "none";
}

document.getElementById("place-modal-close").addEventListener("click", closePlaceModal);

placeModal.addEventListener("click", (event) => {
  if (event.target === placeModal) {
    closePlaceModal();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closePlaceModal();
  }
});

/* 네이버로 이동 */
document.getElementById("place-modal-map").addEventListener("click", () => {
  window.open(`https://map.naver.com/p/search/${modalPlace.name}`);
});
// ---------------------
