'use strict';

const details = {
  salon: {
    title: 'Salon', category: 'Collection', image: 'salon', room: 'Salon',
    alt: 'Canapé beige et fauteuil brun autour d’une table basse',
    paragraphs: [
      'Un canapé en tissu texturé et une table basse en bois foncé donnent le ton. Un fauteuil, posé de biais, permet d’orienter les assises vers la conversation.',
      'Avant de choisir les meubles, repérez les passages vers les portes et les fenêtres. Un tapis assez large pour accueillir les pieds avant des assises aide à délimiter le salon.'
    ]
  },
  chambre: {
    title: 'Chambre', category: 'Collection', image: 'chambre', room: 'Chambre',
    alt: 'Chambre lumineuse, avec linge de lit en lin et table de chevet en bois',
    paragraphs: [
      'Du lin, un peu de bois foncé et des couleurs douces composent une chambre qui profite de la lumière du jour.',
      'Laissez un passage de chaque côté du lit si l’espace le permet. Deux lampes indépendantes facilitent la lecture sans éclairer toute la pièce.'
    ]
  },
  repas: {
    title: 'Salle à manger', category: 'Collection', image: 'repas', room: 'Salle à manger',
    alt: 'Table à manger en bois sombre, chaises rembourrées et suspension',
    paragraphs: [
      'Une table en noyer, des chaises en tissu et une suspension au-dessus du plateau dessinent un espace convivial.',
      'Choisissez la forme de la table selon la circulation dans la pièce et le nombre de convives au quotidien. Vérifiez que les chaises peuvent reculer facilement.'
    ]
  },
  rangement: {
    title: 'Sur mesure', category: 'Collection', image: 'rangement', room: 'Rangement sur mesure',
    alt: 'Bibliothèque intégrée en noyer avec niches ouvertes et placards fermés',
    paragraphs: [
      'Rangements intégrés, dressings, meubles TV et miroirs : découvrez des idées pour composer un aménagement adapté à votre espace.',
      'Relevez la largeur, la hauteur et la profondeur disponibles. Indiquez aussi sur le croquis les prises, plinthes et obstacles à conserver.'
    ]
  },
  textures: {
    title: 'Associer le bois, le lin et la pierre', category: 'Journal · Matières', image: 'matieres',
    alt: 'Vase en terre et branche sur un support de pierre',
    paragraphs: [
      'Commencez par la matière la plus présente dans la pièce. Si le sol est en pierre claire, essayez un lin aux nuances proches pour les rideaux et un meuble en bois plus foncé pour apporter de la profondeur.',
      'Placez les échantillons côte à côte près de la fenêtre et observez-les le matin et en fin de journée. Une finition mate laisse davantage de place aux variations naturelles du matériau.'
    ]
  },
  lumiere: {
    title: 'Créer un coin lecture agréable', category: 'Journal · Lumière', image: 'fauteuil',
    alt: 'Fauteuil ocre et lampe dans un coin lecture',
    paragraphs: [
      'Installez une assise près d’une source de lumière naturelle. À la tombée du jour, une lampe orientable permet d’éclairer la page sans diriger le faisceau vers les yeux.',
      'Une petite table placée à portée de main suffit pour poser un livre. Avant de fixer l’emplacement, vérifiez que le fauteuil et le câble laissent les passages libres.'
    ]
  }
};

const menuToggle = document.querySelector('.menu-toggle');
const menuLabel = menuToggle.querySelector('.menu-label');
const navigation = document.querySelector('#navigation');
const header = document.querySelector('.site-header');
function setMenu(open) {
  navigation.classList.toggle('is-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuLabel.textContent = open ? 'Fermer' : 'Menu';
}
menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') === 'false'));
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
header.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuToggle.focus();
  }
});
document.addEventListener('click', (event) => {
  if (!header.contains(event.target) && menuToggle.getAttribute('aria-expanded') === 'true') setMenu(false);
});
window.matchMedia('(max-width: 900px)').addEventListener('change', () => setMenu(false));

const filters = document.querySelectorAll('[data-filter]');
const collections = document.querySelectorAll('.collection');
const filterStatus = document.querySelector('#filter-status');
const collectionGrid = document.querySelector('#collection-grid');
const uploadedCards = [];
for (const [category, photos] of Object.entries(collectionGalleries)) {
  photos.forEach((photo, index) => {
    const article = document.createElement('article');
    article.className = 'collection uploaded-photo';
    article.dataset.category = category;
    article.hidden = true;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'collection-card';
    button.dataset.detail = category;
    button.dataset.photo = index;
    button.setAttribute('aria-label', `Agrandir : ${photo.alt}`);
    const frame = document.createElement('span');
    frame.className = 'collection-photo';
    const image = document.createElement('img');
    image.src = photo.src;
    image.alt = photo.alt;
    image.loading = 'lazy';
    frame.append(image);
    const caption = document.createElement('span');
    caption.className = 'collection-caption';
    const title = document.createElement('span');
    title.className = 'collection-desc';
    title.textContent = `${photo.reference} · ${photo.title}`;
    const plus = document.createElement('span');
    plus.className = 'circle-plus';
    plus.setAttribute('aria-hidden', 'true');
    caption.append(title, plus);
    button.append(frame, caption);
    article.append(button);
    collectionGrid.append(article);
    uploadedCards.push(article);
  });
}
for (const filter of filters) {
  filter.addEventListener('click', () => {
    for (const control of filters) control.setAttribute('aria-pressed', String(control === filter));
    let visibleCount = 0;
    for (const collection of collections) {
      const visible = filter.dataset.filter === 'all' || (!collectionGalleries[filter.dataset.filter] && collection.dataset.category === filter.dataset.filter);
      collection.hidden = !visible;
      visibleCount += Number(visible);
    }
    for (const card of uploadedCards) {
      card.hidden = card.dataset.category !== filter.dataset.filter;
      visibleCount += Number(!card.hidden);
    }
    filterStatus.textContent = visibleCount === 1 ? '1 collection affichée' : `${visibleCount} collections affichées`;
  });
}

const detailDialog = document.querySelector('#detail-dialog');
const detailTitle = document.querySelector('#detail-title');
const detailCategory = document.querySelector('#detail-category');
const detailBody = document.querySelector('#detail-body');
const detailImage = document.querySelector('#detail-image');
const detailProject = document.querySelector('#detail-project');
const room = document.querySelector('#room');
const projectDescription = document.querySelector('#project-description');
const galleryControls = document.querySelector('#gallery-controls');
const galleryThumbnails = document.querySelector('#gallery-thumbnails');
const galleryStatus = document.querySelector('#gallery-status');
let activeGallery = [];
let activePhoto = 0;
function showGalleryPhoto(index) {
  activePhoto = (index + activeGallery.length) % activeGallery.length;
  const photo = activeGallery[activePhoto];
  detailImage.src = photo.src;
  detailImage.alt = photo.alt;
  galleryStatus.textContent = `${activePhoto + 1} / ${activeGallery.length}`;
  detailTitle.textContent = photo.title;
  detailCategory.textContent = `Modèle ${photo.reference}`;
  const description = document.createElement('p');
  description.textContent = photo.description;
  const specifications = document.createElement('dl');
  specifications.className = 'model-specifications';
  for (const [label, value] of [['Palette visuelle', photo.palette], ['Éléments visibles', photo.elements], ['Dimensions et matériaux', 'À confirmer']]) {
    const term = document.createElement('dt');
    const definition = document.createElement('dd');
    term.textContent = label;
    definition.textContent = value;
    specifications.append(term, definition);
  }
  const note = document.createElement('p');
  note.className = 'model-note';
  note.textContent = 'Description visuelle d’après la photo. Dimensions et matériaux à confirmer.';
  detailBody.replaceChildren(description, specifications, note);
  detailProject.textContent = 'Demander un devis pour ce modèle';
  detailProject.dataset.model = `${photo.reference} — ${photo.title}`;
  for (const [i, button] of [...galleryThumbnails.children].entries()) {
    button.setAttribute('aria-pressed', String(i === activePhoto));
  }
}
function openGallery(key) {
  activeGallery = collectionGalleries[key] ?? [];
  galleryControls.hidden = galleryThumbnails.hidden = !activeGallery.length;
  detailDialog.classList.toggle('has-gallery', !!activeGallery.length);
  galleryThumbnails.replaceChildren(...activeGallery.map((photo, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', `Voir la photo ${index + 1} : ${photo.alt}`);
    const image = document.createElement('img');
    image.src = photo.src;
    image.alt = '';
    image.loading = 'lazy';
    button.append(image);
    button.addEventListener('click', () => showGalleryPhoto(index));
    return button;
  }));
  if (activeGallery.length) showGalleryPhoto(0);
}
document.querySelector('#gallery-previous').addEventListener('click', () => showGalleryPhoto(activePhoto - 1));
document.querySelector('#gallery-next').addEventListener('click', () => showGalleryPhoto(activePhoto + 1));
for (const trigger of document.querySelectorAll('[data-detail]')) {
  trigger.addEventListener('click', () => {
    const detail = details[trigger.dataset.detail];
    detailTitle.textContent = detail.title;
    detailCategory.textContent = detail.category;
    detailImage.src = `images/${detail.image}.webp`;
    detailImage.alt = detail.alt;
    detailImage.hidden = false;
    detailBody.replaceChildren(...detail.paragraphs.map((text) => {
      const paragraph = document.createElement('p');
      paragraph.textContent = text;
      return paragraph;
    }));
    detailProject.textContent = 'Préparer un projet';
    detailProject.dataset.model = '';
    detailProject.hidden = !detail.room;
    detailProject.dataset.room = detail.room ?? '';
    openGallery(trigger.dataset.detail);
    if (trigger.dataset.photo !== undefined) showGalleryPhoto(Number(trigger.dataset.photo));
    detailDialog.showModal();
  });
}
let previousModelPrefix = '';
detailProject.addEventListener('click', () => {
  room.value = detailProject.dataset.room;
  if (detailProject.dataset.model) {
    const prefix = `Modèle : ${detailProject.dataset.model}\n\n`;
    const existing = projectDescription.value.startsWith(previousModelPrefix) ? projectDescription.value.slice(previousModelPrefix.length) : projectDescription.value;
    projectDescription.value = prefix + existing;
    previousModelPrefix = prefix;
  }
  detailDialog.close();
  document.querySelector('#projet').scrollIntoView({ block: 'start' });
  projectDescription.focus({ preventScroll: true });
});

const projectForm = document.querySelector('#project-form');
const summaryDialog = document.querySelector('#summary-dialog');
const projectSummary = document.querySelector('#project-summary');
const summaryStatus = document.querySelector('#summary-status');
const shareWhatsApp = document.querySelector('#share-whatsapp');
const shareEmail = document.querySelector('#share-email');
const whatsappUrl = document.querySelector('#contact-whatsapp').href;
const emailUrl = document.querySelector('#contact-email').href;
projectDescription.addEventListener('input', () => projectDescription.setCustomValidity(''));
projectForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const description = projectDescription.value.trim();
  if (!description) {
    projectDescription.setCustomValidity('Décrivez brièvement votre projet.');
    projectDescription.reportValidity();
    return;
  }
  const subject = 'Demande d’aménagement — Confortinterior';
  const body = `Espace : ${room.value}\n\n${description}`;
  projectSummary.value = `${subject}\n\n${body}`;
  shareWhatsApp.href = `${whatsappUrl}?text=${encodeURIComponent(projectSummary.value)}`;
  shareEmail.href = `${emailUrl}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  summaryStatus.textContent = '';
  summaryDialog.showModal();
});
document.querySelector('#copy-summary').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(projectSummary.value);
    summaryStatus.textContent = 'Récapitulatif copié.';
  } catch {
    projectSummary.focus();
    projectSummary.select();
    summaryStatus.textContent = 'Texte sélectionné. Utilisez la commande Copier de votre appareil.';
  }
});
document.querySelector('#download-summary').addEventListener('click', () => {
  const file = new Blob([projectSummary.value], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'mon-projet-confortinterior.txt';
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
  summaryStatus.textContent = 'Téléchargement lancé.';
});
for (const dialog of [detailDialog, summaryDialog]) {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}
