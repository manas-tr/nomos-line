/**
 * main.js
 * -----------------------------------------------------------------------
 * Wires data.js -> DOM. Renders the static content blocks, builds the
 * hill visualization, and handles interaction (tooltips, scroll-triggered
 * animation). Plain DOM APIs throughout.
 * -----------------------------------------------------------------------
 */

document.addEventListener("DOMContentLoaded", function () {
  renderProblemGrid(PUTNAM_DATA);
  renderSources(PUTNAM_DATA);

  const viz = HillViz.build(PUTNAM_DATA);
  wireTooltips();
  wireScrollTrigger(viz, PUTNAM_DATA);
});

function renderProblemGrid(data) {
  const grid = document.getElementById("problemGrid");
  data.problems.forEach((p) => {
    const cell = document.createElement("div");
    cell.className = "problem-cell";
    cell.textContent = p;
    grid.appendChild(cell);
  });
}

function renderSources(data) {
  const list = document.getElementById("sourceList");
  data.sources.forEach((s) => {
    const li = document.createElement("li");
    const label = document.createElement("span");
    label.className = "src-label";
    label.textContent = s.label;
    li.appendChild(label);
    li.appendChild(document.createTextNode(" - " + s.note));
    list.appendChild(li);
  });
}

function wireTooltips() {
  const svg = document.getElementById("hill");
  const section = document.querySelector(".hill-section");
  const tooltip = document.getElementById("tooltip");

  function showTooltip(dot) {
    const note = dot.dataset.note;
    const source = dot.dataset.source;
    const label = dot.dataset.label;
    if (!note && !source) {
      // still show the label alone for minor milestones without extra note
      tooltip.innerHTML = "<strong>" + escapeHtml(label) + "</strong>";
    } else {
      tooltip.innerHTML =
        "<strong>" +
        escapeHtml(label) +
        "</strong><br>" +
        escapeHtml(note) +
        (source
          ? '<span class="tt-source">' + escapeHtml(source) + "</span>"
          : "");
    }

    const svgRect = svg.getBoundingClientRect();
    const sectionRect = section.getBoundingClientRect();
    const viewBoxWidth = 1000;
    const viewBoxHeight = 620;
    const scaleX = svgRect.width / viewBoxWidth;
    const scaleY = svgRect.height / viewBoxHeight;

    const dotX = parseFloat(dot.dataset.x);
    const dotY = parseFloat(dot.dataset.y);

    const left = svgRect.left - sectionRect.left + dotX * scaleX;
    const top = svgRect.top - sectionRect.top + dotY * scaleY;

    tooltip.style.left = left + "px";
    tooltip.style.top = top + "px";
    tooltip.hidden = false;
  }

  function hideTooltip() {
    tooltip.hidden = true;
  }

  svg.addEventListener("mouseover", function (e) {
    const dot = e.target.closest(".milestone-dot");
    if (dot) showTooltip(dot);
  });
  svg.addEventListener("mouseout", function (e) {
    const dot = e.target.closest(".milestone-dot");
    if (dot) hideTooltip();
  });
  svg.addEventListener("focusin", function (e) {
    const dot = e.target.closest(".milestone-dot");
    if (dot) showTooltip(dot);
  });
  svg.addEventListener("focusout", function (e) {
    const dot = e.target.closest(".milestone-dot");
    if (dot) hideTooltip();
  });
}

function wireScrollTrigger(viz, data) {
  const section = document.querySelector(".hill-section");
  let played = false;

  if (!("IntersectionObserver" in window)) {
    // Graceful fallback: play it on load.
    viz.animateTo(87);
    return;
  }

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !played) {
          played = true;
          viz.animateTo(87);
          observer.disconnect();
        }
      });
    },
    { threshold: 0.4 },
  );

  observer.observe(section);
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str == null ? "" : str;
  return div.innerHTML;
}
