// ------- 예은 작업 부분 -------
function setTheme(dark) {
  try {
    localStorage.setItem("sm-town-theme", dark ? "dark" : "light");
    document.documentElement.classList.toggle("dark-mode", dark);
  } catch (error) {
    alert("화면 설정을 저장하지 못했어요. 브라우저 저장 설정을 확인해 주세요.");
  }
}
try {
  document.documentElement.classList.toggle(
    "dark-mode",
    localStorage.getItem("sm-town-theme") === "dark",
  );
} catch (error) {
  document.documentElement.classList.remove("dark-mode");
}
// ---------------------
