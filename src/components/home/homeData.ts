// All values in this file are MOCK unless noted.

// MOCK proj tracks (replicates reference numbers)
export const TRACKS = [
  { name: "Creative Tech", pct: 78, tags: ["Creative", "Creative Tech"], count: "100+", trend: "+79%" },
  { name: "Community Build", pct: 40, tags: ["Business", "Educative", "Ecosystems"], count: "3K", trend: "+79%" },
  { name: "Street Culture", pct: 56, tags: ["Produce", "Social Impact"], count: "25", trend: "+79%" },
  { name: "Social Impact", pct: 64, tags: ["Social", "Community"], count: "40+", trend: "+79%" },
];

// MOCK competitions: ms from page load until each one ends
export const COMPS = [
  { name: "National Summit 2026", registered: "6000+", endsInMs: ((3 * 60 + 25) * 60 + 13) * 1000, people: ["AK", "RS", "MP"] },
  { name: "Creator's Festival", registered: "6000+", endsInMs: ((2 * 60 + 25) * 60 + 28) * 1000, people: ["JD", "SN", "TV"] },
];

export const PROMS = [
  { label: "Portfolio Tracks", href: "/misc/startup-launch", level: 4 },
  { label: "Brand Partnerships", href: "/misc/impact-brand", level: 3 },
  { label: "Student Initiatives", href: "/misc/impact-brand", level: 3 },
];

// MOCK ring levels (0-1) for the KPI gauges, in KPIS order (colleges, minds, events)
export const KPI_LEVELS = [0.62, 0.86, 0.74];


export const TOP_LINKS = [
  { label: "Explore", href: "/misc" },
  { label: "Events", href: "/gallery" },
  { label: "Initiatives", href: "/misc/impact-brand" },
  { label: "Community", href: "/misc/circle-match" },
];
