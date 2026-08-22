/**
 * hill.js
 * -----------------------------------------------------------------------
 * Hand-built SVG rendering engine for the score "climb". No chart library,
 * no canvas, no external dependency - just SVG path geometry and the
 * standard DOM path APIs (getTotalLength / getPointAtLength).
 *
 * Core idea: a single ascending bezier curve represents scores 0 (bottom
 * left) through 120 (top, the "peak"). A score is converted to a point on
 * that curve by measuring what fraction of the path's *arc length*
 * corresponds to score/maxScore, then sampling that length with
 * getPointAtLength(). Because the curve isn't straight, arc-length
 * sampling (not raw bezier-t sampling) is what keeps the score axis
 * visually linear along the climb.
 * -----------------------------------------------------------------------
 */

const HillViz = (function () {
  const NS = "http://www.w3.org/2000/svg";

  // Matches style.css exactly - hardcoded here rather than read via
  // var(--x) so the SVG renders identically regardless of CSS load order.
  const COLORS = {
    accent: "#b5502e",
    ink: "#1a1a17",
    faint: "#8f8f88",
    band: "rgba(181, 80, 46, 0.08)",
    dotFill: "#ffffff",
  };

  // Ascending, data-bearing climb: (60,540) = score 0 to (760,80) = score 120
  const CLIMB_D = "M60,540 C300,520 500,300 760,80";
  // Purely decorative continuation past the peak - never used for data math
  const DESCENT_D = "M760,80 C850,120 920,220 960,300";

  function build(data) {
    const climbPath = document.getElementById("climbPath");
    const climbFill = document.getElementById("climbPathFill");
    const descentPath = document.getElementById("descentPath");
    const milestonesG = document.getElementById("milestones");
    const fellowBandG = document.getElementById("fellowBand");
    const climber = document.getElementById("climber");

    climbPath.setAttribute("d", CLIMB_D);
    climbFill.setAttribute("d", CLIMB_D);
    descentPath.setAttribute("d", DESCENT_D);

    const totalLength = climbPath.getTotalLength();
    climbFill.style.strokeDasharray = String(totalLength);
    climbFill.style.strokeDashoffset = String(totalLength); // hidden until animated

    function pointForScore(score) {
      const clamped = Math.max(0, Math.min(data.maxScore, score));
      const frac = clamped / data.maxScore;
      return climbPath.getPointAtLength(frac * totalLength);
    }

    drawFellowBand(fellowBandG, data, pointForScore);
    drawMilestones(milestonesG, data, pointForScore);

    function animateTo(score, duration) {
      duration = duration || 1700;
      const clamped = Math.max(0, Math.min(data.maxScore, score));
      const targetFrac = clamped / data.maxScore;
      const startTime = performance.now();
      climber.setAttribute("opacity", "1");
      climber.setAttribute("fill", COLORS.ink);

      function ease(t) {
        return 1 - Math.pow(1 - t, 3); // cubic ease-out
      }

      function frame(now) {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = ease(t);
        const currentFrac = targetFrac * eased;
        const currentLen = currentFrac * totalLength;
        climbFill.style.strokeDashoffset = String(totalLength - currentLen);
        const p = climbPath.getPointAtLength(currentLen);
        climber.setAttribute("cx", p.x);
        climber.setAttribute("cy", p.y);
        if (t < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }

    return { pointForScore, animateTo, totalLength };
  }

  function drawFellowBand(container, data, pointForScore) {
    if (!data.fellowBand) return;
    const { low, high } = data.fellowBand;
    const pLow = pointForScore(low);
    const pHigh = pointForScore(high);
    const x1 = Math.min(pLow.x, pHigh.x);
    const x2 = Math.max(pLow.x, pHigh.x);

    const band = document.createElementNS(NS, "rect");
    band.setAttribute("x", String(x1 - 6));
    band.setAttribute("y", "60");
    band.setAttribute("width", String(x2 - x1 + 12));
    band.setAttribute("height", "500");
    band.setAttribute("fill", COLORS.band);
    container.appendChild(band);
  }

  function drawMilestones(container, data, pointForScore) {
    data.milestones.forEach((m) => {
      if (!m.label) return; // unlabeled points (e.g. band endpoints) are skipped visually
      const p = pointForScore(m.score);
      const r = m.highlight ? 6 : 4;

      const dot = document.createElementNS(NS, "circle");
      dot.setAttribute("cx", String(p.x));
      dot.setAttribute("cy", String(p.y));
      dot.setAttribute("r", String(r));
      dot.setAttribute("fill", m.highlight ? COLORS.accent : COLORS.dotFill);
      dot.setAttribute("stroke", m.highlight ? COLORS.accent : COLORS.faint);
      dot.setAttribute("stroke-width", "2");
      dot.setAttribute("class", "milestone-dot");
      dot.setAttribute("tabindex", "0");
      dot.setAttribute("role", "button");
      dot.setAttribute("aria-label", m.label + (m.note ? ": " + m.note : ""));
      dot.dataset.label = m.label;
      dot.dataset.note = m.note || "";
      dot.dataset.source = m.source || "";
      dot.dataset.x = String(p.x);
      dot.dataset.y = String(p.y);
      container.appendChild(dot);

      const text = document.createElementNS(NS, "text");
      const labelX = p.x + (m.highlight ? 12 : 9);
      const labelY = p.y - (m.highlight ? 14 : 10);
      text.setAttribute("x", String(labelX));
      text.setAttribute("y", String(labelY));
      text.setAttribute(
        "class",
        "milestone-label" + (m.highlight ? " highlight" : ""),
      );
      text.textContent = m.highlight ? m.score + " · " + m.label : m.label;
      container.appendChild(text);
    });
  }

  return { build };
})();
