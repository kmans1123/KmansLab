// 출시 후 아래 따옴표 안에 수빈아의 App Store 주소를 붙여 넣으세요.
const subinAStoreURL = "";

document.querySelectorAll("[data-subina-store]").forEach((link) => {
  if (subinAStoreURL.trim()) {
    link.href = subinAStoreURL.trim();
    return;
  }

  link.addEventListener("click", (event) => {
    event.preventDefault();
    window.alert("수빈아는 App Store 출시 예정입니다.");
  });
});
