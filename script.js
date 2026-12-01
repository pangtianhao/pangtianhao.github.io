(() => {
  const body = document.body;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  window.requestAnimationFrame(() => body.classList.add("is-ready"));

  const languageButtons = [...document.querySelectorAll("[data-lang]")];
  const translatedNodes = [...document.querySelectorAll("[data-zh][data-en]")];

  function setLanguage(language) {
    const lang = language === "en" ? "en" : "zh";
    document.documentElement.lang = lang === "en" ? "en" : "zh-CN";

    translatedNodes.forEach((node) => {
      node.textContent = node.dataset[lang];
    });

    languageButtons.forEach((button) => {
      const active = button.dataset.lang === lang;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    const translatedTitle = lang === "en" ? body.dataset.titleEn : body.dataset.titleZh;
    if (translatedTitle) document.title = translatedTitle;

    try {
      localStorage.setItem("pth-language", lang);
    } catch (_) {
      // Language still works when storage is unavailable.
    }
  }

  languageButtons.forEach((button) => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
  });

  try {
    setLanguage(localStorage.getItem("pth-language") || "zh");
  } catch (_) {
    setLanguage("zh");
  }

  const revealNodes = [...document.querySelectorAll(".reveal")];

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealNodes.forEach((node) => node.classList.add("is-in"));
  } else {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        currentObserver.unobserve(entry.target);
      });
    }, {
      rootMargin: "0px 0px -7% 0px",
      threshold: 0.08,
    });

    revealNodes.forEach((node) => observer.observe(node));
  }

  if (finePointer) {
    const cursor = document.querySelector(".cursor");

    if (cursor) {
      let currentX = window.innerWidth / 2;
      let currentY = window.innerHeight / 2;
      let targetX = currentX;
      let targetY = currentY;

      const render = () => {
        currentX += (targetX - currentX) * 0.2;
        currentY += (targetY - currentY) * 0.2;
        cursor.style.left = `${currentX}px`;
        cursor.style.top = `${currentY}px`;
        window.requestAnimationFrame(render);
      };

      window.addEventListener("pointermove", (event) => {
        targetX = event.clientX;
        targetY = event.clientY;
        cursor.classList.add("is-visible");
      });

      document.addEventListener("mouseleave", () => cursor.classList.remove("is-visible"));

      document.querySelectorAll(".cursor-view, .cursor-open").forEach((element) => {
        element.addEventListener("mouseenter", () => {
          cursor.classList.add("is-action");
          cursor.querySelector("span").textContent = element.classList.contains("cursor-open") ? "OPEN" : "VIEW";
        });
        element.addEventListener("mouseleave", () => cursor.classList.remove("is-action"));
      });

      render();
    }
  }

  const lightbox = document.querySelector(".lightbox");
  const lightboxImage = lightbox?.querySelector("img");
  const lightboxCounter = lightbox?.querySelector(".lightbox__counter");
  const galleryItems = [...document.querySelectorAll("[data-lightbox]")];
  let activeImage = 0;

  function updateLightbox() {
    if (!lightboxImage || galleryItems.length === 0) return;
    const image = galleryItems[activeImage].querySelector("img");
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    if (lightboxCounter) lightboxCounter.textContent = `${activeImage + 1} / ${galleryItems.length}`;
  }

  function openLightbox(index) {
    if (!lightbox || !lightboxImage) return;
    activeImage = index;
    updateLightbox();
    lightbox.showModal();
    body.classList.add("is-lock");
  }

  function closeLightbox() {
    if (!lightbox?.open) return;
    lightbox.close();
  }

  function moveLightbox(direction) {
    activeImage = (activeImage + direction + galleryItems.length) % galleryItems.length;
    updateLightbox();
  }

  galleryItems.forEach((item, index) => {
    item.tabIndex = 0;
    item.setAttribute("role", "button");
    item.setAttribute("aria-label", "打开作品大图");
    item.addEventListener("click", () => openLightbox(index));
    item.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      openLightbox(index);
    });
  });

  lightbox?.querySelector(".lightbox__close")?.addEventListener("click", closeLightbox);
  lightbox?.querySelector(".lightbox__previous")?.addEventListener("click", () => moveLightbox(-1));
  lightbox?.querySelector(".lightbox__next")?.addEventListener("click", () => moveLightbox(1));

  lightbox?.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  lightbox?.addEventListener("close", () => {
    body.classList.remove("is-lock");
    lightboxImage?.removeAttribute("src");
  });

  document.addEventListener("keydown", (event) => {
    if (!lightbox?.open) return;
    if (event.key === "ArrowLeft") moveLightbox(-1);
    if (event.key === "ArrowRight") moveLightbox(1);
  });
})();
