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
  menuLabel.textContent = open ? t('Fermer') : t('Menu');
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
    filterStatus.textContent = visibleCount === 1 ? t('1 collection affichée') : `${visibleCount} ${t('collections affichées')}`;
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
let activeGallery = [];
let activePhoto = 0;
function showGalleryPhoto(index) {
  activePhoto = (index + activeGallery.length) % activeGallery.length;
  const photo = localizedPhoto(activeGallery[activePhoto]);
  detailImage.src = photo.src;
  detailImage.alt = photo.alt;
  const sketch = document.querySelector('#model-sketch');
  const sketchImage = document.querySelector('#model-sketch-image');
  sketch.hidden = !photo.sketch;
  if (photo.sketch) sketchImage.src = photo.sketch;
  else sketchImage.removeAttribute('src');
  detailTitle.textContent = photo.title;
  detailCategory.textContent = `${t('Modèle')} ${photo.reference}`;
  function zone(title, className) {
    const section = document.createElement('section');
    section.className = `board-zone ${className}`;
    const heading = document.createElement('h3');
    heading.textContent = t(title);
    section.append(heading);
    return section;
  }
  const board = document.createElement('div');
  board.className = 'project-board';
  const plan = zone('Croquis de principe','board-plan');
  plan.append(createConceptPlan(photo));
  const planNote = document.createElement('p');
  planNote.className = 'board-fineprint';
  planNote.textContent = t('Implantation indicative · sans échelle');
  plan.append(planNote);
  const palette = zone('Palette du projet','board-palette');
  const swatches = document.createElement('ul');
  for (const swatch of photo.swatches) {
    const item = document.createElement('li');
    const circle = document.createElement('span');
    circle.className = 'color-swatch';
    circle.style.backgroundColor = swatch.color;
    circle.setAttribute('aria-hidden','true');
    const label = document.createElement('span');
    label.textContent = swatch.name;
    item.append(circle,label); swatches.append(item);
  }
  const paletteNote = document.createElement('p');
  paletteNote.className = 'board-fineprint';
  paletteNote.textContent = t('Teintes indicatives inspirées de la photo.');
  palette.append(swatches,paletteNote);
  const furniture = zone('Mobilier & décor','board-furniture');
  const list = document.createElement('ul');
  const separator = currentLanguage === 'ar' ? /،| و/ : currentLanguage === 'en' ? /, | and / : currentLanguage === 'es' ? /, | y / : /, | et /;
  for (const text of photo.elements.split(separator).filter(Boolean)) {
    const item = document.createElement('li');item.textContent=text.trim();list.append(item);
  }
  furniture.append(list);
  const mood = zone('Ambiance & finitions','board-mood');
  const desc = document.createElement('p');desc.textContent=photo.description;
  mood.append(desc);
  const notes = zone('Notes du projet','board-notes');
  const note = document.createElement('p');note.textContent=t('Dimensions et matériaux à confirmer.');
  notes.append(note);
  board.append(plan,palette,furniture,mood,notes);
  // Keep the matching perspective sketch only for the room it depicts.
  if (photo.sketch) {
    const sketchZone = zone('Croquis d’ambiance','board-sketch');
    const image = document.createElement('img');image.src=photo.sketch;image.alt=t('Croquis d’ambiance');image.loading='lazy';
    const caption = document.createElement('p');caption.className='board-fineprint';caption.textContent=t('Interprétation visuelle · sans échelle');
    sketchZone.append(image,caption);board.append(sketchZone);
  }
  sketch.hidden = true;
  detailBody.replaceChildren(board);
  detailProject.textContent = t('Demander un devis pour ce modèle');
  detailProject.dataset.model = `${photo.reference} — ${photo.title}`;

}
function openGallery(key) {
  activeGallery = collectionGalleries[key] ?? [];
  detailDialog.classList.toggle('has-gallery', !!activeGallery.length);
  document.querySelector('#model-sketch').hidden = true;
  if (activeGallery.length) showGalleryPhoto(0);
}
for (const trigger of document.querySelectorAll('[data-detail]')) {
  trigger.addEventListener('click', () => {
    const detail = details[trigger.dataset.detail];
    detailTitle.textContent = t(detail.title);
    detailCategory.textContent = t(detail.category);
    detailImage.src = `images/${detail.image}.webp`;
    detailImage.alt = detail.alt;
    detailImage.hidden = false;
    detailBody.replaceChildren(...detail.paragraphs.map((text) => {
      const paragraph = document.createElement('p');
      paragraph.textContent = t(text);
      return paragraph;
    }));
    detailProject.textContent = t('Préparer un projet');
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
    const prefix = `${t('Modèle')} : ${detailProject.dataset.model}\n\n`;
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
function prepareProjectRequest() {
  if (!projectForm.reportValidity()) return false;
  const description = projectDescription.value.trim();
  if (!description) {
    projectDescription.setCustomValidity(t('Décrivez brièvement votre projet.'));
    projectDescription.reportValidity();
    return false;
  }
  const subject = t('Demande d’aménagement — Confortinterior');
  const body = `${t('Espace')} : ${room.options[room.selectedIndex].text}\n\n${description}`;
  projectSummary.value = `${subject}\n\n${body}`;
  shareWhatsApp.href = `${whatsappUrl}?text=${encodeURIComponent(projectSummary.value)}`;
  shareEmail.href = `${emailUrl}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  summaryStatus.textContent = '';
  return true;
}
projectForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (prepareProjectRequest()) shareWhatsApp.click();
});
document.querySelector('#review-request').addEventListener('click', () => {
  if (prepareProjectRequest()) summaryDialog.showModal();
});
document.querySelector('#copy-summary').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(projectSummary.value);
    summaryStatus.textContent = t('Récapitulatif copié.');
  } catch {
    projectSummary.focus();
    projectSummary.select();
    summaryStatus.textContent = t('Texte sélectionné. Utilisez la commande Copier de votre appareil.');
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
  summaryStatus.textContent = t('Téléchargement lancé.');
});
for (const dialog of [detailDialog, summaryDialog]) {
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}

function refreshModelCards() {
  for (const button of document.querySelectorAll('.uploaded-photo [data-detail]')) {
    const photo = localizedPhoto(collectionGalleries[button.dataset.detail][Number(button.dataset.photo)]);
    button.querySelector('.collection-desc').textContent = `${photo.reference} · ${photo.title}`;
    button.setAttribute('aria-label',`${t('Agrandir')} : ${photo.title}`);
    button.querySelector('img').alt = photo.title;
  }
}
document.querySelector('#language-select').addEventListener('change',event=>{
  currentLanguage = event.target.value;
  try { localStorage.setItem('confortinterior-language',currentLanguage); } catch {}
  translateStaticPage(); refreshModelCards(); setMenu(false);
  if (detailDialog.open && activeGallery.length) showGalleryPhoto(activePhoto);
});
refreshModelCards();

const languageToggle = document.querySelector('#language-toggle');
const languageOptions = document.querySelector('#language-options');
function setLanguagePicker(open) {
  languageOptions.hidden = !open;
  languageToggle.setAttribute('aria-expanded',String(open));
}
languageToggle.addEventListener('click',()=>setLanguagePicker(languageOptions.hidden));
for (const button of languageOptions.querySelectorAll('[data-language]')) {
  button.addEventListener('click',()=>{
    const select = document.querySelector('#language-select');
    select.value = button.dataset.language;
    select.dispatchEvent(new Event('change',{bubbles:true}));
    setLanguagePicker(false); languageToggle.focus();
  });
}
document.addEventListener('click',event=>{
  if (!event.target.closest('.language-picker')) setLanguagePicker(false);
});
document.querySelector('.language-picker').addEventListener('keydown',event=>{
  const buttons=[...languageOptions.querySelectorAll('button')];
  if(event.key==='Escape'){setLanguagePicker(false);languageToggle.focus();}
  if(['ArrowDown','ArrowUp','Home','End'].includes(event.key)){
    event.preventDefault(); setLanguagePicker(true);
    const current=buttons.indexOf(document.activeElement);
    const next=event.key==='Home'?0:event.key==='End'?buttons.length-1:event.key==='ArrowDown'?(current+1)%buttons.length:(current-1+buttons.length)%buttons.length;
    buttons[next].focus();
  }
});
