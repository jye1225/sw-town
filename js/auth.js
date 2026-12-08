/* ------- 해인 작업 부분 -------*/
/* 회원 정보 관리, 로컬 */

function getUsers() {
  return JSON.parse(localStorage.getItem("users")) || [];
}

function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function getLoginUser() {
  return JSON.parse(localStorage.getItem("loginUser"));
}

function login(user) {
  const loginUser = { email: user.email, nickname: user.nickname };
  localStorage.setItem("loginUser", JSON.stringify(loginUser));
}

function logout() {
  localStorage.removeItem("loginUser");
}

function rememberReturnPage() {
  const loginLink = document.getElementById("nav-login");
  if (!loginLink) {
    return;
  }
  loginLink.addEventListener("click", () => {
    localStorage.setItem("returnPage", loginLink.getAttribute("value"));
  });
}

rememberReturnPage();

/*헤더 메뉴 */
function updateHeader() {
  const myPageLink = document.getElementById("nav-mypage");
  const loginLink = document.getElementById("nav-login");

  if (!myPageLink || !loginLink) {
    return;
  }

  if (getLoginUser()) {
    myPageLink.style.display = "flex";
    loginLink.style.display = "none";
  } else {
    myPageLink.style.display = "none";
    loginLink.style.display = "flex";
  }
}

updateHeader();

/* 다크 모드 버튼 */

function setupThemeButton() {
  const themeButton = document.getElementById("theme-toggle");
  if (!themeButton) {
    return;
  }

  function showIcon() {
    if (localStorage.getItem("sm-town-theme") === "dark") {
      themeButton.innerText = "☼";
      themeButton.setAttribute("title", "라이트 모드");
    } else {
      themeButton.innerText = "☾";
      themeButton.setAttribute("title", "다크 모드");
    }
  }

  themeButton.addEventListener("click", () => {
    const isDark = localStorage.getItem("sm-town-theme") === "dark";
    setTheme(!isDark);
    showIcon();
  });

  showIcon();
}

setupThemeButton();
// ---------------------
