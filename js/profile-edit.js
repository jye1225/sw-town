// ------- 예은 작업 부분 -------
const profileForm = document.getElementById("profile-edit-form");
const profile = getProfile();
let profilePhoto = profile.photo;
const profilePreview = document.getElementById("profile-preview");
const profileSubmit = document.getElementById("profile-submit");
const interestInputs = document.querySelectorAll(".interest-option input");

document.getElementById("nickname").value = profile.nickname;
document.getElementById("age").value = profile.age;
document.getElementById("department").value = profile.department;
document.getElementById("mbti").value = profile.mbti;
document.getElementById("favorite-song").value = profile.song;
document.getElementById("introduction").value = profile.introduction;
profilePreview.src = profilePhoto;
profileSubmit.disabled = !getCurrentUser();

function markInterests() {
  for (let i = 0; i < interestInputs.length; i++) {
    const label = interestInputs[i].parentElement;
    label.classList.toggle("is-selected", interestInputs[i].checked);
  }
}
for (let i = 0; i < interestInputs.length; i++) {
  interestInputs[i].checked =
    profile.interests.indexOf(interestInputs[i].value) !== -1;
  interestInputs[i].addEventListener("change", markInterests);
}
markInterests();

document
  .getElementById("profile-image")
  .addEventListener("change", function (event) {
    const file = event.target.files[0];
    if (!file) return;
    if (
      ["image/jpeg", "image/png", "image/webp"].indexOf(file.type) === -1 ||
      file.size > 600000
    ) {
      showMessage("프로필 사진은 600KB 이하의 JPG, PNG, WebP로 선택해 주세요.");
      event.target.value = "";
      return;
    }
    profileSubmit.disabled = true;
    const reader = new FileReader();
    reader.addEventListener("load", function () {
      profilePhoto = reader.result;
      profilePreview.src = profilePhoto;
      profileSubmit.disabled = !getCurrentUser();
    });
    reader.addEventListener("error", function () {
      showMessage("사진을 읽지 못했어요. 다시 선택해 주세요.");
      profileSubmit.disabled = !getCurrentUser();
    });
    reader.readAsDataURL(file);
  });

document.getElementById("photo-reset").addEventListener("click", function () {
  profilePhoto = "images/profile/snow-avatar.svg";
  profilePreview.src = profilePhoto;
  document.getElementById("profile-image").value = "";
});

profileForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const user = requireLogin();
  if (!user) return;
  const nickname = document.getElementById("nickname").value.trim();
  const age = Number(document.getElementById("age").value);
  const department = document.getElementById("department").value.trim();
  if (
    !nickname ||
    nickname.length > 10 ||
    !department ||
    !Number.isInteger(age) ||
    age < 18 ||
    age > 100
  ) {
    showMessage(
      "닉네임과 학과를 입력하고 나이를 18~100세의 정수로 확인해 주세요.",
    );
    return;
  }
  const interests = [];
  for (let i = 0; i < interestInputs.length; i++)
    if (interestInputs[i].checked) interests.push(interestInputs[i].value);
  const changed = {
    nickname: nickname,
    age: age,
    department: department,
    mbti: document.getElementById("mbti").value,
    interests: interests,
    song: document.getElementById("favorite-song").value.trim(),
    introduction: document.getElementById("introduction").value.trim(),
    photo: profilePhoto,
  };
  if (!saveStorage(userStorageKey("profile"), changed)) return;
  // 다시 로그인해도 바뀐 닉네임을 사용하도록 회원 정보도 갱신합니다.
  user.nickname = nickname;
  if (!saveStorage("loginUser", user)) return;
  const users = readStorage("users", []);
  for (let j = 0; j < users.length; j++)
    if (users[j].email === user.email) users[j].nickname = nickname;
  if (!saveStorage("users", users)) return;
  const joins = readStorage("sm-town-group-joins", {});
  for (const id in joins) {
    for (let k = 0; k < joins[id].length; k++)
      if (joins[id][k].email === user.email) joins[id][k].nickname = nickname;
  }
  if (!saveStorage("sm-town-group-joins", joins)) return;
  const created = getCreatedGroups();
  for (let n = 0; n < created.length; n++)
    if (created[n].ownerEmail === user.email) created[n].ownerName = nickname;
  if (!saveStorage("sm-town-created-groups", created)) return;
  location.href = "mypage.html?saved=1";
});
// ---------------------
