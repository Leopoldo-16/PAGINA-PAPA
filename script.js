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
    elementoCentral: { tipo: "motivos" },
    tituloSelector: "Elige de 3 a 10 detalles navideños",
    ayudaSelector: "Escoge tus adornos favoritos para decorar la carta",
    opcionesVisuales: [
      { id: "reno", label: "Reno", emoji: "🦌" },
      { id: "arbol", label: "Árbol", emoji: "🎄" },
      { id: "regalo", label: "Regalo", emoji: "🎁" },
      { id: "estrella", label: "Estrella", emoji: "⭐" },
      { id: "copo", label: "Copo de nieve", emoji: "❄️" },
      { id: "campana", label: "Campana", emoji: "🔔" },
      { id: "baston", label: "Bastón dulce", emoji: "🍬" },
      { id: "corona", label: "Corona", emoji: "🌿" },
      { id: "calcetin", label: "Calcetín", emoji: "🧦" },
      { id: "vela", label: "Vela", emoji: "🕯️" },
    ],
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
    bordeDecorativo: { motivo: "pino", primario: "#416b4d", acento: "#bf3646" },
    efectoParticulas: "nieve",
  },
  cumpleanos: {
    label: "FELIZ CUMPLEAÑOS",
    recipient: "Alguien especial",
    message: "¡Feliz cumpleaños! Espero que tu día esté lleno de alegría, sorpresas bonitas y mucho cariño.",
    background: "atardecer",
    elementoCentral: { tipo: "motivos" },
    tituloSelector: "Elige de 3 a 10 detalles de cumpleaños",
    ayudaSelector: "Combina globos, dulces y adornos de fiesta",
    opcionesVisuales: [
      { id: "globo", label: "Globo", emoji: "🎈" },
      { id: "pastel", label: "Pastel", emoji: "🎂" },
      { id: "confeti", label: "Confeti", emoji: "🎊" },
      { id: "vela", label: "Vela", emoji: "🕯️" },
      { id: "regalo", label: "Regalo", emoji: "🎁" },
      { id: "gorro", label: "Gorro de fiesta", emoji: "🥳" },
      { id: "cupcake", label: "Cupcake", emoji: "🧁" },
      { id: "serpentina", label: "Serpentina", emoji: "🎉" },
      { id: "estrella", label: "Estrella", emoji: "⭐" },
      { id: "trompeta", label: "Trompeta", emoji: "🎺" },
    ],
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
    bordeDecorativo: { motivo: "banderines", primario: "#d76564", acento: "#e5aa3c" },
    efectoParticulas: "confeti",
  },
  amor: {
    label: "CON TODO MI AMOR",
    recipient: "Mi amor",
    message: "Gracias por llenar mis días de alegría. Me encanta compartir la vida contigo.",
    background: "atardecer",
    elementoCentral: { tipo: "motivos" },
    tituloSelector: "Elige de 3 a 10 detalles de amor",
    ayudaSelector: "Combina corazones, rosas y otros símbolos románticos",
    opcionesVisuales: [
      { id: "corazon", label: "Corazón", emoji: "💖" },
      { id: "rosa", label: "Rosa", emoji: "🌹" },
      { id: "carta", label: "Carta de amor", emoji: "💌" },
      { id: "cupido", label: "Flecha de amor", emoji: "💘" },
      { id: "brillo", label: "Brillo", emoji: "✨" },
      { id: "beso", label: "Beso", emoji: "💋" },
      { id: "pareja", label: "Pareja", emoji: "💑" },
      { id: "anillo", label: "Anillo", emoji: "💍" },
      { id: "abrazo", label: "Abrazo", emoji: "🫂" },
      { id: "ramo", label: "Ramo", emoji: "💐" },
    ],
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
    bordeDecorativo: { motivo: "filigrana", primario: "#b94f70", acento: "#d8aa62" },
    efectoParticulas: "petalos-viento",
  },
  mama: {
    label: "PARA MAMÁ",
    recipient: "Mamá",
    message: "Gracias por tu amor, tu paciencia y por estar siempre. Te quiero con todo mi corazón.",
    background: "crema",
    elementoCentral: { tipo: "ramo" },
    tituloSelector: "Elige de 3 a 10 flores",
    ayudaSelector: "Selecciona tus favoritas para armar el ramo",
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
    bordeDecorativo: { motivo: "peonia", primario: "#d28491", acento: "#e8c1ad" },
    efectoParticulas: "petalos",
  },
  papa: {
    label: "PARA PAPÁ",
    recipient: "Papá",
    message: "Gracias por estar siempre ahí y por todo lo que haces por mí. Te quiero mucho.",
    background: "bosque",
    elementoCentral: { tipo: "motivos" },
    tituloSelector: "Elige de 3 a 10 detalles para papá",
    ayudaSelector: "Escoge símbolos de sus gustos y momentos favoritos",
    opcionesVisuales: [
      { id: "sol", label: "Sol", emoji: "☀️" },
      { id: "trofeo", label: "Trofeo", emoji: "🏆" },
      { id: "herramienta", label: "Herramienta", emoji: "🔧" },
      { id: "estrella", label: "Estrella", emoji: "⭐" },
      { id: "corbata", label: "Corbata", emoji: "👔" },
      { id: "medalla", label: "Medalla", emoji: "🏅" },
      { id: "pelota", label: "Pelota", emoji: "⚽" },
      { id: "bicicleta", label: "Bicicleta", emoji: "🚲" },
      { id: "taza", label: "Taza", emoji: "☕" },
      { id: "bigote", label: "Bigote", emoji: "🥸" },
    ],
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
    bordeDecorativo: { motivo: "hojas", primario: "#44664e", acento: "#c79a4a" },
    efectoParticulas: "hojas-otono",
  },
  amistad: {
    label: "PARA UN GRAN AMIGO",
    recipient: "Mi persona favorita",
    message: "Gracias por tu amistad y por hacer que hasta los días normales sean especiales.",
    background: "cielo",
    elementoCentral: { tipo: "motivos" },
    tituloSelector: "Elige de 3 a 10 detalles de amistad",
    ayudaSelector: "Añade símbolos alegres para celebrar su amistad",
    opcionesVisuales: [
      { id: "arcoiris", label: "Arcoíris", emoji: "🌈" },
      { id: "amigos", label: "Amigos", emoji: "🫶" },
      { id: "estrella", label: "Estrella", emoji: "⭐" },
      { id: "cafe", label: "Café", emoji: "☕" },
      { id: "globo", label: "Globo", emoji: "🎈" },
      { id: "rompecabezas", label: "Rompecabezas", emoji: "🧩" },
      { id: "sonrisa", label: "Sonrisa", emoji: "😊" },
      { id: "apreton", label: "Apretón de manos", emoji: "🤝" },
      { id: "confeti", label: "Confeti", emoji: "🎉" },
      { id: "corazon", label: "Corazón", emoji: "💛" },
    ],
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
    bordeDecorativo: { motivo: "estrellas", primario: "#548c98", acento: "#e4b75e" },
    efectoParticulas: "estrellas",
  },
  agradecimiento: {
    label: "GRACIAS DE CORAZÓN",
    recipient: "Alguien especial",
    message: "Quería darte las gracias por todo lo que haces. Significa mucho para mí.",
    background: "crema",
    elementoCentral: { tipo: "motivos" },
    tituloSelector: "Elige de 3 a 10 detalles de agradecimiento",
    ayudaSelector: "Escoge pequeños símbolos para decir gracias",
    opcionesVisuales: [
      { id: "manos", label: "Manos agradecidas", emoji: "🙏" },
      { id: "corazon", label: "Corazón", emoji: "💛" },
      { id: "flores", label: "Flores", emoji: "💐" },
      { id: "destello", label: "Destello", emoji: "✨" },
      { id: "sobre", label: "Sobre", emoji: "💌" },
      { id: "laurel", label: "Laurel", emoji: "🌿" },
      { id: "cinta", label: "Cinta", emoji: "🎗️" },
      { id: "regalo", label: "Regalo", emoji: "🎁" },
      { id: "hoja", label: "Hoja", emoji: "🍃" },
      { id: "estrella", label: "Estrella", emoji: "⭐" },
    ],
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
    bordeDecorativo: { motivo: "laurel", primario: "#a17c3d", acento: "#d5b66e" },
    efectoParticulas: "hojas-doradas",
  },
  "porque-si": {
    label: "UN DETALLE PARA TI",
    recipient: "Alguien especial",
    message: "No hace falta una fecha especial para recordarte lo mucho que te quiero.",
    background: "atardecer",
    elementoCentral: { tipo: "motivos" },
    tituloSelector: "Elige de 3 a 10 detalles",
    ayudaSelector: "Decora la carta con lo que más le gustaría",
    opcionesVisuales: [
      { id: "flor", label: "Flor", emoji: "🌼" },
      { id: "mariposa", label: "Mariposa", emoji: "🦋" },
      { id: "regalo", label: "Regalo", emoji: "🎁" },
      { id: "sonrisa", label: "Sonrisa", emoji: "😊" },
      { id: "corazon", label: "Corazón", emoji: "💚" },
      { id: "sol", label: "Sol", emoji: "☀️" },
      { id: "arcoiris", label: "Arcoíris", emoji: "🌈" },
      { id: "globo", label: "Globo", emoji: "🎈" },
      { id: "brillo", label: "Brillo", emoji: "✨" },
      { id: "trebol", label: "Trébol", emoji: "🍀" },
    ],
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
    bordeDecorativo: { motivo: "minimal", primario: "#b77e66", acento: "#ddc6a9" },
    efectoParticulas: "brillos",
  },
};

const BORDER_MOTIFS = {
  pino: [
    { tag: "path", attrs: { d: "M8 112 C30 85 51 49 103 10", fill: "none", stroke: "$primary", "stroke-width": "5", "stroke-linecap": "round" } },
    { tag: "path", attrs: { d: "M31 83 L12 76 M34 80 L18 92 M50 62 L31 55 M53 59 L39 73 M70 39 L52 32 M72 37 L61 51 M89 22 L77 15 M91 20 L83 33", fill: "none", stroke: "$primary", "stroke-width": "3.5", "stroke-linecap": "round" } },
    { tag: "circle", attrs: { cx: "91", cy: "46", r: "5", fill: "$accent" } },
    { tag: "circle", attrs: { cx: "101", cy: "39", r: "4", fill: "$accent" } },
    { tag: "circle", attrs: { cx: "84", cy: "37", r: "4", fill: "$accent" } },
  ],
  banderines: [
    { tag: "path", attrs: { d: "M8 20 Q55 58 110 18", fill: "none", stroke: "$primary", "stroke-width": "3" } },
    { tag: "path", attrs: { d: "M25 35 L18 57 L38 48 Z M51 48 L47 70 L65 58 Z M79 43 L80 65 L95 49 Z", fill: "$accent", stroke: "$primary", "stroke-width": "1.5" } },
    { tag: "ellipse", attrs: { cx: "94", cy: "84", rx: "12", ry: "16", fill: "none", stroke: "$primary", "stroke-width": "3" } },
    { tag: "path", attrs: { d: "M94 100 Q91 109 96 114", fill: "none", stroke: "$primary", "stroke-width": "2" } },
  ],
  filigrana: [
    { tag: "path", attrs: { d: "M8 111 C34 88 17 64 43 54 C69 44 45 24 72 12 C86 6 101 14 99 27 C97 38 81 39 78 29", fill: "none", stroke: "$primary", "stroke-width": "3", "stroke-linecap": "round" } },
    { tag: "path", attrs: { d: "M25 94 C17 83 11 84 9 88 C8 94 17 99 25 94 M46 62 C35 53 29 57 30 63 C32 69 40 69 46 62 M72 39 C65 28 57 31 58 37 C60 43 67 44 72 39", fill: "$accent", stroke: "$primary", "stroke-width": "1.4" } },
    { tag: "circle", attrs: { cx: "97", cy: "20", r: "5", fill: "$accent" } },
  ],
  peonia: [
    { tag: "path", attrs: { d: "M12 108 Q33 79 53 69 M53 69 Q65 39 95 14", fill: "none", stroke: "$primary", "stroke-width": "3.5", "stroke-linecap": "round" } },
    { tag: "ellipse", attrs: { cx: "47", cy: "48", rx: "10", ry: "19", transform: "rotate(-42 47 48)", fill: "$accent", stroke: "$primary", "stroke-width": "1.4" } },
    { tag: "ellipse", attrs: { cx: "65", cy: "34", rx: "9", ry: "18", transform: "rotate(38 65 34)", fill: "$accent", stroke: "$primary", "stroke-width": "1.4" } },
    { tag: "path", attrs: { d: "M17 79 C4 63 18 48 30 57 C42 45 55 60 43 73 C39 88 22 91 17 79 Z M31 60 C28 53 22 55 23 62 M43 72 C51 67 49 60 43 60", fill: "none", stroke: "$primary", "stroke-width": "2" } },
    { tag: "circle", attrs: { cx: "31", cy: "70", r: "4", fill: "$accent" } },
  ],
  hojas: [
    { tag: "path", attrs: { d: "M8 111 Q48 70 105 13", fill: "none", stroke: "$primary", "stroke-width": "3.5", "stroke-linecap": "round" } },
    { tag: "path", attrs: { d: "M25 94 C8 91 7 78 11 73 C24 73 32 80 25 94 Z M43 76 C28 69 31 57 37 53 C49 57 52 67 43 76 Z M62 57 C48 48 53 37 60 34 C71 40 72 49 62 57 Z M82 36 C71 26 78 16 86 15 C95 23 93 31 82 36 Z", fill: "$accent", stroke: "$primary", "stroke-width": "1.5" } },
  ],
  estrellas: [
    { tag: "path", attrs: { d: "M8 108 C34 83 44 44 105 16 C86 47 86 72 106 88", fill: "none", stroke: "$primary", "stroke-width": "3", "stroke-linecap": "round" } },
    { tag: "path", attrs: { d: "M33 53 L37 63 L48 64 L40 71 L42 82 L33 76 L24 82 L26 71 L18 64 L29 63 Z M78 20 L81 27 L89 28 L83 33 L85 41 L78 36 L71 41 L73 33 L67 28 L75 27 Z", fill: "$accent", stroke: "$primary", "stroke-width": "1.4" } },
    { tag: "path", attrs: { d: "M43 100 Q57 83 70 100 Q83 117 96 99", fill: "none", stroke: "$primary", "stroke-width": "3" } },
  ],
  laurel: [
    { tag: "path", attrs: { d: "M9 110 Q53 79 104 13", fill: "none", stroke: "$primary", "stroke-width": "3", "stroke-linecap": "round" } },
    { tag: "path", attrs: { d: "M24 96 C10 96 7 87 10 81 C21 78 29 85 24 96 Z M39 82 C26 78 25 68 30 63 C42 64 47 73 39 82 Z M54 65 C42 59 44 49 50 45 C61 48 64 56 54 65 Z M70 47 C60 39 64 30 71 27 C81 32 82 40 70 47 Z M85 29 C78 21 82 13 89 11 C98 16 97 23 85 29 Z", fill: "$accent", stroke: "$primary", "stroke-width": "1.4" } },
  ],
  minimal: [
    { tag: "path", attrs: { d: "M10 58 V16 H52 M10 36 L30 16 M62 16 H108 V58 M108 66 V108 H66 M58 108 H16 V66", fill: "none", stroke: "$primary", "stroke-width": "2.5", "stroke-linecap": "round" } },
    { tag: "path", attrs: { d: "M30 43 L34 51 L43 52 L36 58 L38 67 L30 62 L22 67 L24 58 L17 52 L26 51 Z M88 77 L91 83 L98 84 L93 89 L94 96 L88 92 L82 96 L83 89 L78 84 L85 83 Z", fill: "$accent" } },
  ],
};

const PARTICLE_TYPES = {
  nieve: { emojis: ["❄", "❅", "❆"], cantidad: 34, velocidad: 0.55, tamanoMin: 9, tamanoMax: 16, balanceo: 0.12, brisa: 0.03 },
  confeti: { emojis: ["🎉", "🎊", "✦", "●"], cantidad: 38, velocidad: 1.15, tamanoMin: 10, tamanoMax: 17, balanceo: 0.42, brisa: 0.08 },
  "petalos-viento": { emojis: ["🌸", "🌺", "✿"], cantidad: 22, velocidad: 0.48, tamanoMin: 12, tamanoMax: 20, balanceo: 1.05, brisa: 0.38 },
  petalos: { emojis: ["🌷", "🌸", "❀"], cantidad: 24, velocidad: 0.4, tamanoMin: 11, tamanoMax: 18, balanceo: 0.58, brisa: 0.12 },
  "hojas-otono": { emojis: ["🍂", "🍁", "🍃"], cantidad: 25, velocidad: 0.62, tamanoMin: 13, tamanoMax: 20, balanceo: 0.78, brisa: 0.2 },
  estrellas: { emojis: ["✦", "✧", "⭐"], cantidad: 24, velocidad: 0.43, tamanoMin: 10, tamanoMax: 17, balanceo: 0.35, brisa: 0.08 },
  "hojas-doradas": { emojis: ["🍂", "🍃", "✧"], cantidad: 22, velocidad: 0.42, tamanoMin: 12, tamanoMax: 18, balanceo: 0.48, brisa: 0.1 },
  brillos: { emojis: ["✦", "✧", "✴"], cantidad: 20, velocidad: 0.32, tamanoMin: 8, tamanoMax: 14, balanceo: 0.22, brisa: 0.04 },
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
const visualGrid = document.querySelector("#visual-grid");
const visualCount = document.querySelector("#visual-count");
const visualStatus = document.querySelector("#visual-status");
const visualLegend = document.querySelector("#visual-legend");
const visualHint = document.querySelector("#visual-hint");
const categoryMotifs = document.querySelector("#category-motifs");
const cardScene = document.querySelector("#card-scene");
const previewOpenButton = document.querySelector("#preview-open-card");
const previewOpenStatus = document.querySelector("#preview-open-status");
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
const photoInput = document.querySelector("#photo-input");
const photoCount = document.querySelector("#photo-count");
const photoList = document.querySelector("#photo-list");
const photoStatus = document.querySelector("#photo-status");
const memoryPhotos = document.querySelector("#memory-photos");
const shareStatus = document.querySelector("#share-status");
const stepCount = document.querySelector("#step-count");

let selectedFlowers = defaults.flowers.slice();
let selectedMotifs = [];
let selectedBackground = defaults.background;
let selectedPhotos = [];
let currentStep = 1;
let selectedCategory = null;
let cardBuilder;

function readGiftFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const requestedFlowers = (params.get("flores") || "").split(",").filter(Boolean);
  const requestedMotifs = (params.get("motivos") || "").split(",").filter(Boolean);
  const background = params.get("fondo");
  const requestedCategory = params.get("categoria");
  const hasPersonalization = ["flores", "motivos", "fondo", "para", "mensaje", "de"].some((key) => params.has(key));
  const categoryId = Object.prototype.hasOwnProperty.call(CATEGORIES, requestedCategory)
    ? requestedCategory
    : hasPersonalization ? "papa" : null;
  const category = categoryId ? CATEGORIES[categoryId] : null;

  const validFlowers = [...new Set(requestedFlowers)].filter((flower) =>
    Object.prototype.hasOwnProperty.call(flowerPresets, flower)
  );
  selectedFlowers = category?.elementoCentral.tipo === "ramo" && validFlowers.length >= 3 && validFlowers.length <= 10
    ? validFlowers
    : defaults.flowers.slice();
  const validMotifs = category?.opcionesVisuales
    ? [...new Set(requestedMotifs)].filter((motif) => category.opcionesVisuales.some((option) => option.id === motif))
    : [];
  selectedMotifs = validMotifs.length >= 3 && validMotifs.length <= 10
    ? validMotifs
    : category?.opcionesVisuales ? category.opcionesVisuales.slice(0, 3).map((option) => option.id) : [];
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
  selectedMotifs = CATEGORIES[categoryId].opcionesVisuales
    ? CATEGORIES[categoryId].opcionesVisuales.slice(0, 3).map((option) => option.id)
    : [];
  selectedPhotos = [];
  photoInput.value = "";
  photoStatus.textContent = "";
  shareStatus.textContent = "";
  visualStatus.textContent = "";
  renderVisualChoices();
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

function createBorderSvg(borderConfig) {
  const svg = createSvgElement("svg", {
    viewBox: "0 0 120 120",
    class: "border-ornament-svg",
    "aria-hidden": "true",
    focusable: "false",
  });
  const motif = BORDER_MOTIFS[borderConfig.motivo];
  if (!motif) throw new RangeError(`Motivo decorativo desconocido: ${borderConfig.motivo}`);

  motif.forEach(({ tag, attrs }) => {
    const attributes = Object.fromEntries(Object.entries(attrs).map(([name, value]) => {
      if (value === "$primary") return [name, borderConfig.primario];
      if (value === "$accent") return [name, borderConfig.acento];
      return [name, value];
    }));
    svg.append(createSvgElement(tag, attributes));
  });

  return svg;
}

function iniciarEfectoParticulas(tipo, contenedor) {
  const config = PARTICLE_TYPES[tipo];
  if (!config) throw new RangeError(`Tipo de partículas desconocido: ${tipo}`);

  const canvas = document.createElement("canvas");
  canvas.className = "card-particle-canvas";
  canvas.setAttribute("aria-hidden", "true");
  contenedor.append(canvas);

  const context = canvas.getContext("2d");
  if (!context) {
    canvas.remove();
    decorationStatus.textContent = "Este navegador no permite mostrar las partículas.";
    return () => {};
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let animationFrame = 0;
  let disposed = false;
  let particles = [];

  function createParticle() {
    return {
      x: Math.random() * width,
      y: Math.random() * height,
      emoji: config.emojis[Math.floor(Math.random() * config.emojis.length)],
      size: config.tamanoMin + Math.random() * (config.tamanoMax - config.tamanoMin),
      speed: config.velocidad * (0.65 + Math.random() * 0.7),
      phase: Math.random() * Math.PI * 2,
      sway: config.balanceo * (0.6 + Math.random() * 0.8),
      breeze: config.brisa * (0.6 + Math.random() * 0.8),
      rotation: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.025,
      opacity: 0.55 + Math.random() * 0.4,
    };
  }

  function draw(advance) {
    context.clearRect(0, 0, width, height);

    particles.forEach((particle) => {
      if (advance) {
        particle.y += particle.speed;
        particle.phase += 0.018;
        particle.x += particle.breeze + Math.sin(particle.phase) * particle.sway;
        particle.rotation += particle.spin;

        if (particle.y > height + particle.size) {
          particle.y = -particle.size;
          particle.x = Math.random() * width;
        }
        if (particle.x < -particle.size) particle.x = width + particle.size;
        if (particle.x > width + particle.size) particle.x = -particle.size;
      }

      context.save();
      context.globalAlpha = particle.opacity;
      context.font = `${particle.size}px "Apple Color Emoji", "Segoe UI Emoji", sans-serif`;
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.translate(particle.x, particle.y);
      context.rotate(particle.rotation);
      context.fillText(particle.emoji, 0, 0);
      context.restore();
    });
  }

  function animate() {
    if (disposed || !contenedor.isConnected) return;
    draw(true);
    if (!reduceMotion) animationFrame = window.requestAnimationFrame(animate);
  }

  function resize() {
    const bounds = contenedor.getBoundingClientRect();
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    width = bounds.width;
    height = bounds.height;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

    if (width > 0 && height > 0 && particles.length === 0) {
      particles = Array.from({ length: config.cantidad }, createParticle);
      draw(false);
      if (!reduceMotion && !animationFrame) animationFrame = window.requestAnimationFrame(animate);
    } else if (reduceMotion) {
      draw(false);
    }
  }

  const resizeObserver = typeof ResizeObserver === "function"
    ? new ResizeObserver(resize)
    : null;
  if (resizeObserver) {
    resizeObserver.observe(contenedor);
  } else {
    window.addEventListener("resize", resize);
  }

  resize();

  return () => {
    disposed = true;
    if (animationFrame) window.cancelAnimationFrame(animationFrame);
    if (resizeObserver) {
      resizeObserver.disconnect();
    } else {
      window.removeEventListener("resize", resize);
    }
    canvas.remove();
  };
}

class CardBuilder {
  constructor(categoryId = null) {
    this.categoryId = null;
    this.decorations = [];
    this.stopParticleEffect = null;

    card.addEventListener("dragover", (event) => event.preventDefault());
    card.addEventListener("drop", (event) => this.handleDrop(event));
    clearDecorationsButton.addEventListener("click", () => this.clearDecorations());
    if (categoryId) this.setCategory(categoryId);
  }

  setCategory(categoryId) {
    if (!Object.prototype.hasOwnProperty.call(CATEGORIES, categoryId)) {
      throw new RangeError(`Categoría desconocida: ${categoryId}`);
    }

    if (this.stopParticleEffect) this.stopParticleEffect();
    this.categoryId = categoryId;
    this.decorations = [];
    const category = CATEGORIES[categoryId];
    this.applyTheme(selectedBackground);
    this.renderBorder(category.bordeDecorativo);
    this.renderCenterpiece(category.elementoCentral);
    this.renderPalette(category.decorations);
    this.renderDecorations();
    this.stopParticleEffect = iniciarEfectoParticulas(category.efectoParticulas, card);
  }

  renderBorder(borderConfig) {
    card.querySelectorAll(".card-border-ornament").forEach((element) => element.remove());

    ["top-left", "top-right", "bottom-left", "bottom-right"].forEach((corner) => {
      const ornament = document.createElement("span");
      ornament.className = `card-border-ornament border-${corner}`;
      ornament.append(createBorderSvg(borderConfig));
      card.append(ornament);
    });
  }

  renderCenterpiece(centrepiece) {
    if (!["ramo", "motivos"].includes(centrepiece.tipo)) {
      throw new RangeError(`Elemento central desconocido: ${centrepiece.tipo}`);
    }

    const usesBouquet = centrepiece.tipo === "ramo";
    bouquet.hidden = !usesBouquet;
    flowerCaption.hidden = !usesBouquet;
    categoryMotifs.hidden = usesBouquet;
    visualLegend.textContent = CATEGORIES[this.categoryId].tituloSelector;
    visualHint.textContent = CATEGORIES[this.categoryId].ayudaSelector;
  }

  applyTheme(backgroundId) {
    if (!this.categoryId) return;

    const theme = CATEGORIES[this.categoryId].theme;
    [card, cardScene].forEach((element) => {
      element.style.setProperty("--card-primary", theme.primary);
      element.style.setProperty("--card-bg", backgroundPresets[backgroundId] || theme.background);
      element.style.setProperty("--card-accent", theme.accent);
      element.style.setProperty("--card-font", theme.font);
      element.style.setProperty("--card-radius", theme.radius);
      element.style.setProperty("--card-space", theme.spacing);
      element.style.setProperty("--card-border-color", theme.borderColor);
      element.style.setProperty("--card-border-style", theme.border);
      element.style.setProperty("--card-border-width", theme.borderWidth);
    });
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
    card.querySelectorAll(".card-border-ornament").forEach((element) => element.remove());
    if (this.stopParticleEffect) this.stopParticleEffect();
    this.stopParticleEffect = null;
  }

  getDecorations() {
    return this.decorations.map((decoration) => ({ ...decoration }));
  }

  clampPosition(value) {
    return Math.max(0.06, Math.min(0.94, value));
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

function renderVisualChoices() {
  visualGrid.replaceChildren();
  if (!selectedCategory) {
    updateSelectedOptions();
    return;
  }

  const category = CATEGORIES[selectedCategory];
  const usesFlowers = category.elementoCentral.tipo === "ramo";
  const choices = usesFlowers
    ? Object.entries(flowerPresets).map(([id, flower]) => ({ id, label: flower.name }))
    : category.opcionesVisuales;

  choices.forEach((choice) => {
    const button = document.createElement("button");
    const art = document.createElement("span");
    const name = document.createElement("span");

    button.className = "visual-choice";
    button.type = "button";
    button.dataset.visual = choice.id;
    art.className = "choice-art";
    if (usesFlowers) {
      art.append(createFlowerSvg(choice.id));
    } else {
      const emoji = document.createElement("span");
      emoji.className = "choice-emoji";
      emoji.textContent = choice.emoji;
      emoji.setAttribute("aria-hidden", "true");
      art.append(emoji);
    }
    name.className = "choice-name";
    name.textContent = choice.label;
    button.setAttribute("aria-label", `Seleccionar ${choice.label}`);
    button.append(art, name);
    button.addEventListener("click", () => toggleVisual(choice.id));
    visualGrid.append(button);
  });

  updateSelectedOptions();
}

function toggleVisual(visualId) {
  const category = CATEGORIES[selectedCategory];
  const usesFlowers = category.elementoCentral.tipo === "ramo";
  const selection = usesFlowers ? selectedFlowers : selectedMotifs;
  const isSelected = selection.includes(visualId);
  visualStatus.textContent = "";

  if (isSelected) {
    if (selection.length <= 3) {
      visualStatus.textContent = "Elige al menos tres detalles para tu carta.";
      return;
    }
    if (usesFlowers) {
      selectedFlowers = selectedFlowers.filter((selected) => selected !== visualId);
    } else {
      selectedMotifs = selectedMotifs.filter((selected) => selected !== visualId);
    }
  } else {
    if (selection.length >= 10) {
      visualStatus.textContent = "Puedes seleccionar hasta diez detalles.";
      return;
    }
    if (usesFlowers) {
      selectedFlowers = selectedFlowers.concat(visualId);
    } else {
      selectedMotifs = selectedMotifs.concat(visualId);
    }
  }

  updateSelectedOptions();
  updatePreview();
}

function updateSelectedOptions() {
  const category = selectedCategory && CATEGORIES[selectedCategory];
  const selection = category?.elementoCentral.tipo === "ramo" ? selectedFlowers : selectedMotifs;
  visualGrid.querySelectorAll("[data-visual]").forEach((button) => {
    const isSelected = selection.includes(button.dataset.visual);
    button.classList.toggle("is-selected", isSelected);
    button.setAttribute("aria-pressed", String(isSelected));
  });
  visualCount.textContent = `${selection.length}/10`;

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
  categoryMotifs.replaceChildren();
  const category = selectedCategory && CATEGORIES[selectedCategory];
  const usesFlowers = category?.elementoCentral.tipo === "ramo";
  bouquet.hidden = !usesFlowers;
  flowerCaption.hidden = !usesFlowers;
  categoryMotifs.hidden = !category || usesFlowers;

  if (usesFlowers) {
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
  } else if (category) {
    const chosenMotifs = selectedMotifs.map((motifId) =>
      category.opcionesVisuales.find((option) => option.id === motifId)
    ).filter(Boolean);

    chosenMotifs.forEach((motif) => {
      const item = document.createElement("span");
      const emoji = document.createElement("span");
      const label = document.createElement("span");
      item.className = "category-motif";
      item.title = motif.label;
      emoji.className = "category-motif-emoji";
      emoji.textContent = motif.emoji;
      emoji.setAttribute("aria-hidden", "true");
      label.className = "category-motif-label";
      label.textContent = motif.label;
      item.append(emoji, label);
      categoryMotifs.append(item);
    });
    categoryMotifs.setAttribute("aria-label", `Detalles seleccionados para ${category.label}`);
    flowerCaption.textContent = "";
  }

  categoryPreview.textContent = categoryLabel();
  recipientPreview.textContent = inputValue(recipientInput, defaults.recipient);
  messagePreview.textContent = inputValue(messageInput, "Con todo mi cariño.");
  senderPreview.textContent = inputValue(senderInput, defaults.sender);
  card.className = "gift-card";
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
  const motifs = selectedMotifs.map((motifId) =>
    category.opcionesVisuales.find((option) => option.id === motifId)
  ).filter(Boolean);
  const motifMarkup = motifs.map((motif) =>
    `<span class="category-motif"><span class="category-motif-emoji" aria-hidden="true">${escapeHtml(motif.emoji)}</span><span class="category-motif-label">${escapeHtml(motif.label)}</span></span>`
  ).join("");
  const coverArtMarkup = category.elementoCentral.tipo === "ramo"
    ? selectedFlowers.slice(0, 3).map((flowerId) =>
      `<span class="cover-bloom">${new XMLSerializer().serializeToString(createFlowerSvg(flowerId))}</span>`
    ).join("")
    : motifs.slice(0, 3).map((motif) => `<span>${escapeHtml(motif.emoji)}</span>`).join("");
  const photos = selectedPhotos.map((photo, index) =>
    `<img src="${escapeHtml(photo.dataUrl)}" alt="Recuerdo ${index + 1}">`
  ).join("");
  const decorations = cardBuilder.getDecorations().map((decoration) => {
    const sticker = category.decorations.find((item) => item.id === decoration.id);
    if (!sticker) return "";
    return `<span class="sticker" style="left:${decoration.x * 100}%;top:${decoration.y * 100}%">${escapeHtml(sticker.emoji)}</span>`;
  }).join("");
  const borderMarkup = ["top-left", "top-right", "bottom-left", "bottom-right"].map((corner) =>
    `<span class="card-border-ornament border-${corner}">${new XMLSerializer().serializeToString(createBorderSvg(category.bordeDecorativo))}</span>`
  ).join("");
  const bouquetLabel = `Ramo personalizado de ${selectedFlowers.length} flores`;
  const flowerDescription = `Un ramo personalizado · ${selectedFlowers.length} flores`;
  const centerpieceMarkup = category.elementoCentral.tipo === "ramo"
    ? `<div class="bouquet" aria-label="${bouquetLabel}">${flowers}</div><p class="caption">${flowerDescription}</p>`
    : `<div class="category-motifs" aria-label="Detalles decorativos de ${occasion}">${motifMarkup}</div><p class="caption">Detalles elegidos para ti</p>`;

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
    .letter-stage { --card-primary: ${theme.primary}; --card-bg: ${background}; --card-accent: ${theme.accent}; --card-font: ${theme.font}; --card-radius: ${theme.radius}; --card-space: ${theme.spacing}; --card-border-color: ${theme.borderColor}; --card-border-style: ${theme.border}; --card-border-width: ${theme.borderWidth}; position: relative; display: grid; width: min(100%, 520px); min-height: 460px; perspective: 1100px; }
    .letter-card { position: relative; grid-area: 1 / 1; z-index: 1; min-height: 460px; display: flex; flex-direction: column; justify-content: space-between; overflow: hidden; padding: var(--card-space); border: var(--card-border-width) var(--card-border-style) var(--card-border-color); border-radius: var(--card-radius); background: radial-gradient(ellipse at 50% 30%, rgba(255,255,255,.6), transparent 60%), var(--card-bg); box-shadow: 0 16px 45px rgba(58,65,48,.15); color: var(--card-primary); font-family: var(--card-font); text-align: center; opacity: 0; transform: translateY(20px) scale(.97); transition: opacity .65s ease .28s, transform .65s ease .28s; }
    .letter-stage.is-open .letter-card { opacity: 1; transform: none; }
    .envelope-cover { position: absolute; inset: 0; z-index: 5; display: grid; width: 100%; min-height: 100%; place-items: center; overflow: hidden; padding: var(--card-space); border: var(--card-border-width) var(--card-border-style) var(--card-border-color); border-radius: var(--card-radius); background: linear-gradient(145deg, rgba(255,255,255,.78), transparent 58%), var(--card-bg); box-shadow: 0 16px 45px rgba(58,65,48,.15); color: var(--card-primary); font-family: var(--card-font); cursor: pointer; }
    .envelope-cover::after { position: absolute; inset: auto 0 0; z-index: 1; height: 57%; background: rgba(255,255,255,.2); clip-path: polygon(0 100%, 50% 32%, 100% 100%); content: ""; }
    .envelope-flap { position: absolute; inset: 0 0 auto; z-index: 2; height: 58%; background: rgba(255,255,255,.36); clip-path: polygon(0 0, 100% 0, 50% 72%); transform-origin: top; transition: transform .72s ease; }
    .envelope-copy { position: relative; z-index: 3; display: flex; flex-direction: column; align-items: center; gap: 12px; }
    .cover-category { color: var(--card-accent); font: 700 11px var(--card-font); letter-spacing: .2em; }
    .cover-motifs { display: flex; min-height: 72px; align-items: center; justify-content: center; gap: 5px; font: 40px sans-serif; }
    .cover-bloom { display: inline-grid; width: 54px; height: 54px; place-items: center; }
    .cover-bloom svg { width: 100%; height: 100%; }
    .cover-recipient { color: var(--card-primary); font: italic 22px var(--card-font); }
    .cover-seal { display: grid; width: 48px; height: 48px; place-items: center; border: 2px solid rgba(255,255,255,.75); border-radius: 50%; background: var(--card-accent); color: white; font: 24px sans-serif; box-shadow: 0 4px 12px rgba(50,55,45,.18); }
    .cover-instruction { color: var(--card-primary); font: 12px var(--card-font); opacity: .8; }
    .letter-stage.is-open .envelope-cover { animation: envelope-open 1s ease-in forwards; }
    .letter-stage.is-open .envelope-flap { transform: rotateX(180deg); }
    @keyframes envelope-open { 0%, 15% { opacity: 1; transform: translateY(0) scale(1); } 62% { opacity: 1; transform: translateY(-10px) scale(1.015); } 100% { opacity: 0; transform: translateY(-28px) scale(1.03); visibility: hidden; } }
    .content { position: relative; z-index: 3; width: 100%; margin: auto; }
    .kicker { color: var(--card-accent); font: 700 11px var(--card-font); letter-spacing: .2em; }
    .bouquet { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 0 3px; margin: 24px auto 8px; }
    .bouquet-bloom { display: grid; width: 68px; height: 68px; place-items: center; }
    .flower-illustration { display: block; width: 100%; height: 100%; overflow: visible; }
    .category-motifs { display: flex; min-height: 146px; flex-wrap: wrap; align-content: center; align-items: center; justify-content: center; gap: 8px; margin: 8px auto; }
    .category-motif { display: flex; min-width: 0; flex-direction: column; align-items: center; gap: 3px; }
    .category-motif-emoji { font: 39px sans-serif; }
    .category-motif-label { color: var(--card-primary); font: 10px var(--card-font); }
    .caption { color: var(--card-primary); font-style: italic; }
    .rule { height: 1px; margin: 28px 0 21px; background: var(--card-accent); opacity: .45; }
    .for { margin: 0 0 7px; color: var(--card-primary); font-size: 13px; }
    h1 { margin: 0; color: var(--card-primary); font-size: clamp(30px, 8vw, 42px); overflow-wrap: anywhere; }
    .message { margin: 18px auto 25px; color: var(--card-primary); font-size: 19px; line-height: 1.6; overflow-wrap: anywhere; white-space: pre-wrap; }
    .photos { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin: 18px 0; }
    .photos img { width: min(45%, 190px); max-height: 180px; border: 4px solid rgba(255,255,255,.8); border-radius: 9px; object-fit: cover; }
    .signoff { margin: 0 0 5px; color: var(--card-primary); font-size: 13px; }
    .sender { margin: 0; color: var(--card-accent); font-size: 22px; font-style: italic; overflow-wrap: anywhere; }
    .heart { margin: 14px 0 0; color: var(--card-accent); font-size: 22px; }
    .sticker { position: absolute; z-index: 4; display: grid; width: 48px; height: 48px; place-items: center; border: 1px solid rgba(255,255,255,.75); border-radius: 50%; background: rgba(255,255,255,.58); box-shadow: 0 3px 10px rgba(50,55,45,.14); font: 28px sans-serif; transform: translate(-50%,-50%); }
    .card-border-ornament { position: absolute; z-index: 2; top: 0; left: 0; width: clamp(72px, 23%, 116px); aspect-ratio: 1; pointer-events: none; }
    .border-ornament-svg { display: block; width: 100%; height: 100%; }
    .border-top-right { right: 0; left: auto; transform: scaleX(-1); }
    .border-bottom-left { top: auto; bottom: 0; transform: scaleY(-1); }
    .border-bottom-right { top: auto; right: 0; bottom: 0; left: auto; transform: scale(-1); }
    @media (max-width: 480px) { body { padding: 14px; } .letter-card, .envelope-cover { padding: 24px 15px 17px; } .category-motif-emoji { font-size: 32px; } .category-motif-label { font-size: 8px; } }
    @media (prefers-reduced-motion: reduce) { .letter-card, .envelope-flap { transition: none; } .letter-stage.is-open .letter-card { opacity: 1; transform: none; } .letter-stage.is-open .envelope-cover { animation: none; visibility: hidden; } }
  </style>
</head>
<body>
  <div class="letter-stage" id="letter-stage" style="${themeStyles}">
    <main class="letter-card" id="gift-letter" aria-hidden="true" tabindex="-1">
      <div class="content">
        <p class="kicker">${occasion}</p>
        ${centerpieceMarkup}
        <div class="rule" aria-hidden="true"></div>
        <p class="for">Para</p>
        <h1>${recipient}</h1>
        <p class="message">${message}</p>
        <div class="photos">${photos}</div>
        <p class="signoff">Con cariño,</p>
        <p class="sender">${sender}</p>
        <p class="heart">♡</p>
      </div>
      ${decorations}
      ${borderMarkup}
    </main>
    <button class="envelope-cover" id="open-envelope" type="button" aria-controls="gift-letter" aria-expanded="false" aria-label="Abrir la carta para ${recipient}">
      <span class="envelope-flap" aria-hidden="true"></span>
      <span class="envelope-copy" aria-hidden="true">
        <span class="cover-category">${occasion}</span>
        <span class="cover-motifs">${coverArtMarkup}</span>
        <span class="cover-seal">✉</span>
        <span class="cover-recipient">Para ${recipient}</span>
        <span class="cover-instruction">Haz clic para abrir</span>
      </span>
      ${borderMarkup}
    </button>
  </div>
  <script>
    const stage = document.querySelector("#letter-stage");
    const openButton = document.querySelector("#open-envelope");
    const letter = document.querySelector("#gift-letter");
    openButton.addEventListener("click", () => {
      if (stage.classList.contains("is-open")) return;
      stage.classList.add("is-open");
      openButton.setAttribute("aria-expanded", "true");
      letter.setAttribute("aria-hidden", "false");
      window.setTimeout(() => letter.focus({ preventScroll: true }), 650);
    });
  </script>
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

let previewOpeningTimer;
previewOpenButton.addEventListener("click", () => {
  window.clearTimeout(previewOpeningTimer);
  cardScene.classList.remove("is-opening");
  void cardScene.offsetWidth;
  cardScene.classList.add("is-opening");
  previewOpenButton.disabled = true;
  previewOpenStatus.textContent = "Mira cómo se abre la carta.";
  const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 150 : 1500;
  previewOpeningTimer = window.setTimeout(() => {
    cardScene.classList.remove("is-opening");
    previewOpenButton.disabled = false;
    previewOpenStatus.textContent = "";
  }, duration);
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
renderVisualChoices();
updateSelectedOptions();
updatePhotoViews();
if (initialCategory) {
  categoryPicker.hidden = true;
  creatorLayout.hidden = false;
  goToStep(1);
}
