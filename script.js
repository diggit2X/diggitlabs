
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav-links");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
  });
}

document.querySelectorAll('a[data-transition]').forEach(link => {
  link.addEventListener("click", event => {
    const url = new URL(link.href, window.location.href);
    if (url.origin !== window.location.origin || url.pathname === window.location.pathname) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    document.body.classList.add("page-leaving");
    window.setTimeout(() => { window.location.href = url.href; }, 150);
  });
});

document.querySelectorAll("[data-year]").forEach(el => {
  el.textContent = new Date().getFullYear();
});

// Accessible screenshot lightbox for the WhoTo project gallery.
const lightbox = document.querySelector("#screenshot-lightbox");
if (lightbox) {
  const preview = lightbox.querySelector("img");
  const caption = lightbox.querySelector("figcaption");
  const closeButton = lightbox.querySelector(".lightbox-close");
  let lastFocused = null;

  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    preview.src = "";
    if (lastFocused) lastFocused.focus();
  };

  document.querySelectorAll("[data-lightbox]").forEach(button => {
    button.addEventListener("click", () => {
      lastFocused = button;
      preview.src = button.dataset.lightbox;
      preview.alt = button.querySelector("img")?.alt || button.dataset.caption || "WhoTo app screenshot";
      caption.textContent = button.dataset.caption || "WhoTo app screenshot";
      lightbox.classList.add("open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("lightbox-open");
      closeButton.focus();
    });
  });

  closeButton.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && lightbox.classList.contains("open")) closeLightbox();
  });
}
