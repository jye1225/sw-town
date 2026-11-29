// ------- 해인 작업 부분 -------
/* 로그인 */

const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");
const loginStatus = document.getElementById("login-status");


const loginUser = getLoginUser();
if (loginUser) {
  loginForm.style.display = "none";
  document.getElementById("login-status-title").innerText =
    `${loginUser.nickname}님으로 로그인 중이에요`;
  loginStatus.style.display = "flex";
}

/* 로그아웃 */
document.getElementById("logout-btn").addEventListener("click", () => {
  logout();
  alert("로그아웃되었어요.");
});

/* 원래 페이지로 돌아가기 */
const returnPage = localStorage.getItem("returnPage");
if (returnPage && returnPage !== "login.html" && returnPage !== "signup.html") {
  loginForm.setAttribute("action", returnPage);
} else {
  loginForm.setAttribute("action", "index.html");
}

loginForm.addEventListener("submit", (event) => {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const users = getUsers();
  let foundUser = null;
  for (const user of users) {
    if (user.email === email && user.password === password) {
      foundUser = user;
    }
  }

  if (!foundUser) {
    event.preventDefault();
    loginError.innerText = "이메일 또는 비밀번호가 맞지 않아요.";
    loginError.style.display = "block";
    return;
  }

  login(foundUser);
  localStorage.removeItem("returnPage");
});
// ---------------------
