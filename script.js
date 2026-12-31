"use strict";

// All project content remains visible and usable if JavaScript is disabled.
const filters = document.querySelector(".filters");
const buttons = [...document.querySelectorAll("[data-filter]")];
const projects = [...document.querySelectorAll(".project[data-status]")];
const status = document.getElementById("filter-status");

function filterProjects(filter) {
  let visible = 0;
  for (const project of projects) {
    const show = filter === "all" || project.dataset.status === filter;
    project.hidden = !show;
    if (show) visible++;
  }
  for (const button of buttons) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
  }
  status.textContent = `Showing ${visible} of ${projects.length} projects.`;
}

if (filters && status && buttons.length && projects.length) {
  filters.hidden = false;
  for (const button of buttons) {
    button.addEventListener("click", () => filterProjects(button.dataset.filter));
  }
}

// The skill labels remain readable even if the third-party logo service is unavailable.
for (const image of document.querySelectorAll(".chip img")) {
  const removeBrokenIcon = () => { image.hidden = true; };
  image.addEventListener("error", removeBrokenIcon, { once: true });
  if (image.complete && !image.naturalWidth) removeBrokenIcon();
}
