// ------- 해인 작업 부분 -------
// 서비스 소개: 마우스 휠, 방향키, 오른쪽 점으로 한 화면씩 넘깁니다.

const pageContainer = document.getElementById("page-container");
const pages = document.querySelectorAll(".about-page");
const dots = document.querySelectorAll(".about-dot");
const totalPages = pages.length;

let currentPage = 0;
let isMoving = false; // 넘어가는 중에는 휠 입력을 잠깐 무시합니다.

// 소개 페이지를 봤으니 메인의 첫 방문 안내는 더 띄우지 않습니다.
localStorage.setItem("visited", "true");

// 휴대폰처럼 좁은 화면에서는 한 화면씩 넘기지 않고 일반 스크롤을 씁니다.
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

// 창 크기가 바뀌면 현재 화면 위치를 다시 맞춥니다.
window.addEventListener("resize", () => {
  if (isWideScreen()) {
    scrollToPage(currentPage);
  } else {
    pageContainer.style.transform = "none";
  }
});
// ---------------------
