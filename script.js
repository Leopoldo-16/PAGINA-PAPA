const flowerPresets = {
  "rosa-empolvada": { name: "Rosa empolvada", petals: 10, layers: 3, shape: "rounded", colors: ["#d78991", "#ecabb0", "#f7d3cf"], center: "#ba6671", centerStyle: "rose" },
  "rosa-roja": { name: "Rosa roja", petals: 11, layers: 3, shape: "rounded", colors: ["#b91522", "#e32d32", "#f25951"], center: "#9e1320", centerStyle: "rose" },
  "croco-dorado": { name: "Crocus dorado", petals: 6, layers: 2, shape: "pointed", colors: ["#e99b26", "#ffc24c"], center: "#e8a923", centerStyle: "stamen" },
  "lirio-lavanda": { name: "Lirio lavanda", petals: 6, layers: 2, shape: "lily", colors: ["#a99cc4", "#d0c4dd"], center: "#e5bf51", centerStyle: "stamen" },
  "flor-cerezo": { name: "Flor de cerezo", petals: 5, layers: 2, shape: "rounded", colors: ["#e9b5bf", "#f5d5d9"], center: "#e4ad43", centerStyle: "stamen" },
  girasol: { name: "Girasol", petals: 18, layers: 1, shape: "pointed", colors: ["#e8ae22"], center: "#73502f", centerStyle: "seeds" },
  ranunculo: { name: "Ranúnculo", petals: 12, layers: 3, shape: "rounded", colors: ["#dc7f87", "#efa6a7", "#f8c7c0"], center: "#d78450", centerStyle: "stamen" },
  peonia: { name: "Peonía coral", petals: 13, layers: 3, shape: "ruffled", colors: ["#e48f83", "#f3b4a8", "#f8d2c2"], center: "#d99145", centerStyle: "stamen" },
  camelia: { name: "Camelia durazno", petals: 10, layers: 3, shape: "rounded", colors: ["#d98a77", "#f0b4a0", "#f9d5bd"], center: "#e0a241", centerStyle: "stamen" },
  nenufar: { name: "Nenúfar rosa", petals: 11, layers: 2, shape: "pointed", colors: ["#d78da4", "#efb9c9"], center: "#e7bb50", centerStyle: "stamen" },
  margarita: { name: "Margarita crema", petals: 16, layers: 1, shape: "daisy", colors: ["#f5efd8"], center: "#e4ad28", centerStyle: "seeds" },
  crisantemo: { name: "Crisantemo rosa", petals: 20, layers: 2, shape: "pointed", colors: ["#e994a0", "#f5c2c2"], center: "#e8ad3d", centerStyle: "stamen" },
};

const flowerPetalPaths = {
  rounded: "M64 70 C48 62 41 45 45 28 C48 14 59 13 64 31 C69 13 80 14 83 28 C87 45 80 62 64 70 Z",
  pointed: "M64 70 C53 54 49 34 58 16 C60 11 62 7 64 5 C66 7 68 11 70 16 C79 34 75 54 64 70 Z",
  lily: "M64 70 C54 54 43 34 55 15 C58 10 61 6 64 4 C67 6 70 10 73 15 C85 34 74 54 64 70 Z",
  daisy: "M64 70 C55 59 50 42 56 25 C58 19 61 15 64 13 C67 15 70 19 72 25 C78 42 73 59 64 70 Z",
  ruffled: "M64 70 C49 64 43 49 47 35 C48 29 44 24 49 18 C54 12 60 19 64 31 C68 19 74 12 79 18 C84 24 80 29 81 35 C85 49 79 64 64 70 Z",
};

const backgroundPresets = {
  crema: "#f5ecd9",
  cielo: "#dce9e8",
  atardecer: "#f0dfd2",
  bosque: "#dfe7d8",
};

const categories = {
  navidad: {
    label: "FELIZ NAVIDAD",
    recipient: "Alguien especial",
    message: "Que esta Navidad te regale momentos bonitos, mucha paz y todo el cariño que mereces.",
    background: "bosque",
  },
  cumpleanos: {
    label: "FELIZ CUMPLEAÑOS",
    recipient: "Alguien especial",
    message: "¡Feliz cumpleaños! Espero que tu día esté lleno de alegría, sorpresas bonitas y mucho cariño.",
    background: "atardecer",
  },
  amor: {
    label: "CON TODO MI AMOR",
    recipient: "Mi amor",
    message: "Gracias por llenar mis días de alegría. Me encanta compartir la vida contigo.",
    background: "atardecer",
  },
  mama: {
    label: "PARA MAMÁ",
    recipient: "Mamá",
    message: "Gracias por tu amor, tu paciencia y por estar siempre. Te quiero con todo mi corazón.",
    background: "crema",
  },
  papa: {
    label: "PARA PAPÁ",
    recipient: "Papá",
    message: "Gracias por estar siempre ahí y por todo lo que haces por mí. Te quiero mucho.",
    background: "bosque",
  },
  amistad: {
    label: "PARA UN GRAN AMIGO",
    recipient: "Mi persona favorita",
    message: "Gracias por tu amistad y por hacer que hasta los días normales sean especiales.",
    background: "cielo",
  },
  agradecimiento: {
    label: "GRACIAS DE CORAZÓN",
    recipient: "Alguien especial",
    message: "Quería darte las gracias por todo lo que haces. Significa mucho para mí.",
    background: "crema",
  },
  "porque-si": {
    label: "UN DETALLE PARA TI",
    recipient: "Alguien especial",
    message: "No hace falta una fecha especial para recordarte lo mucho que te quiero.",
    background: "atardecer",
  },
};

const defaults = {
  flowers: ["rosa-empolvada", "rosa-roja", "girasol"],
  background: "crema",
  recipient: "Papá",
  message: "Gracias por estar siempre ahí. Te quiero mucho.",
  sender: "Tu persona favorita",
};

const card = document.querySelector("#gift-card");
const bouquet = document.querySelector("#bouquet");
const flowerCaption = document.querySelector("#flower-caption");
const flowerGrid = document.querySelector("#flower-grid");
const flowerCount = document.querySelector("#flower-count");
const flowerStatus = document.querySelector("#flower-status");
const recipientInput = document.querySelector("#recipient");
const messageInput = document.querySelector("#message");
const senderInput = document.querySelector("#sender");
const recipientPreview = document.querySelector("#preview-recipient");
const messagePreview = document.querySelector("#preview-message");
const senderPreview = document.querySelector("#preview-sender");
const categoryPicker = document.querySelector("#category-picker");
const creatorLayout = document.querySelector("#creator-layout");
const selectedCategoryLabel = document.querySelector("#selected-category-label");
const categoryPreview = document.querySelector("#preview-category");
const photoInput = document.querySelector("#photo-input");
const photoCount = document.querySelector("#photo-count");
const photoList = document.querySelector("#photo-list");
const photoStatus = document.querySelector("#photo-status");
const memoryPhotos = document.querySelector("#memory-photos");
const shareStatus = document.querySelector("#share-status");
const stepCount = document.querySelector("#step-count");

let selectedFlowers = defaults.flowers.slice();
let selectedBackground = defaults.background;
let selectedPhotos = [];
let currentStep = 1;
let selectedCategory = null;

function readGiftFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const requestedFlowers = (params.get("flores") || "").split(",").filter(Boolean);
  const background = params.get("fondo");
  const requestedCategory = params.get("categoria");
  const hasPersonalization = ["flores", "fondo", "para", "mensaje", "de"].some((key) => params.has(key));
  const categoryId = Object.prototype.hasOwnProperty.call(categories, requestedCategory)
    ? requestedCategory
    : hasPersonalization ? "papa" : null;

  const validFlowers = [...new Set(requestedFlowers)].filter((flower) =>
    Object.prototype.hasOwnProperty.call(flowerPresets, flower)
  );
  selectedFlowers = validFlowers.length >= 3 && validFlowers.length <= 10
    ? validFlowers
    : defaults.flowers.slice();
  if (categoryId) {
    applyCategory(categoryId);
  }
  selectedBackground = Object.prototype.hasOwnProperty.call(backgroundPresets, background)
    ? background
    : categoryId ? categories[categoryId].background : defaults.background;
  recipientInput.value = params.get("para") || recipientInput.value || defaults.recipient;
  messageInput.value = params.get("mensaje") || messageInput.value || defaults.message;
  senderInput.value = params.get("de") || defaults.sender;
  return categoryId;
}

function applyCategory(categoryId) {
  selectedCategory = categoryId;
  const category = categories[categoryId];
  recipientInput.value = category.recipient;
  messageInput.value = category.message;
  senderInput.value = defaults.sender;
  selectedBackground = category.background;
  selectedCategoryLabel.textContent = category.label;
  categoryPreview.textContent = category.label;
}

function openCategory(categoryId) {
  applyCategory(categoryId);
  selectedFlowers = defaults.flowers.slice();
  selectedPhotos = [];
  photoInput.value = "";
  photoStatus.textContent = "";
  shareStatus.textContent = "";
  flowerStatus.textContent = "";
  categoryPicker.hidden = true;
  creatorLayout.hidden = false;
  updateSelectedOptions();
  updatePhotoViews();
  goToStep(1);
}

function chooseAnotherCategory() {
  selectedCategory = null;
  categoryPicker.hidden = false;
  creatorLayout.hidden = true;
  selectedPhotos = [];
  photoInput.value = "";
  photoStatus.textContent = "";
  shareStatus.textContent = "";
}

function categoryLabel() {
  return selectedCategory ? categories[selectedCategory].label : "UN DETALLE PARA TI";
}

function createSvgElement(tagName, attributes) {
  const element = document.createElementNS("http://www.w3.org/2000/svg", tagName);
  Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, value));
  return element;
}

function createFlowerSvg(flowerId) {
  const flower = flowerPresets[flowerId];
  const svg = createSvgElement("svg", {
    viewBox: "0 0 128 128",
    class: "flower-illustration",
    "aria-hidden": "true",
    focusable: "false",
  });
  const stroke = "#4c4140";

  for (let layer = 0; layer < flower.layers; layer += 1) {
    const scale = 1 - layer * 0.19;
    const petalCount = Math.max(4, Math.round(flower.petals * Math.pow(0.76, layer)));

    for (let index = 0; index < petalCount; index += 1) {
      const angle = (360 / petalCount) * index + layer * 17;
      const group = createSvgElement("g", {
        transform: `translate(64 64) rotate(${angle}) scale(${scale}) translate(-64 -64)`,
      });
      const petal = createSvgElement("path", {
        d: flowerPetalPaths[flower.shape],
        fill: flower.colors[layer % flower.colors.length],
        stroke,
        "stroke-width": "1.65",
        "stroke-linejoin": "round",
      });
      const vein = createSvgElement("path", {
        d: "M64 67 Q66 47 64 24",
        fill: "none",
        stroke: "#815d59",
        "stroke-width": "1",
        "stroke-linecap": "round",
        "stroke-opacity": "0.48",
      });

      group.append(petal, vein);
      svg.append(group);
    }
  }

  if (flower.centerStyle === "rose") {
    svg.append(createSvgElement("circle", {
      cx: "64",
      cy: "62",
      r: "13",
      fill: flower.colors[flower.colors.length - 1],
      stroke,
      "stroke-width": "1.6",
    }));
    svg.append(createSvgElement("path", {
      d: "M64 64 C54 61 56 50 64 49 C72 48 74 59 67 62 C62 64 60 59 63 57",
      fill: "none",
      stroke: "#713d43",
      "stroke-width": "2",
      "stroke-linecap": "round",
    }));
  } else {
    const seedCenter = flower.centerStyle === "seeds";
    const radius = seedCenter ? 21 : 12;
    svg.append(createSvgElement("circle", {
      cx: "64",
      cy: "63",
      r: String(radius),
      fill: flower.center,
      stroke,
      "stroke-width": "1.7",
    }));

    if (seedCenter) {
      svg.append(createSvgElement("circle", {
        cx: "64",
        cy: "63",
        r: "16",
        fill: "none",
        stroke: "#d7a24b",
        "stroke-width": "1",
      }));
      for (let index = 0; index < 26; index += 1) {
        const angle = (Math.PI * 2 * index) / 26;
        const dotRadius = index % 2 === 0 ? 11 : 6;
        svg.append(createSvgElement("circle", {
          cx: String(64 + Math.cos(angle) * dotRadius),
          cy: String(63 + Math.sin(angle) * dotRadius),
          r: index % 3 === 0 ? "1.4" : "1",
          fill: "#f0ca78",
        }));
      }
    } else {
      for (let index = 0; index < 7; index += 1) {
        const angle = (Math.PI * 2 * index) / 7;
        svg.append(createSvgElement("path", {
          d: `M64 61 Q${64 + Math.cos(angle) * 8} ${63 + Math.sin(angle) * 8} ${64 + Math.cos(angle) * 19} ${63 + Math.sin(angle) * 19}`,
          fill: "none",
          stroke: "#b88139",
          "stroke-width": "1.5",
          "stroke-linecap": "round",
        }));
      }
      svg.append(createSvgElement("circle", {
        cx: "64",
        cy: "63",
        r: "3.2",
        fill: "#fff0a8",
      }));
    }
  }

  return svg;
}

function renderFlowerChoices() {
  flowerGrid.replaceChildren();

  Object.entries(flowerPresets).forEach(([flowerId, flower]) => {
    const button = document.createElement("button");
    const art = document.createElement("span");
    const name = document.createElement("span");

    button.className = "flower-choice";
    button.type = "button";
    button.dataset.flower = flowerId;
    art.className = "choice-art";
    art.append(createFlowerSvg(flowerId));
    name.className = "choice-name";
    name.textContent = flower.name;
    button.append(art, name);
    button.addEventListener("click", () => toggleFlower(flowerId));
    flowerGrid.append(button);
  });

  updateSelectedOptions();
}

function toggleFlower(flowerId) {
  const isSelected = selectedFlowers.includes(flowerId);
  flowerStatus.textContent = "";

  if (isSelected) {
    if (selectedFlowers.length <= 3) {
      flowerStatus.textContent = "Elige al menos tres flores para formar tu ramo.";
      return;
    }
    selectedFlowers = selectedFlowers.filter((selected) => selected !== flowerId);
  } else {
    if (selectedFlowers.length >= 10) {
      flowerStatus.textContent = "Tu ramo puede tener hasta diez flores.";
      return;
    }
    selectedFlowers = selectedFlowers.concat(flowerId);
  }

  updateSelectedOptions();
  updatePreview();
}

function updateSelectedOptions() {
  flowerGrid.querySelectorAll("[data-flower]").forEach((button) => {
    const isSelected = selectedFlowers.includes(button.dataset.flower);
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
  flowerCount.textContent = `${selectedFlowers.length}/10`;

  document.querySelectorAll("[data-background]").forEach((button) => {
    const isSelected = button.dataset.background === selectedBackground;
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
}

function inputValue(input, fallback) {
  return input.value.trim() || fallback;
}

function updatePhotoViews() {
  photoList.replaceChildren();
  memoryPhotos.replaceChildren();

  selectedPhotos.forEach((photo, index) => {
    const item = document.createElement("figure");
    const image = document.createElement("img");
    const caption = document.createElement("figcaption");
    const removeButton = document.createElement("button");
    const previewImage = document.createElement("img");

    image.src = photo.dataUrl;
    image.alt = "";
    caption.textContent = photo.name;
    removeButton.className = "photo-remove";
    removeButton.type = "button";
    removeButton.setAttribute("aria-label", `Eliminar foto ${index + 1}`);
    removeButton.textContent = "×";
    removeButton.addEventListener("click", () => {
      selectedPhotos = selectedPhotos.filter((_, photoIndex) => photoIndex !== index);
      photoStatus.textContent = "";
      updatePhotoViews();
    });

    item.className = "photo-item";
    item.append(image, caption, removeButton);
    photoList.append(item);

    previewImage.src = photo.dataUrl;
    previewImage.alt = `Recuerdo ${index + 1}`;
    memoryPhotos.append(previewImage);
  });

  const count = selectedPhotos.length;
  photoCount.textContent = count
    ? `${count} de 2 fotos añadidas`
    : "Todavía no has añadido fotos";
  memoryPhotos.hidden = count === 0;
  updatePreview();
}

function updatePreview() {
  bouquet.replaceChildren();

  selectedFlowers.forEach((flowerId, index) => {
    const bloom = document.createElement("span");
    bloom.className = "bouquet-bloom";
    bloom.style.setProperty("--bloom-index", index);
    bloom.append(createFlowerSvg(flowerId));
    bloom.setAttribute("aria-hidden", "true");
    bouquet.append(bloom);
  });

  bouquet.setAttribute("aria-label", `Ramo personalizado de ${selectedFlowers.length} flores`);
  flowerCaption.textContent = `Un ramo personalizado · ${selectedFlowers.length} flores`;
  categoryPreview.textContent = categoryLabel();
  recipientPreview.textContent = inputValue(recipientInput, defaults.recipient);
  messagePreview.textContent = inputValue(messageInput, "Con todo mi cariño.");
  senderPreview.textContent = inputValue(senderInput, defaults.sender);
  card.className = `gift-card theme-${selectedBackground}`;
}

function goToStep(step) {
  currentStep = step;

  document.querySelectorAll("[data-step-panel]").forEach((panel) => {
    panel.hidden = Number(panel.dataset.stepPanel) !== currentStep;
  });

  document.querySelectorAll("[data-go-step]").forEach((button) => {
    const isCurrent = Number(button.dataset.goStep) === currentStep;
    button.classList.toggle("is-current", isCurrent);
    if (isCurrent) {
      button.setAttribute("aria-current", "step");
    } else {
      button.removeAttribute("aria-current");
    }
  });

  stepCount.innerHTML = `0${currentStep} <span>/ 03</span>`;
  document.querySelector(`#step-${["one", "two", "three"][currentStep - 1]}-title`).focus({ preventScroll: true });
}

function readImage(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.addEventListener("load", () => {
      if (typeof reader.result !== "string") {
        reject(new Error("No se pudo leer la imagen."));
        return;
      }

      resolve({ name: file.name, dataUrl: reader.result });
    });
    reader.addEventListener("error", () => reject(new Error("No se pudo leer la imagen.")));
    reader.readAsDataURL(file);
  });
}

function escapeHtml(value) {
  const replacements = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;",
  };

  return String(value).replace(/[&<>"']/g, (character) => replacements[character]);
}

function createGiftDocument() {
  const background = backgroundPresets[selectedBackground];
  const recipient = escapeHtml(inputValue(recipientInput, defaults.recipient));
  const message = escapeHtml(inputValue(messageInput, "Con todo mi cariño."));
  const sender = escapeHtml(inputValue(senderInput, defaults.sender));
  const occasion = escapeHtml(categoryLabel());
  const flowers = selectedFlowers.map((flowerId) =>
    `<span class="bouquet-bloom">${new XMLSerializer().serializeToString(createFlowerSvg(flowerId))}</span>`
  ).join("");
  const photos = selectedPhotos.map((photo, index) =>
    `<img src="${escapeHtml(photo.dataUrl)}" alt="Recuerdo ${index + 1}">`
  ).join("");
  const bouquetLabel = `Ramo personalizado de ${selectedFlowers.length} flores`;
  const flowerDescription = `Un ramo personalizado · ${selectedFlowers.length} flores`;

  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="${background}">
  <title>${occasion} para ${recipient}</title>
  <style>
    * { box-sizing: border-box; }
    body { min-height: 100vh; display: grid; place-items: center; margin: 0; padding: 24px; background: #f7f4ed; color: #354b3c; font-family: Georgia, serif; }
    main { width: min(100%, 520px); padding: 38px 26px 26px; border: 8px solid rgba(255,255,255,.7); border-radius: 18px; background: radial-gradient(ellipse at 50% 30%, rgba(255,255,255,.6), transparent 60%), ${background}; box-shadow: 0 16px 45px rgba(58,65,48,.15); text-align: center; }
    .kicker { color: #8b755d; font: 700 11px Arial, sans-serif; letter-spacing: .2em; }
    .bouquet { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 0 3px; margin: 24px auto 8px; }
    .bouquet-bloom { display: grid; width: 68px; height: 68px; place-items: center; }
    .flower-illustration { display: block; width: 100%; height: 100%; overflow: visible; }
    .caption { color: #85735c; font-style: italic; }
    .rule { margin: 28px 0 21px; color: #a6815e; }
    .for { margin: 0 0 7px; color: #83745f; font: 13px Arial, sans-serif; }
    h1 { margin: 0; font-size: clamp(30px, 8vw, 42px); overflow-wrap: anywhere; }
    .message { margin: 18px auto 25px; color: #5b665a; font-size: 19px; line-height: 1.6; overflow-wrap: anywhere; white-space: pre-wrap; }
    .photos { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin: 18px 0; }
    .photos img { width: min(45%, 190px); max-height: 180px; border: 4px solid rgba(255,255,255,.8); border-radius: 9px; object-fit: cover; }
    .signoff { margin: 0 0 5px; color: #8b7b68; font: 13px Arial, sans-serif; }
    .sender { margin: 0; color: #a7644f; font-size: 22px; font-style: italic; overflow-wrap: anywhere; }
    .heart { margin: 14px 0 0; color: #ba8069; font-size: 22px; }
  </style>
</head>
<body>
  <main>
    <p class="kicker">${occasion}</p>
    <div class="bouquet" aria-label="${bouquetLabel}">${flowers}</div>
    <p class="caption">${flowerDescription}</p>
    <p class="rule">──────── ✿ ────────</p>
    <p class="for">Para</p>
    <h1>${recipient}</h1>
    <p class="message">${message}</p>
    <div class="photos">${photos}</div>
    <p class="signoff">Con cariño,</p>
    <p class="sender">${sender}</p>
    <p class="heart">♡</p>
  </main>
</body>
</html>`;
}

function createGiftFile() {
  return new File([createGiftDocument()], "mi-carta-especial.html", { type: "text/html" });
}

function downloadFile(file) {
  const downloadUrl = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = downloadUrl;
  link.download = file.name;
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
}

document.querySelectorAll("[data-background]").forEach((button) => {
  button.addEventListener("click", () => {
    selectedBackground = button.dataset.background;
    updateSelectedOptions();
    updatePreview();
  });
});

document.querySelectorAll("[data-category]").forEach((button) => {
  button.addEventListener("click", () => openCategory(button.dataset.category));
});

document.querySelector("#reset-gift").addEventListener("click", chooseAnotherCategory);

document.querySelectorAll("[data-go-step]").forEach((button) => {
  button.addEventListener("click", () => goToStep(Number(button.dataset.goStep)));
});

document.querySelectorAll("[data-next-step]").forEach((button) => {
  button.addEventListener("click", () => goToStep(Number(button.dataset.nextStep)));
});

document.querySelectorAll("[data-previous-step]").forEach((button) => {
  button.addEventListener("click", () => goToStep(Number(button.dataset.previousStep)));
});

[recipientInput, messageInput, senderInput].forEach((input) => {
  input.addEventListener("input", updatePreview);
});

photoInput.addEventListener("change", async () => {
  const files = Array.from(photoInput.files || []);
  photoStatus.textContent = "";

  if (!files.length) return;
  if (selectedPhotos.length + files.length > 2) {
    photoStatus.textContent = "Puedes incluir un máximo de dos fotos.";
    photoInput.value = "";
    return;
  }

  const invalidFile = files.find((file) => !["image/jpeg", "image/png", "image/webp"].includes(file.type));
  if (invalidFile) {
    photoStatus.textContent = "Elige imágenes JPG, PNG o WebP.";
    photoInput.value = "";
    return;
  }

  const oversizedFile = files.find((file) => file.size > 3 * 1024 * 1024);
  if (oversizedFile) {
    photoStatus.textContent = "Cada foto debe pesar menos de 3 MB.";
    photoInput.value = "";
    return;
  }

  try {
    const newPhotos = await Promise.all(files.map(readImage));
    selectedPhotos = selectedPhotos.concat(newPhotos);
    updatePhotoViews();
  } catch {
    photoStatus.textContent = "No se pudo leer una de las fotos. Prueba con otro archivo.";
  } finally {
    photoInput.value = "";
  }
});

document.querySelector("#download-gift").addEventListener("click", () => {
  downloadFile(createGiftFile());
  shareStatus.textContent = "Tu carta se descargó. Ábrela en un navegador.";
});

document.querySelector("#share-whatsapp").addEventListener("click", async () => {
  const file = createGiftFile();
  const message = `Te preparé una carta digital, ${inputValue(recipientInput, defaults.recipient)}. ¡Te la envío con mucho cariño!`;
  shareStatus.textContent = "";

  if (typeof navigator.share === "function" && typeof navigator.canShare === "function" && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: categories[selectedCategory].label, text: message });
      shareStatus.textContent = "Se abrió el menú para compartir tu carta con las fotos.";
      return;
    } catch (error) {
      if (error.name === "AbortError") return;
      shareStatus.textContent = "No se pudo abrir la opción para compartir. Puedes descargar la carta.";
      return;
    }
  }

  downloadFile(file);
  window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
  shareStatus.textContent = "Carta descargada. Adjunta el archivo mi-carta-especial.html en WhatsApp para incluir las fotos.";
});

const initialCategory = readGiftFromUrl();
renderFlowerChoices();
updateSelectedOptions();
updatePhotoViews();
if (initialCategory) {
  categoryPicker.hidden = true;
  creatorLayout.hidden = false;
  goToStep(1);
}
