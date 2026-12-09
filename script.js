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

const CATEGORIES = {
  navidad: {
    label: "FELIZ NAVIDAD",
    recipient: "Alguien especial",
    message: "Que esta Navidad te regale momentos bonitos, mucha paz y todo el cariño que mereces.",
    background: "bosque",
    theme: {
      primary: "#244536",
      background: "#dfe7d8",
      accent: "#b53c43",
      font: '"Georgia", "Times New Roman", serif',
      radius: "18px",
      spacing: "34px 26px 22px",
      border: "double",
      borderColor: "#a7bd9e",
      borderWidth: "8px",
    },
    decorations: [
      { id: "reno", label: "Reno", emoji: "🦌" },
      { id: "arbol", label: "Árbol", emoji: "🎄" },
      { id: "regalo", label: "Regalo", emoji: "🎁" },
      { id: "estrella", label: "Estrella", emoji: "⭐" },
      { id: "copo", label: "Copo de nieve", emoji: "❄️" },
    ],
    effect: { type: "snow", count: 48, colors: ["#ffffff", "#d9efff"], speed: 0.65 },
  },
  cumpleanos: {
    label: "FELIZ CUMPLEAÑOS",
    recipient: "Alguien especial",
    message: "¡Feliz cumpleaños! Espero que tu día esté lleno de alegría, sorpresas bonitas y mucho cariño.",
    background: "atardecer",
    theme: {
      primary: "#68434f",
      background: "#f0dfd2",
      accent: "#df775d",
      font: '"Trebuchet MS", "Segoe UI", sans-serif',
      radius: "12px",
      spacing: "30px 24px 20px",
      border: "dashed",
      borderColor: "#e4a783",
      borderWidth: "6px",
    },
    decorations: [
      { id: "globo", label: "Globo", emoji: "🎈" },
      { id: "pastel", label: "Pastel", emoji: "🎂" },
      { id: "confeti", label: "Confeti", emoji: "🎊" },
      { id: "vela", label: "Vela", emoji: "🕯️" },
      { id: "regalo", label: "Regalo", emoji: "🎁" },
    ],
    effect: { type: "confetti", count: 56, colors: ["#f2a64a", "#e76f8a", "#8d79bf", "#56a58e"], speed: 1.15 },
  },
  amor: {
    label: "CON TODO MI AMOR",
    recipient: "Mi amor",
    message: "Gracias por llenar mis días de alegría. Me encanta compartir la vida contigo.",
    background: "atardecer",
    theme: {
      primary: "#762f48",
      background: "#f0dfd2",
      accent: "#d45c78",
      font: '"Palatino Linotype", "Book Antiqua", Georgia, serif',
      radius: "28px",
      spacing: "36px 26px 24px",
      border: "solid",
      borderColor: "#e8a5ae",
      borderWidth: "7px",
    },
    decorations: [
      { id: "corazon", label: "Corazón", emoji: "💖" },
      { id: "rosa", label: "Rosa", emoji: "🌹" },
      { id: "carta", label: "Carta de amor", emoji: "💌" },
      { id: "cupido", label: "Flecha de amor", emoji: "💘" },
      { id: "brillo", label: "Brillo", emoji: "✨" },
    ],
    effect: { type: "hearts", count: 24, colors: ["#e989a2", "#f4b7c4", "#d97890"], speed: 0.7 },
  },
  mama: {
    label: "PARA MAMÁ",
    recipient: "Mamá",
    message: "Gracias por tu amor, tu paciencia y por estar siempre. Te quiero con todo mi corazón.",
    background: "crema",
    theme: {
      primary: "#665244",
      background: "#f5ecd9",
      accent: "#b96e82",
      font: '"Palatino Linotype", "Book Antiqua", Georgia, serif',
      radius: "22px",
      spacing: "34px 27px 22px",
      border: "solid",
      borderColor: "#d7b797",
      borderWidth: "7px",
    },
    decorations: [
      { id: "tulipan", label: "Tulipán", emoji: "🌷" },
      { id: "flor", label: "Flor", emoji: "🌼" },
      { id: "abrazo", label: "Abrazo", emoji: "🤗" },
      { id: "corazon", label: "Corazón", emoji: "💗" },
      { id: "mariposa", label: "Mariposa", emoji: "🦋" },
    ],
    effect: { type: "petals", count: 30, colors: ["#e8a8b6", "#f3c5bf", "#f0d7a2"], speed: 0.55 },
  },
  papa: {
    label: "PARA PAPÁ",
    recipient: "Papá",
    message: "Gracias por estar siempre ahí y por todo lo que haces por mí. Te quiero mucho.",
    background: "bosque",
    theme: {
      primary: "#29483d",
      background: "#dfe7d8",
      accent: "#b8874b",
      font: '"Trebuchet MS", "Segoe UI", sans-serif',
      radius: "8px",
      spacing: "30px 24px 19px",
      border: "solid",
      borderColor: "#a9b79a",
      borderWidth: "5px",
    },
    decorations: [
      { id: "sol", label: "Sol", emoji: "☀️" },
      { id: "trofeo", label: "Trofeo", emoji: "🏆" },
      { id: "herramienta", label: "Herramienta", emoji: "🔧" },
      { id: "estrella", label: "Estrella", emoji: "⭐" },
      { id: "corbata", label: "Corbata", emoji: "👔" },
    ],
    effect: { type: "sparkles", count: 22, colors: ["#f3d37b", "#d7e8d0", "#ffffff"], speed: 0.45 },
  },
  amistad: {
    label: "PARA UN GRAN AMIGO",
    recipient: "Mi persona favorita",
    message: "Gracias por tu amistad y por hacer que hasta los días normales sean especiales.",
    background: "cielo",
    theme: {
      primary: "#35565c",
      background: "#dce9e8",
      accent: "#4b9b91",
      font: '"Trebuchet MS", "Segoe UI", sans-serif',
      radius: "20px",
      spacing: "32px 25px 21px",
      border: "dashed",
      borderColor: "#91bdb4",
      borderWidth: "6px",
    },
    decorations: [
      { id: "arcoiris", label: "Arcoíris", emoji: "🌈" },
      { id: "amigos", label: "Amigos", emoji: "🫶" },
      { id: "estrella", label: "Estrella", emoji: "⭐" },
      { id: "cafe", label: "Café", emoji: "☕" },
      { id: "globo", label: "Globo", emoji: "🎈" },
    ],
    effect: { type: "bubbles", count: 28, colors: ["#8dc9c1", "#c2e6df", "#f7e3a8"], speed: 0.6 },
  },
  agradecimiento: {
    label: "GRACIAS DE CORAZÓN",
    recipient: "Alguien especial",
    message: "Quería darte las gracias por todo lo que haces. Significa mucho para mí.",
    background: "crema",
    theme: {
      primary: "#51483c",
      background: "#f5ecd9",
      accent: "#a78048",
      font: '"Georgia", "Times New Roman", serif',
      radius: "14px",
      spacing: "34px 25px 22px",
      border: "double",
      borderColor: "#d4bd91",
      borderWidth: "8px",
    },
    decorations: [
      { id: "manos", label: "Manos agradecidas", emoji: "🙏" },
      { id: "corazon", label: "Corazón", emoji: "💛" },
      { id: "flores", label: "Flores", emoji: "💐" },
      { id: "destello", label: "Destello", emoji: "✨" },
      { id: "sobre", label: "Sobre", emoji: "💌" },
    ],
    effect: { type: "petals", count: 22, colors: ["#e3bf79", "#e7a9a0", "#f4e3b2"], speed: 0.45 },
  },
  "porque-si": {
    label: "UN DETALLE PARA TI",
    recipient: "Alguien especial",
    message: "No hace falta una fecha especial para recordarte lo mucho que te quiero.",
    background: "atardecer",
    theme: {
      primary: "#4e5143",
      background: "#f0dfd2",
      accent: "#d27d64",
      font: '"Palatino Linotype", "Book Antiqua", Georgia, serif',
      radius: "24px",
      spacing: "35px 26px 22px",
      border: "solid",
      borderColor: "#e5b49b",
      borderWidth: "7px",
    },
    decorations: [
      { id: "flor", label: "Flor", emoji: "🌼" },
      { id: "mariposa", label: "Mariposa", emoji: "🦋" },
      { id: "regalo", label: "Regalo", emoji: "🎁" },
      { id: "sonrisa", label: "Sonrisa", emoji: "😊" },
      { id: "corazon", label: "Corazón", emoji: "💚" },
    ],
    effect: { type: "bubbles", count: 24, colors: ["#eeb69d", "#f4d2a7", "#d8c4e7"], speed: 0.5 },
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
const decorationPalette = document.querySelector("#decoration-palette");
const decorationStatus = document.querySelector("#decoration-status");
const clearDecorationsButton = document.querySelector("#clear-decorations");
const ambientCanvas = document.querySelector("#ambient-canvas");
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
let cardBuilder;

function readGiftFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const requestedFlowers = (params.get("flores") || "").split(",").filter(Boolean);
  const background = params.get("fondo");
  const requestedCategory = params.get("categoria");
  const hasPersonalization = ["flores", "fondo", "para", "mensaje", "de"].some((key) => params.has(key));
  const categoryId = Object.prototype.hasOwnProperty.call(CATEGORIES, requestedCategory)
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
    : categoryId ? CATEGORIES[categoryId].background : defaults.background;
  recipientInput.value = params.get("para") || recipientInput.value || defaults.recipient;
  messageInput.value = params.get("mensaje") || messageInput.value || defaults.message;
  senderInput.value = params.get("de") || defaults.sender;
  return categoryId;
}

function applyCategory(categoryId) {
  selectedCategory = categoryId;
  const category = CATEGORIES[categoryId];
  recipientInput.value = category.recipient;
  messageInput.value = category.message;
  senderInput.value = defaults.sender;
  selectedBackground = category.background;
  selectedCategoryLabel.textContent = category.label;
  categoryPreview.textContent = category.label;
  if (cardBuilder) cardBuilder.setCategory(categoryId);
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
  if (cardBuilder) cardBuilder.clear();
}

function categoryLabel() {
  return selectedCategory ? CATEGORIES[selectedCategory].label : "UN DETALLE PARA TI";
}

class CardBuilder {
  constructor(categoryId = null) {
    this.categoryId = null;
    this.decorations = [];
    this.particles = [];
    this.animationFrame = 0;
    this.context = ambientCanvas.getContext("2d");
    this.handleResize = () => this.resizeCanvas();

    window.addEventListener("resize", this.handleResize);
    card.addEventListener("dragover", (event) => event.preventDefault());
    card.addEventListener("drop", (event) => this.handleDrop(event));
    clearDecorationsButton.addEventListener("click", () => this.clearDecorations());
    this.resizeCanvas();
    if (categoryId) this.setCategory(categoryId);
  }

  setCategory(categoryId) {
    if (!Object.prototype.hasOwnProperty.call(CATEGORIES, categoryId)) {
      throw new RangeError(`Categoría desconocida: ${categoryId}`);
    }

    this.categoryId = categoryId;
    this.decorations = [];
    const category = CATEGORIES[categoryId];
    this.applyTheme(selectedBackground);
    this.renderPalette(category.decorations);
    this.renderDecorations();
    this.setEffect(category.effect);
  }

  applyTheme(backgroundId) {
    if (!this.categoryId) return;

    const theme = CATEGORIES[this.categoryId].theme;
    card.style.setProperty("--card-primary", theme.primary);
    card.style.setProperty("--card-bg", backgroundPresets[backgroundId] || theme.background);
    card.style.setProperty("--card-accent", theme.accent);
    card.style.setProperty("--card-font", theme.font);
    card.style.setProperty("--card-radius", theme.radius);
    card.style.setProperty("--card-space", theme.spacing);
    card.style.setProperty("--card-border-color", theme.borderColor);
    card.style.setProperty("--card-border-style", theme.border);
    card.style.setProperty("--card-border-width", theme.borderWidth);
  }

  renderPalette(stickers) {
    decorationPalette.replaceChildren();

    stickers.forEach((sticker) => {
      const button = document.createElement("button");
      const emoji = document.createElement("span");
      const label = document.createElement("span");

      button.className = "decoration-choice";
      button.type = "button";
      button.draggable = true;
      button.dataset.decoration = sticker.id;
      button.setAttribute("aria-label", `Añadir ${sticker.label} a la carta`);
      emoji.className = "decoration-emoji";
      emoji.setAttribute("aria-hidden", "true");
      emoji.textContent = sticker.emoji;
      label.className = "decoration-label";
      label.textContent = sticker.label;
      button.append(emoji, label);
      button.addEventListener("click", () => this.addDecoration(sticker.id));
      button.addEventListener("dragstart", (event) => {
        event.dataTransfer.setData("text/plain", sticker.id);
        event.dataTransfer.effectAllowed = "copy";
      });
      decorationPalette.append(button);
    });

    decorationStatus.textContent = "Haz clic para añadir un adorno o arrástralo sobre la carta.";
  }

  addDecoration(stickerId, x, y) {
    const sticker = this.getSticker(stickerId);
    if (!sticker) {
      decorationStatus.textContent = "No se pudo añadir ese adorno.";
      return;
    }

    const index = this.decorations.length;
    this.decorations.push({
      id: stickerId,
      x: typeof x === "number" ? this.clampPosition(x) : 0.2 + ((index % 4) * 0.2),
      y: typeof y === "number" ? this.clampPosition(y) : 0.22 + ((index % 3) * 0.2),
    });
    this.renderDecorations();
    decorationStatus.textContent = `Se añadió ${sticker.label}. Arrástralo para cambiarlo de lugar.`;
  }

  getSticker(stickerId) {
    const category = this.categoryId && CATEGORIES[this.categoryId];
    return category && category.decorations.find((sticker) => sticker.id === stickerId);
  }

  handleDrop(event) {
    event.preventDefault();
    const stickerId = event.dataTransfer.getData("text/plain");
    const rect = card.getBoundingClientRect();
    this.addDecoration(stickerId, (event.clientX - rect.left) / rect.width, (event.clientY - rect.top) / rect.height);
  }

  renderDecorations() {
    card.querySelectorAll(".placed-decoration").forEach((element) => element.remove());

    this.decorations.forEach((decoration, index) => {
      const sticker = this.getSticker(decoration.id);
      if (!sticker) return;

      const button = document.createElement("button");
      button.className = "placed-decoration";
      button.type = "button";
      button.textContent = sticker.emoji;
      button.style.left = `${decoration.x * 100}%`;
      button.style.top = `${decoration.y * 100}%`;
      button.setAttribute("aria-label", `${sticker.label}. Usa las flechas para moverlo.`);
      button.title = `${sticker.label} · arrastra para mover`;
      button.dataset.decorationIndex = String(index);
      button.addEventListener("pointerdown", (event) => this.startDragging(event, button, index));
      button.addEventListener("keydown", (event) => this.moveWithKeyboard(event, index));
      card.append(button);
    });

    clearDecorationsButton.disabled = this.decorations.length === 0;
  }

  startDragging(event, button, index) {
    if (event.button !== 0) return;
    event.preventDefault();
    button.setPointerCapture(event.pointerId);

    const move = (pointerEvent) => {
      const rect = card.getBoundingClientRect();
      this.decorations[index].x = this.clampPosition((pointerEvent.clientX - rect.left) / rect.width);
      this.decorations[index].y = this.clampPosition((pointerEvent.clientY - rect.top) / rect.height);
      button.style.left = `${this.decorations[index].x * 100}%`;
      button.style.top = `${this.decorations[index].y * 100}%`;
    };
    const finish = () => {
      button.removeEventListener("pointermove", move);
      button.removeEventListener("pointerup", finish);
      button.removeEventListener("pointercancel", finish);
    };

    button.addEventListener("pointermove", move);
    button.addEventListener("pointerup", finish);
    button.addEventListener("pointercancel", finish);
  }

  moveWithKeyboard(event, index) {
    const moves = {
      ArrowLeft: [-0.025, 0],
      ArrowRight: [0.025, 0],
      ArrowUp: [0, -0.025],
      ArrowDown: [0, 0.025],
    };
    const movement = moves[event.key];
    if (!movement) return;

    event.preventDefault();
    const decoration = this.decorations[index];
    decoration.x = this.clampPosition(decoration.x + movement[0]);
    decoration.y = this.clampPosition(decoration.y + movement[1]);
    const button = card.querySelector(`[data-decoration-index="${index}"]`);
    button.style.left = `${decoration.x * 100}%`;
    button.style.top = `${decoration.y * 100}%`;
  }

  clearDecorations() {
    this.decorations = [];
    this.renderDecorations();
    decorationStatus.textContent = "Se quitaron los adornos de la carta.";
  }

  clear() {
    this.decorations = [];
    this.renderDecorations();
    this.setEffect(null);
  }

  getDecorations() {
    return this.decorations.map((decoration) => ({ ...decoration }));
  }

  clampPosition(value) {
    return Math.max(0.06, Math.min(0.94, value));
  }

  resizeCanvas() {
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    ambientCanvas.width = Math.round(window.innerWidth * pixelRatio);
    ambientCanvas.height = Math.round(window.innerHeight * pixelRatio);
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    if (this.context) this.context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }

  setEffect(effect) {
    if (this.animationFrame) window.cancelAnimationFrame(this.animationFrame);
    this.animationFrame = 0;
    this.particles = [];

    if (this.context) this.context.clearRect(0, 0, this.width, this.height);
    if (!effect) return;
    if (!this.context) {
      decorationStatus.textContent = "El navegador no pudo iniciar el efecto ambiental.";
      return;
    }

    this.effect = effect;
    this.particles = Array.from({ length: effect.count }, () => this.createParticle());
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.drawParticles(false);
    if (!reduceMotion) this.animationFrame = window.requestAnimationFrame(() => this.animate());
  }

  createParticle() {
    return {
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      size: 3 + Math.random() * 8,
      speed: this.effect.speed * (0.55 + Math.random()),
      drift: Math.random() * 0.7 - 0.35,
      rotation: Math.random() * Math.PI * 2,
      spin: Math.random() * 0.04 - 0.02,
      color: this.effect.colors[Math.floor(Math.random() * this.effect.colors.length)],
      opacity: 0.35 + Math.random() * 0.55,
    };
  }

  animate() {
    this.drawParticles(true);
    this.animationFrame = window.requestAnimationFrame(() => this.animate());
  }

  drawParticles(advance) {
    const context = this.context;
    context.clearRect(0, 0, this.width, this.height);

    this.particles.forEach((particle) => {
      if (advance) {
        particle.y += particle.speed;
        particle.x += particle.drift + Math.sin(particle.rotation) * 0.25;
        particle.rotation += particle.spin;
        if (particle.y > this.height + particle.size) {
          particle.y = -particle.size;
          particle.x = Math.random() * this.width;
        }
        if (particle.x < -particle.size) particle.x = this.width + particle.size;
        if (particle.x > this.width + particle.size) particle.x = -particle.size;
      }

      context.save();
      context.globalAlpha = particle.opacity;
      context.fillStyle = particle.color;
      context.translate(particle.x, particle.y);
      context.rotate(particle.rotation);

      if (this.effect.type === "confetti") {
        context.fillRect(-particle.size / 2, -particle.size, particle.size, particle.size * 1.8);
      } else if (this.effect.type === "hearts") {
        context.font = `${particle.size * 2}px Georgia, serif`;
        context.fillText("♥", -particle.size, particle.size / 2);
      } else if (this.effect.type === "petals") {
        context.beginPath();
        context.ellipse(0, 0, particle.size * 0.55, particle.size, 0, 0, Math.PI * 2);
        context.fill();
      } else if (this.effect.type === "sparkles") {
        context.font = `${particle.size * 1.6}px Georgia, serif`;
        context.fillText("✦", -particle.size / 2, particle.size / 2);
      } else if (this.effect.type === "bubbles") {
        context.beginPath();
        context.arc(0, 0, particle.size, 0, Math.PI * 2);
        context.strokeStyle = particle.color;
        context.lineWidth = 1.5;
        context.stroke();
      } else {
        context.beginPath();
        context.arc(0, 0, particle.size * 0.45, 0, Math.PI * 2);
        context.fill();
      }

      context.restore();
    });
  }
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
  if (cardBuilder) cardBuilder.applyTheme(selectedBackground);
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
  const category = CATEGORIES[selectedCategory];
  const theme = category.theme;
  const recipient = escapeHtml(inputValue(recipientInput, defaults.recipient));
  const message = escapeHtml(inputValue(messageInput, "Con todo mi cariño."));
  const sender = escapeHtml(inputValue(senderInput, defaults.sender));
  const occasion = escapeHtml(category.label);
  const themeStyles = [
    `--card-primary:${theme.primary}`,
    `--card-bg:${background}`,
    `--card-accent:${theme.accent}`,
    `--card-font:${theme.font}`,
    `--card-radius:${theme.radius}`,
    `--card-space:${theme.spacing}`,
    `--card-border-color:${theme.borderColor}`,
    `--card-border-style:${theme.border}`,
    `--card-border-width:${theme.borderWidth}`,
  ].map(escapeHtml).join(";");
  const flowers = selectedFlowers.map((flowerId) =>
    `<span class="bouquet-bloom">${new XMLSerializer().serializeToString(createFlowerSvg(flowerId))}</span>`
  ).join("");
  const photos = selectedPhotos.map((photo, index) =>
    `<img src="${escapeHtml(photo.dataUrl)}" alt="Recuerdo ${index + 1}">`
  ).join("");
  const decorations = cardBuilder.getDecorations().map((decoration) => {
    const sticker = category.decorations.find((item) => item.id === decoration.id);
    if (!sticker) return "";
    return `<span class="sticker" style="left:${decoration.x * 100}%;top:${decoration.y * 100}%">${escapeHtml(sticker.emoji)}</span>`;
  }).join("");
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
    main { --card-primary: ${theme.primary}; --card-bg: ${background}; --card-accent: ${theme.accent}; --card-font: ${theme.font}; --card-radius: ${theme.radius}; --card-space: ${theme.spacing}; --card-border-color: ${theme.borderColor}; --card-border-style: ${theme.border}; --card-border-width: ${theme.borderWidth}; position: relative; width: min(100%, 520px); min-height: 460px; display: flex; flex-direction: column; justify-content: space-between; overflow: hidden; padding: var(--card-space); border: var(--card-border-width) var(--card-border-style) var(--card-border-color); border-radius: var(--card-radius); background: radial-gradient(ellipse at 50% 30%, rgba(255,255,255,.6), transparent 60%), var(--card-bg); box-shadow: 0 16px 45px rgba(58,65,48,.15); color: var(--card-primary); font-family: var(--card-font); text-align: center; }
    .content { position: relative; z-index: 1; width: 100%; margin: auto; }
    .kicker { color: var(--card-accent); font: 700 11px var(--card-font); letter-spacing: .2em; }
    .bouquet { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 0 3px; margin: 24px auto 8px; }
    .bouquet-bloom { display: grid; width: 68px; height: 68px; place-items: center; }
    .flower-illustration { display: block; width: 100%; height: 100%; overflow: visible; }
    .caption { color: var(--card-primary); font-style: italic; }
    .rule { margin: 28px 0 21px; color: var(--card-accent); }
    .for { margin: 0 0 7px; color: var(--card-primary); font-size: 13px; }
    h1 { margin: 0; color: var(--card-primary); font-size: clamp(30px, 8vw, 42px); overflow-wrap: anywhere; }
    .message { margin: 18px auto 25px; color: var(--card-primary); font-size: 19px; line-height: 1.6; overflow-wrap: anywhere; white-space: pre-wrap; }
    .photos { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin: 18px 0; }
    .photos img { width: min(45%, 190px); max-height: 180px; border: 4px solid rgba(255,255,255,.8); border-radius: 9px; object-fit: cover; }
    .signoff { margin: 0 0 5px; color: var(--card-primary); font-size: 13px; }
    .sender { margin: 0; color: var(--card-accent); font-size: 22px; font-style: italic; overflow-wrap: anywhere; }
    .heart { margin: 14px 0 0; color: var(--card-accent); font-size: 22px; }
    .sticker { position: absolute; z-index: 2; display: grid; width: 48px; height: 48px; place-items: center; border: 1px solid rgba(255,255,255,.75); border-radius: 50%; background: rgba(255,255,255,.58); box-shadow: 0 3px 10px rgba(50,55,45,.14); font: 28px sans-serif; transform: translate(-50%,-50%); }
  </style>
</head>
<body>
  <main style="${themeStyles}">
    <div class="content">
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
    </div>
    ${decorations}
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
      await navigator.share({ files: [file], title: CATEGORIES[selectedCategory].label, text: message });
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
cardBuilder = new CardBuilder(initialCategory);
renderFlowerChoices();
updateSelectedOptions();
updatePhotoViews();
if (initialCategory) {
  categoryPicker.hidden = true;
  creatorLayout.hidden = false;
  goToStep(1);
}
