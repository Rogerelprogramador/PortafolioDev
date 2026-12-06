(() => {
  const root = document.documentElement;

  /* ---------- Tema claro / oscuro ---------- */
  const themeButton = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");

  const syncThemeIcon = () => {
    if (!themeIcon) return;
    themeIcon.className = root.classList.contains("dark")
      ? "fa-solid fa-sun"
      : "fa-solid fa-moon";
  };

  themeButton?.addEventListener("click", () => {
    const dark = !root.classList.contains("dark");
    root.classList.toggle("dark", dark);
    root.style.colorScheme = dark ? "dark" : "light";
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      /* el modo privado puede bloquear localStorage: no es grave */
    }
    syncThemeIcon();
  });
  syncThemeIcon();

  /* ---------- Menú móvil ---------- */
  const menuButton = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  menuButton?.addEventListener("click", () => {
    const open = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!open));
    menuButton.setAttribute("aria-label", open ? "Abrir menú" : "Cerrar menú");
    menuButton.querySelector("i").className = open ? "fa-solid fa-bars" : "fa-solid fa-xmark";
    mobileMenu?.classList.toggle("hidden", open);
  });

  /* ---------- Aparición al hacer scroll ---------- */
  const revealItems = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 },
    );
    revealItems.forEach((item) => observer.observe(item));
  }

  /* ---------- Copiar correo (página de contacto) ---------- */
  const copyButton = document.getElementById("copy-email");
  copyButton?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copyButton.dataset.email);
      copyButton.textContent = "Copiado";
      window.setTimeout(() => (copyButton.textContent = "Copiar"), 1800);
    } catch {
      copyButton.textContent = "No se pudo copiar";
    }
  });

  /* ---------- Formulario de contacto ---------- */
  const form = document.getElementById("contact-form");
  if (form) {
    const endpoint =
      "https://script.google.com/macros/s/AKfycbyux6r3VlaMb9iKel4zDVlakalWUeFBlfvvopJZo5jrvgj3pEHkH56cDuqiHyVXw0FBGQ/exec";
    const successPanel = document.getElementById("form-success");
    const formError = document.getElementById("form-error");
    const submitButton = form.querySelector("button[type='submit']");

    const rules = {
      name: (value) => (value.trim() ? "" : "El nombre es obligatorio"),
      email: (value) => {
        if (!value.trim()) return "El correo es obligatorio";
        return /\S+@\S+\.\S+/.test(value) ? "" : "Correo inválido";
      },
      message: (value) => (value.trim() ? "" : "El mensaje es obligatorio"),
    };

    const showError = (field, message) => {
      document.getElementById(`${field}-error`).textContent = message;
      form.elements[field].classList.toggle("border-red-500", Boolean(message));
    };

    Object.keys(rules).forEach((field) => {
      form.elements[field].addEventListener("input", (event) => {
        showError(field, rules[field](event.target.value));
      });
    });

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      let valid = true;
      Object.keys(rules).forEach((field) => {
        const message = rules[field](form.elements[field].value);
        showError(field, message);
        if (message) valid = false;
      });
      if (!valid) return;

      submitButton.disabled = true;
      submitButton.textContent = "Enviando...";
      formError.hidden = true;

      try {
        await fetch(endpoint, {
          method: "POST",
          body: new URLSearchParams(new FormData(form)),
          mode: "no-cors",
        });
        form.reset();
        form.hidden = true;
        successPanel.hidden = false;
      } catch {
        formError.textContent = "Error de conexión. Intenta nuevamente.";
        formError.hidden = false;
      } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Enviar mensaje";
      }
    });

    document.getElementById("send-another")?.addEventListener("click", () => {
      successPanel.hidden = true;
      form.hidden = false;
    });
  }
  /* ---------- Galerías en modal con carrusel ---------- */
  document.querySelectorAll("dialog[data-gallery]").forEach((gallery) => {
    const slides = [...gallery.querySelectorAll("[data-slide]")];
    const dotsBox = gallery.querySelector("[data-dots]");
    const nav = gallery.querySelector("[data-gallery-nav]");
    let current = 0;

    // Un punto por slide; con una sola imagen se oculta la navegación
    dotsBox.innerHTML = "";
    slides.forEach(() => {
      const dot = document.createElement("span");
      dot.className = "h-2 w-2 rounded-full";
      dotsBox.appendChild(dot);
    });
    const dots = [...dotsBox.children];
    if (slides.length < 2) nav.hidden = true;

    const showSlide = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => (slide.hidden = i !== current));
      dots.forEach((dot, i) => {
        dot.classList.toggle("bg-indigo-600", i === current);
        dot.classList.toggle("bg-slate-300", i !== current);
      });
    };

    document.querySelectorAll(`[data-gallery-open="${gallery.id}"]`).forEach((button) => {
      button.addEventListener("click", () => {
        showSlide(0);
        gallery.showModal();
      });
    });

    gallery.querySelector("[data-gallery-close]").addEventListener("click", () => gallery.close());
    gallery.querySelector("[data-gallery-prev]").addEventListener("click", () => showSlide(current - 1));
    gallery.querySelector("[data-gallery-next]").addEventListener("click", () => showSlide(current + 1));

    // Cerrar al hacer clic fuera del contenido (sobre el fondo oscuro)
    gallery.addEventListener("click", (event) => {
      if (event.target === gallery) gallery.close();
    });

    gallery.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") showSlide(current + 1);
      if (event.key === "ArrowLeft") showSlide(current - 1);
    });

    showSlide(0);
  });
})();
