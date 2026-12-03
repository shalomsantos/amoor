const CONFIG = {
  relationshipStartDate: '2026-06-17',
  musicPath: 'assets/sua-musica.mp3'
};

const music = document.querySelector('#backgroundMusic');
const musicToggle = document.querySelector('#musicToggle');
const musicLabel = document.querySelector('#musicLabel');
const daysTogether = document.querySelector('#daysTogether');
const openLetter = document.querySelector('#openLetter');
const letterContent = document.querySelector('#letterContent');
const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightboxImage');
const lightboxCaption = document.querySelector('#lightboxCaption');

function updateRelationshipCounter() {
  const startDate = new Date(`${CONFIG.relationshipStartDate}T00:00:00`);
  const today = new Date();
  const difference = Math.max(0, today.setHours(0, 0, 0, 0) - startDate.getTime());
  daysTogether.textContent = String(Math.floor(difference / 86400000)).padStart(3, '0');
}

async function toggleMusic() {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.classList.add('is-playing');
      musicToggle.setAttribute('aria-pressed', 'true');
      musicLabel.textContent = 'Pausar música';
    } catch {
      musicLabel.textContent = 'Adicione sua música';
    }
    return;
  }

  music.pause();
  musicToggle.classList.remove('is-playing');
  musicToggle.setAttribute('aria-pressed', 'false');
  musicLabel.textContent = 'Ligar música';
}

function toggleLetter() {
  const isExpanded = openLetter.getAttribute('aria-expanded') === 'true';
  openLetter.setAttribute('aria-expanded', String(!isExpanded));
  letterContent.hidden = isExpanded;
  openLetter.querySelector('.envelope-label').textContent = isExpanded ? 'abrir cartinha' : 'fechar cartinha';
  if (!isExpanded) {
    window.setTimeout(() => letterContent.scrollIntoView({ behavior: 'smooth', block: 'center' }), 100);
  }
}

function openPhoto(photo) {
  const image = photo.querySelector('img');
  lightboxImage.src = photo.dataset.full || image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = photo.dataset.caption || photo.querySelector('.polaroid-caption').textContent;
  lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closePhoto() {
  lightbox.hidden = true;
  lightboxImage.src = '';
  document.body.style.overflow = '';
}

musicToggle.addEventListener('click', toggleMusic);
openLetter.addEventListener('click', toggleLetter);
document.querySelectorAll('.polaroid').forEach(photo => photo.addEventListener('click', () => openPhoto(photo)));
document.querySelector('#closeLightbox').addEventListener('click', closePhoto);
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) closePhoto();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !lightbox.hidden) closePhoto();
});

updateRelationshipCounter();
