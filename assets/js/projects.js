/* ==========================================================================
   PROJECT LIST  -  this is the only file you edit to add a project card.

   To add a project:
     1. Copy the block between { and }, including the comma after it.
     2. Paste it at the TOP of the list (newest first).
     3. Change the values. Keep the quotes "..." around text.

   title    - project name
   page     - the project's page, e.g. "projects/rc-glider.html"
   image    - the card picture, e.g. "assets/img/rc-glider/cover.jpg"
   category - short label, e.g. "Team project" or "APSC 100"
   date     - e.g. "Fall 2026"
   summary  - one or two sentences
   tags     - tools / skills, shown as small badges
   ========================================================================== */

const PROJECTS = [
  {
    title: "Example Project (delete me)",
    page: "projects/project-template.html",
    image: "assets/img/placeholder.svg",
    category: "Category",
    date: "Term Year",
    summary: "One or two sentences on what the project was and the result. Replace this example with your first real project.",
    tags: ["Tool 1", "Tool 2", "Skill"]
  },
];


/* ---- Builds the cards. You don't need to edit below this line. ---- */
(function () {
  const grid = document.getElementById("project-grid");
  if (!grid) return;

  if (PROJECTS.length === 0) {
    grid.innerHTML = '<p class="empty-note">Projects coming soon.</p>';
    return;
  }

  const esc = (s) => String(s).replace(/[&<>"]/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  grid.innerHTML = PROJECTS.map((p) => `
    <a class="project-card" href="${esc(p.page)}">
      <img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy">
      <div class="project-body">
        <span class="project-meta">${esc(p.category)} · ${esc(p.date)}</span>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.summary)}</p>
        <ul class="tags">${(p.tags || []).map((t) => `<li class="tag">${esc(t)}</li>`).join("")}</ul>
        <span class="project-more">Read project →</span>
      </div>
    </a>`).join("");
})();
