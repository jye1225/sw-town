// ------- 예은 작업 부분 -------
// 나머지를 나눠 줘야 정산 합계에서 1원이 빠지지 않습니다.
function calculateSettlement(total, count, mode, manual) {
  if (!Number.isInteger(total) || total < 1 || total > 1000000000)
    return { error: "총금액을 1원 이상, 10억원 이하의 정수로 입력해 주세요." };
  if (!Number.isInteger(count) || count < 1 || count > 30)
    return { error: "인원을 1~30명의 정수로 입력해 주세요." };
  const amounts = [];
  switch (mode) {
    case "equal":
      const amount = Math.floor(total / count);
      const remainder = total % count;
      for (let i = 0; i < count; i++)
        amounts.push(amount + (i < remainder ? 1 : 0));
      break;
    case "manual":
      let sum = 0;
      if (manual.length !== count)
        return { error: "참가자별 금액을 모두 입력해 주세요." };
      for (let j = 0; j < manual.length; j++) {
        const share = Number(manual[j]);
        if (manual[j] === "" || !Number.isInteger(share) || share < 0)
          return {
            error: "직접 입력 금액은 0원 이상의 정수로 모두 입력해 주세요.",
          };
        amounts.push(share);
        sum += share;
      }
      if (sum !== total)
        return {
          error:
            "참가자별 합계 " + sum.toLocaleString() + "원이 총금액과 달라요.",
        };
      break;
    default:
      return { error: "정산 방식을 선택해 주세요." };
  }
  return { amounts: amounts };
}

const settleForm = document.getElementById("settle-form");
const countInput = document.getElementById("settle-count");
const modeInput = document.getElementById("settle-mode");
const participantNames = [];
const manualArea = document.getElementById("manual-amounts");
function showManualFields() {
  manualArea.textContent = "";
  document.getElementById("settle-result").hidden = true;
  if (modeInput.value !== "manual") return;
  const count = Number(countInput.value);
  if (!Number.isInteger(count) || count < 1 || count > 30) return;
  for (let i = 0; i < count; i++) {
    const label = createElement(
      "label",
      "field",
      (participantNames[i] || "참가자 " + (i + 1)) + " 금액(원)",
    );
    const input = createElement("input", "");
    input.type = "number";
    input.min = "0";
    input.step = "1";
    input.required = true;
    label.appendChild(input);
    manualArea.appendChild(label);
  }
}
modeInput.addEventListener("change", showManualFields);
countInput.addEventListener("input", showManualFields);
document.getElementById("settle-total").addEventListener("input", function () {
  document.getElementById("settle-result").hidden = true;
});
settleForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const inputs = manualArea.querySelectorAll("input");
  const manual = [];
  for (let i = 0; i < inputs.length; i++) manual.push(inputs[i].value);
  const total = Number(document.getElementById("settle-total").value);
  const result = calculateSettlement(
    total,
    Number(countInput.value),
    modeInput.value,
    manual,
  );
  if (result.error) {
    document.getElementById("settle-result").hidden = true;
    showMessage(result.error);
    return;
  }
  document.getElementById("page-message").hidden = true;
  const list = document.getElementById("settle-list");
  list.textContent = "";
  for (let j = 0; j < result.amounts.length; j++) {
    const row = createElement("li", "settle-row");
    row.appendChild(
      createElement("span", "", participantNames[j] || "참가자 " + (j + 1)),
    );
    row.appendChild(
      createElement("strong", "", result.amounts[j].toLocaleString() + "원"),
    );
    list.appendChild(row);
  }
  document.getElementById("settle-summary").textContent =
    "총 " + total.toLocaleString() + "원, " + result.amounts.length + "명";
  document.getElementById("settle-result").hidden = false;
});

const settleGroupId = new URLSearchParams(location.search).get("group");
if (settleGroupId)
  loadGroups(function () {
    const group = allGroups.find((group) => group.id === settleGroupId);
    if (!group) {
      showMessage("모임을 찾지 못했어요. 인원을 직접 입력해 계산할 수 있어요.");
      return;
    }
    const members = getGroupMembers(group);
    for (let i = 0; i < members.length; i++)
      participantNames.push(members[i].nickname);
    countInput.value = Math.max(1, members.length);
    const link = document.getElementById("settle-back");
    link.href = "group-detail.html#" + encodeURIComponent(group.id);
    document.getElementById("settle-group-name").textContent = group.name;
  });
// ---------------------
