const tradeKey = "sm-town-trades";
const list = document.getElementById("trade-list");
const form = document.getElementById("trade-form");
const message = document.getElementById("trade-message");
const formMessage = document.getElementById("trade-form-message");
let exampleTrades = [];

function loadTrades() {
  const saved = JSON.parse(localStorage.getItem(tradeKey));

  if (saved !== null) {
    return saved;
  }

  return exampleTrades.slice();
}

function claimTrade(event) {
  const button = event.currentTarget;
  const trades = loadTrades();
  const post = trades[button.value];

  if (post.claimed) {
    message.innerText = "이미 나눔 신청이 완료된 물건이에요.";
  } else {
    post.claimed = true;
    localStorage.setItem(tradeKey, JSON.stringify(trades));
    message.innerText = post.name + " 나눔 신청을 완료했어요. 안내된 시간과 장소를 확인해 주세요.";
  }

  button.innerText = "신청 완료";
  button.disabled = true;
}

function showTrades() {
  const trades = loadTrades();
  list.innerHTML = "";

  for (let i = trades.length - 1; i >= 0; i--) {
    const post = trades[i];
    const card = document.createElement("article");
    card.className = "panel trade-card";

    if (post.photo !== "") {
      const photo = document.createElement("img");
      photo.className = "trade-photo";
      photo.src = post.photo;
      photo.alt = post.name + " 사진";
      card.appendChild(photo);
    } else {
      const photo = document.createElement("div");
      photo.className = "trade-photo trade-photo-placeholder";
      photo.innerText = "예시 글";
      card.appendChild(photo);
    }

    const body = document.createElement("div");
    body.className = "trade-body";

    const title = document.createElement("h2");
    title.innerText = post.name;

    const description = document.createElement("p");
    description.innerText = post.description;

    const place = document.createElement("p");
    place.innerText = "가져갈 장소 " + post.place;

    const dropoff = document.createElement("p");

    if (post.dropoffTime) {
      dropoff.innerText = "두고 갈 시간 " + post.dropoffTime.replace("T", " ");
    } else {
      dropoff.innerText = "두고 갈 시간 미정";
    }

    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn--sm";
    button.value = i;
    button.innerText = "나눔 신청";

    if (post.claimed) {
      button.innerText = "신청 완료";
      button.disabled = true;
    }

    button.addEventListener("click", claimTrade);

    body.appendChild(title);
    body.appendChild(description);
    body.appendChild(place);
    body.appendChild(dropoff);
    body.appendChild(button);
    card.appendChild(body);
    list.appendChild(card);
  }
}

function writeTrade(event) {
  event.preventDefault();

  const name = document.getElementById("item-name").value.trim();
  const file = document.getElementById("item-photo").files[0];
  const description = document.getElementById("item-description").value.trim();
  const place = document.getElementById("item-place").value.trim();
  const dropoffTime = document.getElementById("item-dropoff-time").value;
  const submit = document.getElementById("trade-submit");

  if (name === "" || description === "" || place === "" || dropoffTime === "") {
    formMessage.innerText = "물건 이름, 설명, 장소, 날짜와 시간을 모두 입력해 주세요.";
    return;
  }

  const photoTypes = ["image/jpeg", "image/png", "image/webp"];

  if (!file || photoTypes.indexOf(file.type) === -1) {
    formMessage.innerText = "JPG, PNG, WebP 중 한 가지 사진을 선택해 주세요.";
    return;
  }

  if (file.size > 1000000) {
    formMessage.innerText = "사진은 1MB 이하로 골라 주세요.";
    return;
  }

  const reader = new FileReader();
  formMessage.innerText = "";
  submit.disabled = true;

  reader.addEventListener("load", function () {
    const trades = loadTrades();

    trades.push({
      name: name,
      photo: reader.result,
      description: description,
      place: place,
      dropoffTime: dropoffTime,
      claimed: false
    });

    try {
      localStorage.setItem(tradeKey, JSON.stringify(trades));
    } catch (error) {
      formMessage.innerText = "저장할 공간이 부족해요. 더 작은 사진을 골라 주세요.";
      submit.disabled = false;
      return;
    }

    form.reset();
    submit.disabled = false;
    showTrades();
    formMessage.innerText = "나눔 글을 올렸어요.";
  });

  reader.addEventListener("error", function () {
    formMessage.innerText = "사진을 읽을 수 없어요. 사진을 다시 선택해 주세요.";
    submit.disabled = false;
  });

  reader.readAsDataURL(file);
}

// ------- 해인 작업 부분: 버튼 눌러야 열리도록 -------
const writeButton = document.getElementById("trade-write-btn");
if (writeButton !== null && form !== null) {
  writeButton.addEventListener("click", function (event) {
    if (form.style.display === "grid") {
      event.preventDefault();
      form.style.display = "none";
      writeButton.innerText = "나눔 글 쓰기";
    } else {
      form.style.display = "grid";
      writeButton.innerText = "글쓰기 닫기";
    }
  });
}
// ---------------------

function startTrade() {
  if (list !== null) {
    showTrades();
    window.addEventListener("pageshow", showTrades);
  }

  if (form !== null) {
    document.getElementById("trade-submit").disabled = false;
    form.addEventListener("submit", writeTrade);
  }
}

fetch("./trade-data.json")
  .then(function (response) {
    if (!response.ok) {
      throw new Error("나눔 정보 불러오기 실패");
    }

    return response.json();
  })
  .then(function (data) {
    exampleTrades = data.trades;
  })
  .catch(function () {
    if (list !== null) {
      message.innerText = "예시 나눔 글을 불러오지 못했어요.";
    }
  })
  .then(startTrade);
