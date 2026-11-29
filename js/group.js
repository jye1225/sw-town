// ------- 예은 작업 부분 -------
let selectedCategory = "전체";
const groupSearch = document.getElementById("group-search");
const groupSort = document.getElementById("group-sort");
const groupGrid = document.getElementById("group-grid");
const categoryButtons = document.querySelectorAll("#group-filters button");

function showGroupList() {
  const keyword = groupSearch.value.trim().toLowerCase();
  const groups = allGroups.filter(function (group) {
    const categoryMatches =
      selectedCategory === "전체" || group.category === selectedCategory;
    const text = (
      group.name +
      " " +
      group.place +
      " " +
      group.introduction
    ).toLowerCase();
    return categoryMatches && text.indexOf(keyword) !== -1;
  });
  groups.sort(function (a, b) {
    if (groupSort.value === "popular")
      return getGroupMembers(b).length - getGroupMembers(a).length;
    if (groupSort.value === "deadline") {
      if (isGroupClosed(a) !== isGroupClosed(b))
        return isGroupClosed(a) ? 1 : -1;
      return new Date(a.deadline) - new Date(b.deadline);
    }
    return (
      new Date(b.createdAt || "2026-11-01") -
      new Date(a.createdAt || "2026-11-01")
    );
  });
  document.getElementById("group-count").textContent =
    groups.length + "개의 모임";
  renderGroupCards(
    groupGrid,
    groups,
    "조건에 맞는 모임이 없어요. 검색어나 카테고리를 바꿔 보세요.",
  );
}

for (let i = 0; i < categoryButtons.length; i++) {
  categoryButtons[i].addEventListener("click", function (event) {
    selectedCategory = event.currentTarget.value;
    for (let j = 0; j < categoryButtons.length; j++)
      categoryButtons[j].className = "chip";
    event.currentTarget.className = "chip chip--active";
    showGroupList();
  });
}
groupSearch.addEventListener("input", showGroupList);
groupSort.addEventListener("change", showGroupList);
loadGroups(showGroupList);
// ---------------------
