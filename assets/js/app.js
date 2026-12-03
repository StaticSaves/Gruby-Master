const fandoms = [
  {
    id: "blasphemous",
    name: "Blasphemous",
    genre: "Acción · Metroidvania",
    accent: "#c75d4d",
    description: "Un espacio para el arte sombrío, los símbolos y las leyendas de Cvstodia.",
    images: [
      "1040050107671351956.jpg",
      "29695678786320234.jpg",
      "740631101269664309.jpg",
      "Blasphemous Penitent.gif",
      "Blasphemous.jpg",
      "Horribly_beautiful pixel art; can be call….jpg",
      "Penitent One Icon.jpg"
    ]
  },
  {
    id: "celeste",
    name: "Celeste",
    genre: "Plataformas · Aventura",
    accent: "#e58b9f",
    description: "Comparte montañas, momentos de superación y pixel art lleno de color.",
    images: [
      "1018587640719821773.jpg",
      "383650462012464630.jpg",
      "943996771889027111.jpg",
      "Celeste _ -_.jpg",
      "Celeste(1).jpg",
      "Celeste(2).jpg",
      "Celeste.jpg",
      "Wallpaper Celeste.jpg"
    ]
  },
  {
    id: "hyper-light-drifter",
    name: "Hyper Light Drifter",
    genre: "Acción · Aventura",
    accent: "#43b9c5",
    description: "Explora paisajes misteriosos y comparte tus propios mundos de neón.",
    images: [
      "298293175299929667.jpg",
      "401594491754921147.jpg",
      "Hyper Light Drifter - Cliffside.jpg",
      "Hyper Light Drifter – Explore a Beautiful and Mysterious World.jpg",
      "Hyper Light Drifter.jpg",
      "Steam Community __ Group Announcements __ Hyper….gif",
      "_Hyper Light Drifter_ Is Coming PlayStation 4, PS_.jpg"
    ]
  },
  {
    id: "katana-zero",
    name: "Katana ZERO",
    genre: "Acción · Neo-noir",
    accent: "#d94e64",
    description: "Un refugio para escenas retro, luces urbanas y acción en cámara lenta.",
    images: [
      "687995280589380842.jpg",
      "690739661642202205.jpg",
      "791929915751288188.jpg",
      "957226095768275155.jpg"
    ]
  },
  {
    id: "moonlighter",
    name: "Moonlighter",
    genre: "RPG · Gestión",
    accent: "#e9a94f",
    description: "De día comerciantes, de noche aventureros: muestra tu lado de ambas cosas.",
    images: [
      "448811919122783724.jpg",
      "733312751800002258.gif",
      "Be a Shopkeeper by Day and Monster Hunter at Night_.jpg",
      "Best Moonlighter Mods.jpg",
      "Moonlighter Will design, Aliena Riu.jpg",
      "Steam __ Moonlighter __ Become a Hero!.gif"
    ]
  },
  {
    id: "pizza-tower",
    name: "Pizza Tower",
    genre: "Plataformas · Arcade",
    accent: "#ee6c46",
    description: "Dibujo frenético, personajes expresivos y toda la energía de la torre.",
    images: [
      "646688827769448432.jpg",
      "976225656728548168.jpg",
      "duck.jpg",
      "peppino from the hit game pizza tower.jpg",
      "PIZZA TOWER!(nes).jpg",
      "¡¡¡¡¡¡¡¡¡¡PEPPINO!!!!!!!!!!.jpg",
      "✨.jpg"
    ]
  },
  {
    id: "rain-world",
    name: "Rain World",
    genre: "Supervivencia · Aventura",
    accent: "#8ab784",
    description: "Ilustra ecosistemas salvajes, criaturas y relatos bajo la lluvia.",
    images: [
      "609674868291937300.jpg",
      "609674868291937498.jpg",
      "615515474064116553.jpg",
      "Rain World fan-game Survivor.jpg",
      "Rain World(1).jpg",
      "Rain world.jpg",
      "rainworld.jpg",
      "X.jpg"
    ]
  },
  {
    id: "shovel-knight",
    name: "Shovel Knight",
    genre: "Plataformas · Acción",
    accent: "#669fe0",
    description: "Comparte aventuras de caballería, sprites clásicos y tesoros pixelados.",
    images: [
      "712765078512199343.jpg",
      "Shovel Knight - my game of last year.jpg",
      "Shovel Knight 8 bits.jpg",
      "SHOVEL KNIGHT GameBoy @ PixelJoint_com.gif",
      "Shovel Knight(1).jpg",
      "Shovel Knight.gif",
      "shovel knight.jpg"
    ]
  },
  {
    id: "stardew-valley",
    name: "Stardew Valley",
    genre: "Simulación · RPG",
    accent: "#77a66a",
    description: "Un rincón tranquilo para granjas, amistades y pequeñas historias del valle.",
    images: [
      "1000 ore in 10 anni_ cosa rende «Stardew Valley» così speciale.jpg",
      "371617406769259007.jpg",
      "6 years later, 'Stardew Valley' is still the best chill game ever.jpg",
      "841750986572890722.jpg",
      "Retronator.jpg"
    ]
  }
];

const imageBase = document.body.dataset.assetBase;

function imagePath(fandom, fileName) {
  return `${imageBase}${fandom.id}/${encodeURIComponent(fileName)}`;
}

function renderFandomCards() {
  const grid = document.querySelector("#fandom-grid");
  if (!grid) return;

  grid.innerHTML = fandoms.map((fandom) => `
    <a class="fandom-card" href="pages/art.html#${fandom.id}" style="--accent: ${fandom.accent}">
      <img src="${imagePath(fandom, fandom.images[0])}" alt="" loading="lazy">
      <span class="fandom-card-copy">
        <span class="fandom-genre">${fandom.genre}</span>
        <strong>${fandom.name}</strong>
        <span>${fandom.description}</span>
      </span>
      <span class="card-arrow" aria-hidden="true">↗</span>
    </a>
  `).join("");
}

function renderFandomGalleries() {
  const container = document.querySelector("#fandom-communities");
  if (!container) return;

  container.innerHTML = fandoms.map((fandom) => `
    <section class="fandom-section" id="${fandom.id}" style="--accent: ${fandom.accent}" aria-labelledby="title-${fandom.id}">
      <div class="fandom-section-heading">
        <div>
          <p class="eyebrow">${fandom.genre}</p>
          <h2 id="title-${fandom.id}">${fandom.name}</h2>
          <p>${fandom.description}</p>
        </div>
        <span class="image-count">${fandom.images.length} ${fandom.images.length === 1 ? "aporte" : "aportes"}</span>
      </div>
      <div class="art-grid">
        ${fandom.images.map((fileName, index) => `
          <figure class="art-card">
            <img src="${imagePath(fandom, fileName)}" alt="Fan art de ${fandom.name}, imagen ${index + 1}" loading="lazy">
            <figcaption>${fandom.name} <span>· ${String(index + 1).padStart(2, "0")}</span></figcaption>
          </figure>
        `).join("")}
      </div>
    </section>
  `).join("");
}

function setupShareForm() {
  const form = document.querySelector("#share-form");
  if (!form) return;

  const gameSelect = form.querySelector("#share-game");
  const fileInput = form.querySelector("#share-image");
  const status = document.querySelector("#form-status");
  const posts = document.querySelector("#community-posts");
  const preview = document.querySelector("#image-preview");
  let previewUrl = "";

  gameSelect.innerHTML = fandoms.map((fandom) => `
    <option value="${fandom.id}">${fandom.name}</option>
  `).join("");

  fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = "";
    preview.hidden = true;
    preview.removeAttribute("src");

    if (!file) return;
    if (!file.type.startsWith("image/")) {
      status.textContent = "Selecciona un archivo de imagen válido.";
      fileInput.value = "";
      return;
    }

    previewUrl = URL.createObjectURL(file);
    preview.src = previewUrl;
    preview.hidden = false;
    status.textContent = "";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const file = fileInput.files[0];
    if (!file || !file.type.startsWith("image/")) {
      status.textContent = "Elige una imagen antes de publicar la vista previa.";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      status.textContent = "La imagen debe pesar 5 MB o menos.";
      return;
    }

    const fandom = fandoms.find((item) => item.id === gameSelect.value);
    if (!fandom) {
      status.textContent = "Selecciona una comunidad válida.";
      return;
    }

    const card = document.createElement("article");
    card.className = "community-post";
    card.style.setProperty("--accent", fandom.accent);

    const image = document.createElement("img");
    image.src = URL.createObjectURL(file);
    image.alt = `Aporte de ${form.elements.creator.value.trim() || "la comunidad"} para ${fandom.name}`;

    const details = document.createElement("div");
    details.className = "community-post-copy";
    const title = document.createElement("h3");
    title.textContent = form.elements.title.value.trim();
    const meta = document.createElement("p");
    meta.textContent = `${fandom.name} · por ${form.elements.creator.value.trim() || "Anónimo"}`;
    const description = document.createElement("p");
    description.textContent = form.elements.description.value.trim() || "Un aporte compartido con la comunidad.";
    details.append(title, meta, description);
    card.append(image, details);
    posts.prepend(card);

    form.reset();
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = "";
    preview.hidden = true;
    preview.removeAttribute("src");
    status.textContent = "Vista previa añadida a esta página. No se ha subido ni guardado en un servidor.";
  });
}

renderFandomCards();
renderFandomGalleries();
setupShareForm();
