// ------- 해인 작업 부분 -------
// 공지사항, 자주 묻는 질문: notice.json을 불러와 목록을 만듭니다.

const noticeList = document.getElementById("notice-list");
const faqList = document.getElementById("faq-list");
const faqSearch = document.getElementById("faq-search");
const tabNotice = document.getElementById("tab-notice");
const tabFaq = document.getElementById("tab-faq");
const noticeSection = document.getElementById("notice-section");
const faqSection = document.getElementById("faq-section");

let faqs = [];

fetch("data/notice.json")
  .then((response) => response.json())
  .then((data) => {
    showNotices(data.notices);
    faqs = data.faqs;
    showFaqs();
  })
  .catch((error) => {
    console.error("공지사항을 불러오지 못했어요.", error);
    noticeList.innerHTML = "<li>공지사항을 불러오지 못했어요.</li>";
  });

// 글자 안에 검색어가 들어 있는지 확인합니다.
// replace로 검색어를 지웠을 때 글자가 달라지면 검색어가 들어 있는 것입니다.
function hasKeyword(text, keyword) {
  if (keyword === "") {
    return true;
  }
  return text.replace(keyword, "") !== text;
}

// 1. 공지사항: 제목을 누르면 내용이 펼쳐지고 다시 누르면 접힙니다.
function showNotices(notices) {
  let html = "";
  for (let i = 0; i < notices.length; i++) {
    const notice = notices[i];
    html += `
      <li class="notice-item">
        <button type="button" class="notice-item__head" value="notice-${i}">
          <span class="notice-item__title">${notice.title}</span>
          <span class="notice-item__date">${notice.date.replace("-", ".").replace("-", ".")}</span>
        </button>
        <p class="notice-item__body" id="notice-${i}">${notice.content}</p>
      </li>`;
  }
  noticeList.innerHTML = html;
  addToggleEvents("#notice-list .notice-item__head");
}

// 2. 자주 묻는 질문: 검색어가 들어간 질문과 답만 보여 줍니다.
function showFaqs() {
  const keyword = faqSearch.value;
  let html = "";

  for (let i = 0; i < faqs.length; i++) {
    const faq = faqs[i];
    if (hasKeyword(faq.question, keyword) || hasKeyword(faq.answer, keyword)) {
      html += `
        <li class="notice-item">
          <button type="button" class="notice-item__head" value="faq-${i}">
            <span class="notice-item__title">Q. ${faq.question}</span>
            <span class="notice-item__date">+</span>
          </button>
          <p class="notice-item__body" id="faq-${i}">A. ${faq.answer}</p>
        </li>`;
    }
  }

  if (html === "") {
    faqList.innerHTML = "<li>검색 결과가 없어요.</li>";
    return;
  }
  faqList.innerHTML = html;
  addToggleEvents("#faq-list .notice-item__head");
}

// 제목 버튼마다 펼치기, 접기 이벤트를 붙입니다.
// 버튼의 value에 적힌 id로 내용(p)을 찾습니다.
function addToggleEvents(selector) {
  const heads = document.querySelectorAll(selector);
  for (const head of heads) {
    head.addEventListener("click", () => {
      const body = document.getElementById(head.getAttribute("value"));
      if (body.style.display === "block") {
        body.style.display = "none";
      } else {
        body.style.display = "block";
      }
    });
  }
}

faqSearch.addEventListener("keyup", showFaqs);

// 3. 탭: 공지사항과 자주 묻는 질문 중 하나만 보여 줍니다.
function showTab(name) {
  if (name === "notice") {
    noticeSection.style.display = "block";
    faqSection.style.display = "none";
    tabNotice.setAttribute("class", "chip chip--active");
    tabFaq.setAttribute("class", "chip");
  } else {
    noticeSection.style.display = "none";
    faqSection.style.display = "block";
    tabFaq.setAttribute("class", "chip chip--active");
    tabNotice.setAttribute("class", "chip");
  }
}

tabNotice.addEventListener("click", () => showTab("notice"));
tabFaq.addEventListener("click", () => showTab("faq"));
showTab("notice");
// ---------------------
