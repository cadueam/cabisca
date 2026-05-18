const IMGS = {
  IMG1_SRC: 'IMG1_B64',
  IMG2_SRC: 'IMG2_B64',
  IMG3_SRC: 'IMG3_B64',
  IMG4_SRC: 'IMG4_B64',
};

// Lightbox
document.querySelectorAll('.bi').forEach(item => {
  item.addEventListener('click', () => {
    const src = item.dataset.src;
    if (src) {
      document.getElementById('lightboxImg').src = src;
      document.getElementById('lightbox').classList.add('active');
    }
  });
});

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
}

document.getElementById('lightbox').addEventListener('click', function(e) {
  if (e.target === this) closeLightbox();
});

// Load more
const bClasses = ['b5','b6','b7','b8','b9','b10','b11','b12','b1','b2'];
const bLabels = ['Fotografia','Branding','Editorial','Social','Identidade','Produto','Campanha','Retrato','Design','Composição'];
let batch = 0;

document.getElementById('loadMore').addEventListener('click', () => {
  const grid = document.getElementById('bentoGrid');
  for (let i = 0; i < 6; i++) {
    const idx = (batch * 6 + i) % bClasses.length;
    const div = document.createElement('div');
    div.className = 'bi ' + bClasses[idx];
    div.dataset.src = '';
    div.innerHTML = '<div class="ph"><div class="ph-icon">◻</div><div class="ph-txt">' + bLabels[idx] + '</div></div><div class="bi-overlay"></div>';
    grid.appendChild(div);
    div.addEventListener('click', () => {
      if (div.dataset.src) {
        document.getElementById('lightboxImg').src = div.dataset.src;
        document.getElementById('lightbox').classList.add('active');
      }
    });
  }
  batch++;
});

// Form
function handleSubmit(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.form-submit');
  btn.textContent = 'Enviado! ✓';
  btn.style.background = '#9e1b3c';
  setTimeout(() => { btn.textContent = 'Mandar mensagem →'; btn.style.background = ''; }, 3000);
}
