const checklist = document.querySelector("#checklist");
const items = [...checklist.querySelectorAll('input[type="checkbox"]')];
const progressLabel = document.querySelector("#progress-label");
const progressFill = document.querySelector("#progress-fill");

function updateProgress() {
  const completed = items.filter((item) => item.checked).length;
  progressLabel.textContent = `${completed} / ${items.length}`;
  progressFill.style.width = `${(completed / items.length) * 100}%`;
}

items.forEach((item) => item.addEventListener("change", updateProgress));
document.querySelector("#reset-button").addEventListener("click", () => {
  items.forEach((item) => { item.checked = false; });
  updateProgress();
});

updateProgress();