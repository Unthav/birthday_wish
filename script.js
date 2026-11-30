const modal = document.getElementById('wishModal');
const modalTitle = document.getElementById('modalTitle');
const modalMessage = document.getElementById('modalMessage');
const modalIcon = document.getElementById('modalIcon');
const toast = document.getElementById('toast');

function openWish(title, message, icon = '💌') {
  modalTitle.textContent = title;
  modalMessage.textContent = message;
  modalIcon.textContent = icon;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  burstConfetti(45);
}
function closeWish() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.wish-card').forEach(card => {
  card.addEventListener('click', () => {
    openWish(card.dataset.title, card.dataset.message, card.querySelector('.card-emoji').textContent);
  });
});

document.getElementById('closeModal').addEventListener('click', closeWish);
document.getElementById('modalOkay').addEventListener('click', closeWish);
modal.addEventListener('click', event => { if (event.target === modal) closeWish(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeWish(); });

document.getElementById('startBtn').addEventListener('click', () => {
  document.getElementById('wishes').scrollIntoView({ behavior: 'smooth' });
  burstConfetti(65);
  showToast('Pick a wish made just for you! 💗');
});

document.getElementById('wishBtn').addEventListener('click', () => {
  const result = document.getElementById('wishResult');
  result.classList.add('show');
  burstConfetti(110);
  showToast('Your birthday wish has been sent to the universe! ✨');
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove('show'), 3200);
}

function burstConfetti(count) {
  const colors = ['#f4a9c1','#f8d77c','#c9b5ef','#a8d9c7','#f5c6a5','#fff'];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti';
    piece.style.left = Math.random() * 100 + 'vw';
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.borderRadius = Math.random() > .5 ? '50%' : '2px';
    piece.style.animationDuration = (2.2 + Math.random() * 2.5) + 's';
    piece.style.animationDelay = Math.random() * .6 + 's';
    document.body.appendChild(piece);
    piece.addEventListener('animationend', () => piece.remove());
  }
}
