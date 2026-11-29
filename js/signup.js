// ------- 해인 작업 부분 -------
// 회원가입: 입력을 확인하고 회원 목록(users)을 localStorage에 저장합니다. (13주 회원가입 예제)

const signupForm = document.getElementById("signup-form");
const signupError = document.getElementById("signup-error");
const signupComplete = document.getElementById("signup-complete");

function showError(message) {
  signupError.innerText = message;
  signupError.style.display = "block";
}

// 빈칸과 이메일 형식은 HTML의 required, type="email"이 먼저 확인합니다.
signupForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const passwordConfirm = document.getElementById("password-confirm").value;
  const nickname = document.getElementById("nickname").value;

  if (password.length < 8) {
    showError("비밀번호는 8자 이상 입력해 주세요.");
    return;
  }

  if (password !== passwordConfirm) {
    showError("비밀번호와 비밀번호 확인이 서로 달라요.");
    return;
  }

  if (nickname.length > 10) {
    showError("닉네임은 10자 이하로 입력해 주세요.");
    return;
  }

  const users = getUsers();
  for (const user of users) {
    if (user.email === email) {
      showError("이미 가입된 이메일이에요. 로그인해 주세요.");
      return;
    }
  }

  const newUser = { email: email, password: password, nickname: nickname };
  users.push(newUser);
  saveUsers(users);
  login(newUser);

  // 폼을 숨기고 가입 완료 화면을 보여 줍니다.
  signupForm.style.display = "none";
  document.getElementById("signup-complete-title").innerText =
    `${nickname}님, 가입을 환영해요!`;
  signupComplete.style.display = "flex";
});
// ---------------------
