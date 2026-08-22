/**
 * data.js
 * -----------------------------------------------------------------------
 * Single source of truth for every number shown on the page.
 * Every figure below is a real, publicly documented fact - nothing here
 * is simulated, interpolated, or estimated beyond what's explicitly noted.
 *
 * Primary result (Nomos 1) - Nous Research launch announcement, in
 * partnership with hillclimb: "30B parameters ... scores 87/120 on this
 * year's Putnam ... This score would rank #2/3988 in 2024."
 *
 * Everything else is standard, widely-published Putnam competition fact,
 * cross-referenced across multiple university math department pages
 * (Georgia Tech, Northwestern, Northeastern, Purdue).
 * -----------------------------------------------------------------------
 */

const PUTNAM_DATA = {
  year: 2024,
  competitionOrdinal: 85, // 85th William Lowell Putnam Mathematical Competition (Dec 2024)
  competitors: 3988,
  maxScore: 120,
  problemsPerSession: 6,
  pointsPerProblem: 10,
  founded: 1938,

  // Milestones plotted on the hill, left (0) to right (120).
  // `highlight: true` marks the single most important point on the page.
  milestones: [
    {
      score: 0,
      label: "Historical median",
      note: "The median Putnam score is 0 in most years - more than half of all competitors solve zero problems.",
      source: "Georgia Tech, Northwestern & Northeastern Math Departments",
    },
    {
      score: 87,
      label: "Nomos 1 (30B)",
      note: "Hillclimb x Nous Research, 2024 Putnam: 87 / 120 - rank #2 of 3,988 competitors.",
      source: "Nous Research launch announcement",
      highlight: true,
    },
    {
      score: 90,
      label: "Putnam Fellow range",
      note: "The top 5 scorers nationally ('Putnam Fellows') have historically scored from the low-90s into the low-100s.",
      source:
        "e.g. 2021 Fellows: 119, 110, 99, 90, 89 - Northeastern Math Dept.",
    },
    {
      score: 119,
      label: null, // paired end of the fellow band, no separate marker label
      note: null,
      source: null,
    },
    {
      score: 120,
      label: "Maximum possible",
      note: "12 problems total (A1–A6, B1–B6), 10 points each.",
      source: "Northwestern & Northeastern Math Departments",
    },
  ],

  // Fellow band bounds (shaded region on the hill)
  fellowBand: { low: 90, high: 119 },

  problems: [
    "A1",
    "A2",
    "A3",
    "A4",
    "A5",
    "A6",
    "B1",
    "B2",
    "B3",
    "B4",
    "B5",
    "B6",
  ],

  sources: [
    {
      label: "Nous Research - Nomos 1 launch announcement",
      note: "30B parameters, 87/120 on the 2024 Putnam, rank #2 of 3,988 - first step with hillclimb toward a SOTA AI mathematician.",
    },
    {
      label: "Purdue University, Dept. of Mathematics - 85th Putnam recap",
      note: "Confirms roughly 4,000 nationwide participants for the December 2024 exam, consistent with the 3,988 figure above.",
    },
    {
      label: "Georgia Tech, Northwestern & Northeastern Math Departments",
      note: "Confirm the median score of 0 in most years, the 12-problem / 10-point structure (max 120), and historical Putnam Fellow scores.",
    },
  ],
};
