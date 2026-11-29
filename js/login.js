// ------- 해인 작업 부분 -------
// 로그인: 저장된 회원 목록과 비교해서 맞으면 로그인 상태를 저장합니다. (13주 로그인 예제)

const loginForm = document.getElementById("login-form");
const loginError = document.getElementById("login-error");
const loginStatus = document.getElementById("login-status");

// 이미 로그인한 경우 폼 대신 로그인 상태와 로그아웃 버튼을 보여 줍니다.
const loginUser = getLoginUser();
if (loginUser) {
  loginForm.style.display = "none";
  document.getElementById("login-status-title").innerText =
    `${loginUser.nickname}님으로 로그인 중이에요`;
  loginStatus.style.display = "flex";
}

// 로그아웃 링크: 로그인 정보를 지운 뒤 링크대로 메인으로 이동합니다.
document.getElementById("logout-btn").addEventListener("click", () => {
  logout();
  alert("로그아웃되었어요.");
});

// 정보가 맞으면 폼이 그대로 제출되어 action에 적힌 마이페이지로 이동합니다.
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
});
// ---------------------
