const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

const projectCards = document.querySelectorAll('.clickable-project');
const artifactViewer = document.getElementById('artifact-viewer');
const artifactTitle = document.getElementById('artifact-title');
const artifactFrameWrap = document.getElementById('artifact-frame-wrap');
const artifactFrame = document.getElementById('artifact-frame');
const artifactGallery = document.getElementById('artifact-gallery');
const artifactOpenTab = document.getElementById('artifact-open-tab');
const artifactClose = document.getElementById('artifact-close');

function openProjectPreview(card) {
  projectCards.forEach((c) => c.classList.remove('active-project'));
  card.classList.add('active-project');

  const type = card.dataset.type;
  const title = card.dataset.title || 'Project Preview';
  artifactTitle.textContent = title;
  card.insertAdjacentElement('afterend', artifactViewer);
  artifactViewer.hidden = false;

  if (type === 'pdf') {
    const src = card.dataset.src;
    artifactGallery.hidden = true;
    artifactGallery.innerHTML = '';
    artifactFrameWrap.hidden = false;
    artifactFrame.src = src;
    artifactOpenTab.hidden = false;
    artifactOpenTab.href = src;
  } else if (type === 'images') {
    const folder = card.dataset.folder;
    const count = parseInt(card.dataset.count || '1', 10);
    artifactFrameWrap.hidden = true;
    artifactFrame.src = '';
    artifactOpenTab.hidden = true;
    artifactGallery.hidden = false;
    artifactGallery.innerHTML = '';
    for (let i = 1; i <= count; i++) {
      const img = document.createElement('img');
      img.src = `${folder}/${i}.png`;
      img.alt = `${title} slide ${i}`;
      img.loading = 'lazy';
      artifactGallery.appendChild(img);
    }
  }

  artifactViewer.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

if (projectCards.length && artifactViewer) {
  projectCards.forEach((card) => {
    card.addEventListener('click', () => openProjectPreview(card));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProjectPreview(card);
      }
    });
  });

  if (artifactClose) {
    artifactClose.addEventListener('click', () => {
      artifactViewer.hidden = true;
      artifactFrame.src = '';
      artifactGallery.innerHTML = '';
      projectCards.forEach((c) => c.classList.remove('active-project'));
    });
  }
}
