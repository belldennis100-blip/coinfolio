const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

$$(".nav-item[data-view]").forEach((item) => {
  item.addEventListener("click", () => {
    $$(".nav-item[data-view]").forEach((nav) => nav.classList.remove("active"));
    item.classList.add("active");
  });
});

$$(".range-picker button").forEach((button) => {
  button.addEventListener("click", () => {
    $$(".range-picker button").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
  });
});

$("#themeBtn").addEventListener("click", () => document.body.classList.toggle("dark"));

$("#balanceEye").addEventListener("click", () => {
  const value = $("#balanceValue");
  const hidden = value.dataset.hidden === "true";
  value.textContent = hidden ? "$500,000.00" : "$••,•••.••";
  value.dataset.hidden = hidden ? "false" : "true";
});

const modal = $("#modal");
$("#addAssetBtn").addEventListener("click", () => {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  $("#assetAmount").focus();
});
$("#modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}
$("#modalSubmit").addEventListener("click", () => {
  const amount = $("#assetAmount").value;
  if (amount) {
    closeModal();
    $("#assetAmount").value = "";
  }
});

$("#searchInput").addEventListener("input", (event) => {
  const query = event.target.value.trim().toLowerCase();
  $$(".asset-row").forEach((row) => {
    row.style.display = !query || row.dataset.name.toLowerCase().includes(query) ? "grid" : "none";
  });
});

document.addEventListener("keydown", (event) => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
    event.preventDefault();
    $("#searchInput").focus();
  }
  if (event.key === "Escape") closeModal();
});
