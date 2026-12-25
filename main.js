/* Mobile menu toggle, footer year, and 20-word limit on project card
   descriptions. No need to edit. */
(function () {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      const open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
    links.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => links.classList.remove("open")));
  }
  document.querySelectorAll(".year").forEach((el) => (el.textContent = new Date().getFullYear()));

  // Keep each project card's description to at most 20 words.
  const MAX_WORDS = 20;
  document.querySelectorAll(".project-card p").forEach((p) => {
    const words = p.textContent.trim().split(/\s+/);
    if (words.length > MAX_WORDS) {
      p.textContent = words.slice(0, MAX_WORDS).join(" ") + "…";
    }
  });
})();
