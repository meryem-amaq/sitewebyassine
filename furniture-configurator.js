'use strict';

const furnitureConfigurator = (() => {
  const copy = {
    fr: ['Personnaliser les finitions', 'Zone', 'Couleur', 'Texture', 'Original', 'Réinitialiser', 'Télécharger l’image', 'Préparer ma commande', 'Aperçu indicatif. Finitions à confirmer avec Confortinterior.', 'Perspective', 'Image indisponible', 'Fauteuil', 'Pouf avant', 'Tête de lit', 'Lin', 'Velours', 'Cuir', 'Sable', 'Argile', 'Olive', 'Brun'],
    en: ['Customize finishes', 'Area', 'Color', 'Texture', 'Original', 'Reset', 'Download image', 'Prepare my order', 'Illustrative preview. Confirm finishes with Confortinterior.', 'View', 'Image unavailable', 'Armchair', 'Front ottoman', 'Headboard', 'Linen', 'Velvet', 'Leather', 'Sand', 'Clay', 'Olive', 'Brown'],
    es: ['Personalizar acabados', 'Zona', 'Color', 'Textura', 'Original', 'Restablecer', 'Descargar imagen', 'Preparar mi pedido', 'Vista orientativa. Confirma los acabados con Confortinterior.', 'Vista', 'Imagen no disponible', 'Sillón', 'Puf delantero', 'Cabecero', 'Lino', 'Terciopelo', 'Cuero', 'Arena', 'Arcilla', 'Oliva', 'Marrón'],
    ar: ['تخصيص التشطيبات', 'الجزء', 'اللون', 'الملمس', 'الأصلي', 'إعادة الضبط', 'تنزيل الصورة', 'تحضير طلبي', 'معاينة إرشادية. يرجى تأكيد التشطيبات مع كونفورت إنتيريور.', 'زاوية العرض', 'الصورة غير متاحة', 'كرسي', 'المقعد الأمامي', 'لوح السرير', 'كتان', 'مخمل', 'جلد', 'رملي', 'طيني', 'زيتوني', 'بني']
  };
  const colors = { sand: [194,171,135], clay: [156,89,73], olive: [104,112,78], brown: [100,72,58] };
  const selections = new Map();
  const imageCache = new Map();
  let generation = 0;

  function loadImage(src) {
    if (!imageCache.has(src)) {
      const promise = new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error('Image unavailable'));
        image.src = src;
      });
      imageCache.set(src, promise);
      promise.catch(() => imageCache.delete(src));
    }
    return imageCache.get(src);
  }

  function prepare(image, view) {
    const width = image.naturalWidth;
    const height = image.naturalHeight;
    if (width !== view.width || height !== view.height) throw new Error('Mask and image sizes differ');
    const source = document.createElement('canvas');
    source.width = width;
    source.height = height;
    const context = source.getContext('2d', { willReadFrequently: true });
    context.drawImage(image, 0, 0);
    const original = context.getImageData(0, 0, width, height);
    const masks = new Map();
    for (const [zone, path] of Object.entries(view.masks)) {
      context.clearRect(0, 0, width, height);
      context.fill(new Path2D(path));
      const rgba = context.getImageData(0, 0, width, height).data;
      const hits = [];
      let sum = 0;
      for (let i = 0; i < rgba.length; i += 4) {
        if (rgba[i + 3] === 0) continue;
        hits.push(i, rgba[i + 3]);
        sum += luminance(original.data, i);
      }
      if (hits.length) masks.set(zone, { pixels: new Uint32Array(hits), average: sum / (hits.length / 2) });
    }
    return { original, masks };
  }

  function luminance(data, index) {
    return data[index] * .2126 + data[index + 1] * .7152 + data[index + 2] * .0722;
  }

  function texture(kind, x, y) {
    const noise = (((Math.imul(x + 1, 73856093) ^ Math.imul(y + 1, 19349663)) >>> 0) % 31) / 15 - 1;
    if (kind === 'oak') return 5 * Math.sin(x * .23 + Math.sin(y * .031)) + 3 * noise;
    if (kind === 'walnut') return 7 * Math.sin(x * .11 + 1.4 * Math.sin(y * .017)) + 2 * noise;
    if (kind === 'linen') return (x % 3 === 0 ? 4 : -2) + (y % 4 === 0 ? 4 : -1) + 2 * noise;
    if (kind === 'velvet') return 4 * Math.sin(x * .12 + y * .06) + 3.5 * noise;
    if (kind === 'leather') return 3 * Math.sin(x * 1.9 + Math.sin(y)) * Math.cos(y * 1.4) + 3 * noise;
    return 0;
  }

  function paint(canvas, prepared, choices) {
    const context = canvas.getContext('2d');
    const { original, masks } = prepared;
    const frame = new ImageData(new Uint8ClampedArray(original.data), original.width, original.height);
    for (const [zone, choice] of Object.entries(choices)) {
      const mask = masks.get(zone);
      if (!mask) continue;
      const color = colors[choice.color];
      const { pixels, average } = mask;
      for (let p = 0; p < pixels.length; p += 2) {
        const index = pixels[p];
        const alpha = pixels[p + 1] / 255;
        const x = (index / 4) % original.width;
        const y = Math.floor(index / 4 / original.width);
        const light = luminance(original.data, index);
        const shading = Math.pow((light + 18) / (average + 18), 1.35);
        const highlight = Math.max(0, (light - average - 16) * .23);
        const surface = texture(choice.texture, x, y) * Math.min(1, shading);
        for (let channel = 0; channel < 3; channel++) {
          const source = original.data[index + channel];
          const changed = color ? color[channel] * shading + highlight + surface : source + surface;
          frame.data[index + channel] = source + (changed - source) * alpha;
        }
      }
    }
    context.putImageData(frame, 0, 0);
  }

  function element(tag, text) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  }

  function select(label, options, handler) {
    const wrapper = element('label', label);
    const control = element('select');
    for (const [key, value] of options) control.add(new Option(value, key));
    control.addEventListener('change', () => handler(control.value));
    wrapper.append(control);
    return [wrapper, control];
  }

  function show(photo, target) {
    const ticket = ++generation;
    target.replaceChildren();
    const model = photo && furnitureFinishes[photo.reference];
    target.hidden = !model;
    if (!model) return;

    const labels = copy[document.documentElement.lang] || copy.fr;
    const [title, zoneLabel, colorLabel, textureLabel, originalLabel, resetLabel, downloadLabel, orderLabel, note, viewLabel, errorLabel] = labels;
    const zoneNames = { chair: labels[11], ottoman: labels[12], headboard: labels[13] };
    const colorOptions = [['', originalLabel], ...Object.keys(colors).map((key, index) => [key, labels[17 + index]])];
    const fabrics = ['linen', 'velvet', 'leather'].map((key, index) => [key, labels[14 + index]]);
    const language = document.documentElement.lang;
    const woods = ({ fr: ['Chêne', 'Noyer'], en: ['Oak', 'Walnut'], es: ['Roble', 'Nogal'], ar: ['بلوط', 'جوز'] }[language] || ['Chêne', 'Noyer']);
    const woodZones = ({ fr: ['Façades du meuble bas', 'Panneau latéral du dressing'], en: ['Low cabinet fronts', 'Wardrobe side panel'], es: ['Frentes del aparador', 'Panel lateral del vestidor'], ar: ['واجهات الخزانة المنخفضة', 'لوح جانبي لخزانة الملابس'] }[language] || []);
    [zoneNames.console, zoneNames.wardrobe] = woodZones;
    const materials = id => [['', originalLabel], ...(model.zoneMaterials?.[id] === 'wood' ? [['oak', woods[0]], ['walnut', woods[1]]] : fabrics)];
    const choices = selections.get(photo.reference) || Object.create(null);
    selections.set(photo.reference, choices);
    const canvas = element('canvas');
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', photo.alt || photo.title);
    canvas.hidden = true;
    const status = element('p', note);
    status.setAttribute('role', 'status');
    const controls = element('div');
    controls.className = 'finish-controls';
    const actions = element('div');
    actions.className = 'finish-actions';
    let prepared;
    let activeView = 0;
    let zone = Object.keys(model.zones)[0];
    let frame = 0;

    function render() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (prepared && ticket === generation) paint(canvas, prepared, choices);
      });
    }

    function sync() {
      color.value = choices[zone]?.color || '';
      material.replaceChildren(...materials(zone).map(([key, value]) => new Option(value, key)));
      material.value = choices[zone]?.texture || '';
      const hasChoice = Object.values(choices).some(choice => choice.color || choice.texture);
      reset.disabled = !hasChoice;
      order.hidden = !hasChoice;
      if (hasChoice) {
        const contact = document.querySelector('#contact-whatsapp').href;
        const parts = Object.entries(choices)
          .filter(([, choice]) => choice.color || choice.texture)
          .map(([id, choice]) => {
            const colorName = colorOptions.find(([key]) => key === choice.color)?.[1] || originalLabel;
            const textureName = materials(id).find(([key]) => key === choice.texture)?.[1] || originalLabel;
            return (zoneNames[id] || model.zones[id]) + ' — ' + colorLabel + ' : ' + colorName + ', ' + textureLabel + ' : ' + textureName;
          });
        order.href = contact + '?text=' + encodeURIComponent(photo.reference + ' — ' + photo.title + '\n' + parts.join('\n') + '\n\n' + note);
      }
    }

    function update(key, value) {
      choices[zone] = { ...choices[zone], [key]: value };
      sync();
      render();
    }

    const [zoneField] = select(zoneLabel, Object.entries(model.zones).map(([id, label]) => [id, zoneNames[id] || label]), value => {
      zone = value;
      sync();
    });
    const [colorField, color] = select(colorLabel, colorOptions, value => update('color', value));
    const [materialField, material] = select(textureLabel, materials(zone), value => update('texture', value));
    controls.append(zoneField, colorField, materialField);
    if (model.views.length > 1) {
      controls.prepend(select(viewLabel, model.views.map((view, index) => [String(index), viewLabel + ' ' + (index + 1)]), value => openView(Number(value)))[0]);
    }

    function button(label, handler) {
      const control = element('button', label);
      control.type = 'button';
      control.className = 'button button-outline';
      control.addEventListener('click', handler);
      return control;
    }

    const reset = button(resetLabel, () => {
      for (const key of Object.keys(choices)) delete choices[key];
      sync();
      render();
    });
    const download = button(downloadLabel, () => {
      if (!prepared) return;
      paint(canvas, prepared, choices);
      canvas.toBlob(blob => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const link = element('a');
        link.href = url;
        link.download = photo.reference + '-finition.png';
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }, 'image/png');
    });
    const order = element('a', orderLabel);
    order.className = 'button button-dark';
    order.target = '_blank';
    order.rel = 'noopener noreferrer';
    actions.append(reset, download, order);
    target.append(element('h3', title), canvas, controls, actions, status);
    sync();

    async function openView(index) {
      const view = model.views[index];
      activeView = index;
      prepared = undefined;
      download.disabled = true;
      canvas.hidden = true;
      try {
        const image = await loadImage(view.src);
        if (ticket !== generation || activeView !== index) return;
        prepared = prepare(image, view);
        canvas.width = prepared.original.width;
        canvas.height = prepared.original.height;
        paint(canvas, prepared, choices);
        canvas.hidden = false;
        download.disabled = false;
        status.textContent = note;
      } catch {
        if (ticket === generation && activeView === index) status.textContent = errorLabel;
      }
    }
    openView(0);
  }

  return { show };
})();

