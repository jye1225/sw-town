// ------- 해인 작업 부분 -------
// 회원 정보와 로그인 상태를 localStorage에 저장하고 불러옵니다. (13주 로그인, 회원가입 예제)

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

// 로그인하면 헤더의 프로필 버튼이 마이페이지로 연결됩니다.
function updateHeader() {
  const profileBtn = document.getElementById("profile-btn");
  const user = getLoginUser();

  if (!profileBtn || !user) {
    return;
  }

  profileBtn.setAttribute("href", "mypage.html");
  profileBtn.setAttribute("title", user.nickname + "님의 마이페이지");
}

updateHeader();
// ---------------------
