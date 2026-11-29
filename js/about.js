/* ------- 해인 작업 부분 -------*/
/* 서비스 소개 */

const pageContainer = document.getElementById("page-container");
const pages = document.querySelectorAll(".about-page");
const dots = document.querySelectorAll(".about-dot");
const totalPages = pages.length;

let currentPage = 0;
let isMoving = false;

localStorage.setItem("visited", "true");

/* 모바일 화면 처리 */
function isWideScreen() {
  return window.innerWidth > 768;
}

function scrollToPage(pageNumber) {
  if (pageNumber < 0 || pageNumber >= totalPages) {
    return;
  }

  currentPage = pageNumber;
  const offset = currentPage * window.innerHeight;
  pageContainer.style.transform = `translateY(-${offset}px)`;

  for (let i = 0; i < dots.length; i++) {
    if (i === currentPage) {
      dots[i].setAttribute("class", "about-dot about-dot--active");
    } else {
      dots[i].setAttribute("class", "about-dot");
    }
  }

  isMoving = true;
  setTimeout(() => {
    isMoving = false;
  }, 700);
}

window.addEventListener("wheel", (event) => {
  if (!isWideScreen() || isMoving) {
    return;
  }
  if (event.deltaY > 0) {
    scrollToPage(currentPage + 1);
  } else {
    scrollToPage(currentPage - 1);
  }
});

document.addEventListener("keydown", (event) => {
  if (!isWideScreen()) {
    return;
  }
  if (event.key === "ArrowDown" || event.key === "PageDown") {
    event.preventDefault();
    scrollToPage(currentPage + 1);
  } else if (event.key === "ArrowUp" || event.key === "PageUp") {
    event.preventDefault();
    scrollToPage(currentPage - 1);
  }
});

for (let i = 0; i < dots.length; i++) {
  dots[i].addEventListener("click", () => {
    scrollToPage(i);
  });
}


window.addEventListener("resize", () => {
  if (isWideScreen()) {
    scrollToPage(currentPage);
  } else {
    pageContainer.style.transform = "none";
  }
});
// ---------------------
