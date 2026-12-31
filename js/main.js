// Shared navigation
function initializeNavigation() {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (!menuToggle || !navLinks) return;

  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  if (document.body.classList.contains("cafe-home")) {
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }
}

initializeNavigation();

// Homepage interactions
function initializeMenuTabs() {
  const tabButtons = document.querySelectorAll(".tab-btn");
  const menuPanels = document.querySelectorAll(".menu-grid");

  if (!tabButtons.length || !menuPanels.length) return;

  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const target = `tab-${button.dataset.tab}`;

      tabButtons.forEach((tab) => {
        tab.classList.remove("active");
        tab.setAttribute("aria-selected", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-selected", "true");

      menuPanels.forEach((panel) => {
        panel.classList.toggle("hidden", panel.id !== target);
      });
    });
  });
}

function initializeActiveNavigation() {
  const navLinks = document.getElementById("navLinks");
  const sectionIds = ["home", "about", "menu", "gallery", "reviews", "contact"];

  if (!navLinks || !sectionIds.every((id) => document.getElementById(id))) return;

  const navAnchors = Array.from(navLinks.querySelectorAll("a:not(.btn)"));

  function setActiveNav(sectionId) {
    navAnchors.forEach((anchor) => {
      const href = anchor.getAttribute("href");
      const isActive = sectionId === "gallery"
        ? href === "gallery.html"
        : href === `#${sectionId}`;
      anchor.classList.toggle("active", isActive);
    });
  }

  function updateActiveNav() {
    const scrollPos = window.scrollY + 130;
    let currentId = "home";

    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (section.offsetTop <= scrollPos) {
        currentId = id;
      }
    });

    setActiveNav(currentId);
  }

  navAnchors.forEach((anchor) => {
    anchor.addEventListener("click", () => {
      const href = anchor.getAttribute("href");
      const sectionId = href === "gallery.html" ? "gallery" : href.slice(1);
      setActiveNav(sectionId);
    });
  });

  window.addEventListener("scroll", updateActiveNav);
  window.addEventListener("hashchange", updateActiveNav);
  window.addEventListener("load", updateActiveNav);
  updateActiveNav();
}

function initializeContactForm() {
  const contactForm = document.getElementById("contactForm");
  const contactMessage = document.getElementById("contactMessage");
  const guestName = document.getElementById("guestName");
  const guestEmail = document.getElementById("guestEmail");
  const guestMessage = document.getElementById("guestMessage");

  if (!contactForm || !contactMessage || !guestName || !guestEmail || !guestMessage) return;

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = guestName.value.trim();
    const email = guestEmail.value.trim();
    const message = guestMessage.value.trim();

    if (!name || !email.includes("@") || !message) {
      contactMessage.textContent = "Please fill in your name, a valid email, and a message.";
      return;
    }

    contactMessage.textContent = `Thank you, ${name}! Your request has been noted (demo mode).`;
    contactForm.reset();
  });
}

if (document.body.classList.contains("cafe-home")) {
  initializeMenuTabs();
  initializeActiveNavigation();
  initializeContactForm();
}

// Gallery interactions
function initializeGalleryFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const cards = Array.from(document.querySelectorAll(".gallery-card"));

  if (!filterButtons.length || !cards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((filterButton) => filterButton.classList.remove("active"));
      button.classList.add("active");

      cards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !matches);
      });
    });
  });
}

function initializeGalleryLightbox() {
  const cards = Array.from(document.querySelectorAll(".gallery-card"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");

  if (
    !cards.length ||
    !lightbox ||
    !lightboxImg ||
    !lightboxTitle ||
    !lightboxDesc ||
    !lightboxClose ||
    !lightboxPrev ||
    !lightboxNext
  ) {
    return;
  }

  let currentIndex = 0;

  function getVisibleCards() {
    return cards.filter((card) => !card.classList.contains("hidden"));
  }

  function updateLightbox(card) {
    const img = card.querySelector("img");
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxTitle.textContent = card.dataset.title;
    lightboxDesc.textContent = card.dataset.desc;
  }

  function openLightbox(card) {
    const visible = getVisibleCards();
    currentIndex = visible.indexOf(card);
    updateLightbox(visible[currentIndex]);
    lightbox.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    document.body.style.overflow = "";
  }

  function showSlide(step) {
    const visible = getVisibleCards();
    if (!visible.length) return;
    currentIndex = (currentIndex + step + visible.length) % visible.length;
    updateLightbox(visible[currentIndex]);
  }

  cards.forEach((card) => {
    card.addEventListener("click", () => openLightbox(card));
    card.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(card);
      }
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => showSlide(-1));
  lightboxNext.addEventListener("click", () => showSlide(1));

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox.classList.contains("open")) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") showSlide(-1);
    if (event.key === "ArrowRight") showSlide(1);
  });
}

if (document.body.classList.contains("cafe-gallery")) {
  initializeGalleryFilters();
  initializeGalleryLightbox();
}
