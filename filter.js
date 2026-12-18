const buttons = document.querySelectorAll('.filter');
const cards = document.querySelectorAll('.shop-card');
const result = document.getElementById('result-count');

function showArea(area) {
  for (const button of buttons) {
    const selected = button.dataset.filter === area;
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-pressed', String(selected));
  }

  let count = 0;
  for (const card of cards) {
    card.hidden = area !== 'all' && card.dataset.area !== area;
    if (!card.hidden) count++;
  }
  result.textContent = count + '店舗';
}

for (const button of buttons) {
  button.addEventListener('click', () => showArea(button.dataset.filter));
}
