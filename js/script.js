/**
 * LUMINA — Capture the Extraordinary
 * Modular Vanilla ES6+ Gallery, Masonry Layout, and Accessible Lightbox
 */

"use strict";

/* ==========================================================================
   1. Curated Photography Dataset (24 Gallery Plates + 1 Hero Plate)
   ========================================================================== */

const HERO_CREDIT = {
  title: "Aurora in Abisko near Torneträsk",
  category: "Exhibition Hero",
  year: "2024",
  artist: "Pavel Shyshkouski",
  license: "CC BY-SA 4.0",
  src: "assets/images/hero-abisko.jpg"
};

const GALLERY_PHOTOS = [
  {
    id: 1,
    title: "Cliffs of Skye",
    category: "Nature",
    year: "2023",
    src: "assets/images/nature-skye-falls.jpg",
    width: 960,
    height: 1440,
    artist: "Colin",
    license: "CC BY-SA 4.0",
    alt: "Mealt Waterfall plunging 55 meters over dramatic basalt sea cliffs at Kilt Rock on the Isle of Skye, Scotland"
  },
  {
    id: 2,
    title: "Luminous Pillars, Kyoto",
    category: "Architecture",
    year: "2024",
    src: "assets/images/arch-kimono-forest.jpg",
    width: 1280,
    height: 853,
    artist: "Basile Morin",
    license: "CC BY-SA 4.0",
    alt: "Illuminated kimono textile glass pillars lining a curved stone walkway at Arashiyama Station in Kyoto at dusk"
  },
  {
    id: 3,
    title: "Silent Gaze",
    category: "Wildlife",
    year: "2022",
    src: "assets/images/wildlife-barn-owl.jpg",
    width: 960,
    height: 1171,
    artist: "Michael Gäbler",
    license: "CC BY 3.0",
    alt: "Close-up portrait of a white and golden-brown barn owl with deep dark eyes against muted dark foliage"
  },
  {
    id: 4,
    title: "Fires of Fagradalsfjall",
    category: "Travel",
    year: "2023",
    src: "assets/images/travel-litli-hrutur.jpg",
    width: 1280,
    height: 853,
    artist: "Giles Laurent",
    license: "CC BY-SA 4.0",
    alt: "Glowing molten lava bursting inside the black volcanic crater of Litli-Hrútur beneath misty Icelandic highlands"
  },
  {
    id: 5,
    title: "Transit in Monochrome",
    category: "Portraits",
    year: "2023",
    src: "assets/images/portrait-dundas-subway.jpg",
    width: 960,
    height: 1274,
    artist: "Radomianin",
    license: "CC BY-SA 4.0",
    alt: "High-contrast monochrome photograph of a solitary man in a dark coat walking beside a motion-blurred subway train in Toronto"
  },
  {
    id: 6,
    title: "Esplanade After Dark",
    category: "Urban Photography",
    year: "2024",
    src: "assets/images/urban-singapore-night.jpg",
    width: 1280,
    height: 869,
    artist: "Basile Morin",
    license: "CC BY-SA 4.0",
    alt: "Singapore skyline and illuminated Esplanade Bridge reflecting across calm dark water at night"
  },
  {
    id: 7,
    title: "Morning Vanishing Point",
    category: "Nature",
    year: "2024",
    src: "assets/images/nature-vang-mist.jpg",
    width: 1280,
    height: 800,
    artist: "Basile Morin",
    license: "CC BY-SA 4.0",
    alt: "Quiet rural stream leading toward a lone tree and mist-draped limestone mountains in Vang Vieng, Laos"
  },
  {
    id: 8,
    title: "Pavilion of Reflections",
    category: "Architecture",
    year: "2021",
    src: "assets/images/arch-alhambra-pavilion.jpg",
    width: 960,
    height: 1342,
    artist: "Jebulon",
    license: "CC0",
    alt: "Ornate Moorish pavilion arches in the Court of the Lions at the Alhambra reflected on polished marble"
  },
  {
    id: 9,
    title: "Winter Solitude",
    category: "Wildlife",
    year: "2023",
    src: "assets/images/wildlife-red-fox.jpg",
    width: 1280,
    height: 850,
    artist: "Shiretoko-Shari Tourist Association",
    license: "Attribution",
    alt: "Hokkaido red fox curled gracefully in fresh white snow with soft winter light"
  },
  {
    id: 10,
    title: "Dunes of Erg Chebbi",
    category: "Travel",
    year: "2021",
    src: "assets/images/travel-erg-chebbi.jpg",
    width: 960,
    height: 1575,
    artist: "Rosa Cabecinhas & Alcino Cunha",
    license: "CC BY-SA 2.0",
    alt: "Sculpted wind-carved sand ridges of Erg Chebbi in the Moroccan Sahara split between warm light and deep shadow"
  },
  {
    id: 11,
    title: "Lines of Rhodes",
    category: "Portraits",
    year: "2022",
    src: "assets/images/portrait-rhodes-monochrome.jpg",
    width: 1280,
    height: 960,
    artist: "Martin Hricko",
    license: "CC BY 3.0",
    alt: "Black and white portrait of a pensive elderly gentleman seated outdoors in Rhodes, Greece"
  },
  {
    id: 12,
    title: "Neon Canal, Osaka",
    category: "Urban Photography",
    year: "2023",
    src: "assets/images/urban-dotonbori.jpg",
    width: 960,
    height: 1175,
    artist: "Martin Falbisoner",
    license: "CC BY-SA 4.0",
    alt: "Towering illuminated signs along the Dotonbori Canal reflected across dark urban water in Osaka, Japan"
  },
  {
    id: 13,
    title: "Sandstone Light",
    category: "Nature",
    year: "2022",
    src: "assets/images/nature-antelope-canyon.jpg",
    width: 1280,
    height: 1024,
    artist: "King of Hearts",
    license: "CC BY-SA 4.0",
    alt: "Flowing amber and crimson sandstone walls inside Lower Antelope Canyon carved by light and water"
  },
  {
    id: 14,
    title: "Ribs of Valencia",
    category: "Architecture",
    year: "2022",
    src: "assets/images/arch-lumbracle.jpg",
    width: 1280,
    height: 812,
    artist: "Diliff",
    license: "CC BY-SA 3.0",
    alt: "Sweeping white structural arches along the interior promenade of L'Umbracle in Valencia, Spain"
  },
  {
    id: 15,
    title: "Dusk at Etosha",
    category: "Wildlife",
    year: "2024",
    src: "assets/images/wildlife-leopard.jpg",
    width: 960,
    height: 1240,
    artist: "Axel Tschentscher",
    license: "CC BY-SA 4.0",
    alt: "African leopard resting alertly near Okevi waterhole in Etosha National Park, Namibia"
  },
  {
    id: 16,
    title: "Above the Cloudline",
    category: "Travel",
    year: "2022",
    src: "assets/images/travel-machu-picchu.jpg",
    width: 960,
    height: 1280,
    artist: "Allard Schmidt",
    license: "Public Domain",
    alt: "First golden rays of sunrise illuminating stone terraces and Huayna Picchu peak in Peru"
  },
  {
    id: 17,
    title: "Embers in Motion",
    category: "Portraits",
    year: "2024",
    src: "assets/images/portrait-fire-dance.jpg",
    width: 960,
    height: 1439,
    artist: "Firman Hakim",
    license: "CC BY-SA 4.0",
    alt: "Traditional Indonesian fire dancer surrounded by trailing sparks against a pitch-black night backdrop"
  },
  {
    id: 18,
    title: "Midnight Reflection, Copenhagen",
    category: "Urban Photography",
    year: "2022",
    src: "assets/images/urban-copenhagen-lakes.jpg",
    width: 1280,
    height: 853,
    artist: "Kristoffer Trolle",
    license: "CC BY 2.0",
    alt: "Warm city lights and historic rooftops reflected in the still Copenhagen Lakes after twilight"
  },
  {
    id: 19,
    title: "Veil of Chamarel",
    category: "Nature",
    year: "2023",
    src: "assets/images/nature-chamarel.jpg",
    width: 960,
    height: 1280,
    artist: "Martin Falbisoner",
    license: "CC BY-SA 4.0",
    alt: "Silky long-exposure cascade of Chamarel Falls plunging into a deep emerald volcanic gorge in Mauritius"
  },
  {
    id: 20,
    title: "Geometry of Emporio",
    category: "Architecture",
    year: "2023",
    src: "assets/images/arch-santorini-alley.jpg",
    width: 960,
    height: 1450,
    artist: "Norbert Nagel",
    license: "CC BY-SA 3.0",
    alt: "Shadowed stone staircase and Cycladic archway in the historic town of Emporio, Santorini"
  },
  {
    id: 21,
    title: "Northern Stampede",
    category: "Wildlife",
    year: "2025",
    src: "assets/images/wildlife-reindeer.jpg",
    width: 1280,
    height: 854,
    artist: "Giles Laurent",
    license: "CC BY-SA 4.0",
    alt: "Herd of wild reindeer running in tight formation across frosted Icelandic tundra"
  },
  {
    id: 22,
    title: "Alpenglow on Pordoi",
    category: "Travel",
    year: "2024",
    src: "assets/images/travel-dolomites.jpg",
    width: 1280,
    height: 853,
    artist: "Bops92",
    license: "CC BY-SA 4.0",
    alt: "Jagged limestone cliffs of the Sella Group towering above Passo Pordoi in the Italian Dolomites"
  },
  {
    id: 23,
    title: "Stillness & Smoke",
    category: "Portraits",
    year: "2021",
    src: "assets/images/portrait-pipe-smoking.jpg",
    width: 1280,
    height: 853,
    artist: "ThuyHaBich",
    license: "CC0",
    alt: "Atmospheric chiaroscuro portrait of a bearded man with a wooden pipe and drifting smoke"
  },
  {
    id: 24,
    title: "First Light Over Vltava",
    category: "Urban Photography",
    year: "2025",
    src: "assets/images/urban-prague-dawn.jpg",
    width: 1280,
    height: 775,
    artist: "Petar Milošević",
    license: "CC BY-SA 4.0",
    alt: "Prague spires and bridges emerging through soft dawn mist along the Vltava River"
  }
];

/* ==========================================================================
   2. Application State & DOM References
   ========================================================================== */

const state = {
  activeCategory: "All",
  filteredPhotos: [...GALLERY_PHOTOS],
  lightboxIndex: 0,
  isLightboxOpen: false,
  lastFocusedElement: null,
  touchStartX: 0,
  touchStartY: 0
};

const dom = {
  header: document.querySelector(".site-header"),
  mainContent: document.getElementById("main-content"),
  footer: document.querySelector(".site-footer"),
  navToggle: document.getElementById("nav-toggle"),
  primaryNav: document.getElementById("primary-nav"),
  navLinks: document.querySelectorAll(".nav-link"),
  galleryGrid: document.getElementById("gallery-grid"),
  galleryEmpty: document.getElementById("gallery-empty"),
  visibleCount: document.getElementById("visible-count"),
  activeCategoryLabel: document.getElementById("active-category-label"),
  filterButtons: document.querySelectorAll(".category-btn"),
  footerFilterButtons: document.querySelectorAll(".footer-filter-link"),
  creditsList: document.getElementById("credits-list"),
  lightbox: document.getElementById("lightbox"),
  lightboxShell: document.querySelector(".lightbox-shell"),
  lightboxStage: document.getElementById("lightbox-stage"),
  lightboxImage: document.getElementById("lightbox-image"),
  lightboxFallback: document.getElementById("lightbox-fallback"),
  lightboxTitle: document.getElementById("lightbox-title"),
  lightboxCategory: document.getElementById("lightbox-category"),
  lightboxMeta: document.getElementById("lightbox-meta"),
  lightboxCounter: document.getElementById("lightbox-counter"),
  lightboxClose: document.getElementById("lightbox-close"),
  lightboxPrev: document.getElementById("lightbox-prev"),
  lightboxNext: document.getElementById("lightbox-next")
};

/* ==========================================================================
   3. Utilities
   ========================================================================== */

function padNumber(num) {
  return String(num).padStart(2, "0");
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function createExpandIconSvg() {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("width", "16");
  svg.setAttribute("height", "16");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.5");
  svg.setAttribute("aria-hidden", "true");

  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", "M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7");
  svg.appendChild(path);
  return svg;
}

/* ==========================================================================
   4. Gallery Rendering & Masonry Layout
   ========================================================================== */

function createGalleryPlate(photo, index) {
  const article = document.createElement("article");
  article.className = "gallery-item is-entering";
  article.dataset.photoId = String(photo.id);
  article.dataset.aspectRatio = String(photo.width / photo.height);

  if (!prefersReducedMotion()) {
    article.style.animationDelay = `${Math.min(index * 32, 320)}ms`;
  }

  const button = document.createElement("button");
  button.type = "button";
  button.className = "gallery-card";
  button.setAttribute("aria-label", `Open ${photo.title} in ${photo.category} (${photo.year})`);
  button.addEventListener("click", () => openLightbox(index));

  const frame = document.createElement("div");
  frame.className = "gallery-frame";

  const img = document.createElement("img");
  img.src = photo.src;
  img.alt = photo.alt;
  img.width = photo.width;
  img.height = photo.height;
  img.loading = index < 4 ? "eager" : "lazy";
  img.decoding = "async";

  img.addEventListener("error", () => {
    frame.classList.add("is-broken");
    img.hidden = true;
    const fallback = document.createElement("div");
    fallback.className = "plate-fallback";
    fallback.innerHTML = `<span>Plate unavailable</span><span>${photo.title}</span>`;
    frame.appendChild(fallback);
    layoutMasonryGrid();
  });

  const yearTag = document.createElement("span");
  yearTag.className = "plate-year";
  yearTag.setAttribute("aria-hidden", "true");
  yearTag.textContent = `— ${photo.year}`;

  const overlay = document.createElement("div");
  overlay.className = "plate-overlay";
  overlay.setAttribute("aria-hidden", "true");

  const actionLabel = document.createElement("span");
  actionLabel.className = "plate-action";
  actionLabel.textContent = "View Plate";

  const expandIcon = document.createElement("span");
  expandIcon.className = "plate-expand-icon";
  expandIcon.appendChild(createExpandIconSvg());

  overlay.append(actionLabel, expandIcon);
  frame.append(img, yearTag, overlay);

  const caption = document.createElement("div");
  caption.className = "plate-caption";

  const titleEl = document.createElement("h3");
  titleEl.className = "plate-title";
  titleEl.textContent = photo.title;

  const categoryEl = document.createElement("span");
  categoryEl.className = "plate-category";
  categoryEl.textContent = photo.category;

  caption.append(titleEl, categoryEl);
  button.append(frame, caption);
  article.appendChild(button);

  return article;
}

/**
 * Computes exact CSS Grid row spans so items flow left-to-right
 * while keeping staggered editorial masonry proportions and zero layout shift.
 */
function layoutMasonryGrid() {
  const grid = dom.galleryGrid;
  if (!grid) return;

  const items = grid.querySelectorAll(".gallery-item");
  if (!items.length) return;

  if (window.innerWidth < 640) {
    items.forEach((item) => {
      item.style.gridRowEnd = "";
    });
    return;
  }

  const gridStyles = window.getComputedStyle(grid);
  const rowUnit = parseFloat(gridStyles.getPropertyValue("grid-auto-rows")) || 8;

  items.forEach((item) => {
    const card = item.querySelector(".gallery-card");
    if (!card) return;
    const itemWidth = item.getBoundingClientRect().width;
    const ratio = parseFloat(item.dataset.aspectRatio) || 1.33;
    const caption = item.querySelector(".plate-caption");
    const captionHeight = caption ? caption.getBoundingClientRect().height : 34;
    const marginBottom = parseFloat(window.getComputedStyle(item).marginBottom) || 40;

    const frameHeight = itemWidth > 0 ? itemWidth / ratio : card.getBoundingClientRect().height;
    const totalHeight = frameHeight + captionHeight + marginBottom + 2;
    const rowSpan = Math.ceil(totalHeight / rowUnit);

    item.style.gridRowEnd = `span ${rowSpan}`;
  });
}

function renderGallery(photos) {
  dom.galleryGrid.replaceChildren();

  if (!photos.length) {
    dom.galleryEmpty.hidden = false;
    return;
  }

  dom.galleryEmpty.hidden = true;
  const fragment = document.createDocumentFragment();
  photos.forEach((photo, index) => {
    fragment.appendChild(createGalleryPlate(photo, index));
  });
  dom.galleryGrid.appendChild(fragment);

  requestAnimationFrame(layoutMasonryGrid);
}

/* ==========================================================================
   5. Dynamic Category Filtering
   ========================================================================== */

function filterGallery(category) {
  state.activeCategory = category;
  state.filteredPhotos =
    category === "All"
      ? [...GALLERY_PHOTOS]
      : GALLERY_PHOTOS.filter((photo) => photo.category === category);

  dom.filterButtons.forEach((btn) => {
    const isMatch = btn.dataset.category === category;
    btn.classList.toggle("is-active", isMatch);
    btn.setAttribute("aria-pressed", String(isMatch));
  });

  dom.visibleCount.textContent = padNumber(state.filteredPhotos.length);
  dom.activeCategoryLabel.textContent = category;

  renderGallery(state.filteredPhotos);
}

/* ==========================================================================
   6. Full-Screen Lightbox & Focus Management
   ========================================================================== */

function getBackgroundRegions() {
  return [dom.header, dom.mainContent, dom.footer].filter(Boolean);
}

function setBackgroundInert(isInert) {
  getBackgroundRegions().forEach((el) => {
    if ("inert" in el) {
      el.inert = isInert;
    }
    if (isInert) {
      el.setAttribute("aria-hidden", "true");
    } else {
      el.removeAttribute("aria-hidden");
    }
  });
}

function updateLightboxView() {
  const photos = state.filteredPhotos;
  const photo = photos[state.lightboxIndex];
  if (!photo) return;

  dom.lightboxFallback.hidden = true;
  dom.lightboxImage.hidden = false;
  dom.lightboxImage.src = photo.src;
  dom.lightboxImage.alt = photo.alt;

  dom.lightboxCategory.textContent = photo.category;
  dom.lightboxTitle.textContent = photo.title;
  dom.lightboxMeta.textContent = `${photo.year} · Photo by ${photo.artist} (${photo.license})`;
  dom.lightboxCounter.textContent = `${padNumber(state.lightboxIndex + 1)} / ${padNumber(photos.length)}`;

  const hasMultiple = photos.length > 1;
  dom.lightboxPrev.disabled = !hasMultiple;
  dom.lightboxNext.disabled = !hasMultiple;
}

function openLightbox(index) {
  if (!state.filteredPhotos.length) return;

  state.lastFocusedElement = document.activeElement;
  state.lightboxIndex = index;
  state.isLightboxOpen = true;

  updateLightboxView();

  dom.lightbox.hidden = false;
  document.body.classList.add("lightbox-open");
  setBackgroundInert(true);

  dom.lightboxClose.focus();
}

function closeLightbox() {
  if (!state.isLightboxOpen) return;

  state.isLightboxOpen = false;
  dom.lightbox.hidden = true;
  dom.lightboxImage.src = "";
  document.body.classList.remove("lightbox-open");
  setBackgroundInert(false);

  if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
    state.lastFocusedElement.focus();
  }
}

function navigateLightbox(step) {
  const total = state.filteredPhotos.length;
  if (total <= 1) return;

  state.lightboxIndex = (state.lightboxIndex + step + total) % total;
  updateLightboxView();
}

function handleLightboxKeydown(event) {
  if (!state.isLightboxOpen) return;

  if (event.key === "Escape") {
    event.preventDefault();
    closeLightbox();
    return;
  }

  if (event.key === "ArrowLeft") {
    event.preventDefault();
    navigateLightbox(-1);
    return;
  }

  if (event.key === "ArrowRight") {
    event.preventDefault();
    navigateLightbox(1);
    return;
  }

  // Trap focus inside lightbox controls
  if (event.key === "Tab") {
    const focusables = Array.from(
      dom.lightbox.querySelectorAll("button:not([disabled]), [href], [tabindex]:not([tabindex='-1'])")
    );
    if (!focusables.length) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
}

/* ==========================================================================
   7. Attribution Index, Mobile Nav & Scroll Spy
   ========================================================================== */

function populateCredits() {
  if (!dom.creditsList) return;
  const allPlates = [HERO_CREDIT, ...GALLERY_PHOTOS];
  const fragment = document.createDocumentFragment();

  allPlates.forEach((plate, idx) => {
    const item = document.createElement("div");
    item.className = "credit-entry";

    const title = document.createElement("strong");
    title.textContent = `${padNumber(idx + 1)}. ${plate.title}`;

    const details = document.createElement("span");
    details.innerHTML = `${plate.category} &middot; ${plate.artist} &middot; <span class="credit-license">${plate.license}</span>`;

    item.append(title, details);
    fragment.appendChild(item);
  });

  dom.creditsList.appendChild(fragment);
}

function initNavigation() {
  if (dom.navToggle && dom.primaryNav) {
    dom.navToggle.addEventListener("click", () => {
      const isOpen = dom.navToggle.getAttribute("aria-expanded") === "true";
      dom.navToggle.setAttribute("aria-expanded", String(!isOpen));
      dom.primaryNav.classList.toggle("is-open", !isOpen);
    });

    dom.navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        dom.navToggle.setAttribute("aria-expanded", "false");
        dom.primaryNav.classList.remove("is-open");
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && dom.primaryNav.classList.contains("is-open")) {
        dom.navToggle.setAttribute("aria-expanded", "false");
        dom.primaryNav.classList.remove("is-open");
        dom.navToggle.focus();
      }
    });
  }

  // Subtle active-section highlight on scroll
  if ("IntersectionObserver" in window) {
    const sections = ["hero", "gallery", "about", "credits"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          dom.navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.dataset.navSection === id);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((section) => observer.observe(section));
  }
}

/* ==========================================================================
   8. Event Binding & Initialization
   ========================================================================== */

function bindEvents() {
  // Category sidebar filters
  dom.filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.category || "All";
      if (category !== state.activeCategory) {
        filterGallery(category);
      }
    });
  });

  // Footer discipline quick-filter links
  dom.footerFilterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.footerCategory || "All";
      filterGallery(category);
      const gallerySection = document.getElementById("gallery");
      if (gallerySection) {
        gallerySection.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      }
    });
  });

  // Lightbox button controls
  dom.lightboxClose.addEventListener("click", closeLightbox);
  dom.lightboxPrev.addEventListener("click", () => navigateLightbox(-1));
  dom.lightboxNext.addEventListener("click", () => navigateLightbox(1));

  // Close lightbox when clicking outside the image, caption, or nav buttons
  dom.lightbox.addEventListener("click", (event) => {
    const clickedInsideInteractive = event.target.closest(
      ".lightbox-image-wrap, .lightbox-caption, .lightbox-nav, .lightbox-close"
    );
    if (!clickedInsideInteractive) {
      closeLightbox();
    }
  });

  // Graceful fallback if lightbox image fails to load
  dom.lightboxImage.addEventListener("error", () => {
    if (!state.isLightboxOpen) return;
    dom.lightboxImage.hidden = true;
    dom.lightboxFallback.hidden = false;
  });

  // Keyboard navigation
  document.addEventListener("keydown", handleLightboxKeydown);

  // Touch swipe navigation on mobile
  dom.lightboxStage.addEventListener(
    "touchstart",
    (event) => {
      if (!state.isLightboxOpen || event.changedTouches.length !== 1) return;
      state.touchStartX = event.changedTouches[0].clientX;
      state.touchStartY = event.changedTouches[0].clientY;
    },
    { passive: true }
  );

  dom.lightboxStage.addEventListener(
    "touchend",
    (event) => {
      if (!state.isLightboxOpen || event.changedTouches.length !== 1) return;
      const dx = event.changedTouches[0].clientX - state.touchStartX;
      const dy = event.changedTouches[0].clientY - state.touchStartY;

      if (Math.abs(dx) >= 45 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        navigateLightbox(dx > 0 ? -1 : 1);
      }
    },
    { passive: true }
  );

  // Responsive masonry reflow
  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(layoutMasonryGrid, 120);
  });
}

function init() {
  populateCredits();
  initNavigation();
  bindEvents();
  filterGallery("All");
}

document.addEventListener("DOMContentLoaded", init);
