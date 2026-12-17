// Seed content taken from https://interactup.in/ (Dec 2026). UI-only site: no backend.
// Mock values (team profile, streak progress) are marked MOCK.

export const BRAND = {
  name: "INTERACTUP",
  tag: "IU // 2026",
  eyebrow: "INDIA'S LARGEST YOUTH NETWORK",
  tagline: "Accelerating Potential",
  quote: "You don't have to be great to start, but you have to start to be great.",
  positioning:
    "A 100% free global public speaking & leadership community for students across every discipline, working professionals and founders.",
  footer: "© 2026 InteractUp Community. Created for students and builders.",
};

export const KPIS = [
  { v: "45+", l: "COLLEGES" },
  { v: "6000+", l: "YOUNG MINDS" },
  { v: "100+", l: "EVENTS" },
];

export const HOME_CARDS = [
  { num: "01", title: "What it's about", body: "A national platform for young minds to learn, collaborate and lead. Free, forever.", bg: "var(--lime)", fg: "var(--ink)" },
  { num: "02", title: "Everything under a roof", body: "13 ecosystems: speaking, careers, startups, theatre, branding, wellbeing and more.", bg: "var(--paper-raised)", fg: "var(--ink)" },
  { num: "03", title: "Active comps", body: "National competitions and case leagues running right now. Jump in, build, ship.", bg: "var(--ink)", fg: "var(--white)" },
  { num: "04", title: "Work promos", body: "Internships, freelancing pathways and live projects with partner companies.", bg: "var(--orange)", fg: "var(--ink)" },
];

export const ECOSYSTEMS = [
  { title: "Core Student Community", focus: "Mock Interviews & Contests" },
  { title: "InteractUp Professionals", focus: "Networking & Career Moves" },
  { title: "Fluency & Weekend Sessions", focus: "Soft & Interpersonal Skills" },
  { title: "Mind Nutrients", focus: "Valuations, AI & Strategy" },
  { title: "Live Projects", focus: "Audits, Research & Corporate" },
  { title: "InspireTalk", focus: "Leaders & Founders" },
  { title: "Theatre Group", focus: "Stage Acting & Expression" },
  { title: "LinkedIn Personal Branding", focus: "Profile & Audience Growth" },
  { title: "Blueprint Syndicate", focus: "Build & Test New Ideas" },
  { title: "Start-Up Group", focus: "Funding Expos & Summits" },
  { title: "Connect Circle", focus: "Friendships & Wellbeing" },
  { title: "InteractUp Social", focus: "Schools & Community Care" },
  { title: "InteractUp International", focus: "Global Delegates & Summits" },
];

export const GALLERY_FILTERS = ["All", "Leader Talks", "Debates & Battles", "Reels", "Workshops"] as const;

// Placeholder slots: drop real photos into /public/gallery and set `src`.
export const GALLERY = [
  { id: 1, title: "InspireTalk: founders on stage", cat: "Leader Talks", src: "" },
  { id: 2, title: "National debate finals", cat: "Debates & Battles", src: "" },
  { id: 3, title: "30-second booth reels", cat: "Reels", src: "" },
  { id: 4, title: "LinkedIn branding workshop", cat: "Workshops", src: "" },
  { id: 5, title: "Mock press round", cat: "Debates & Battles", src: "" },
  { id: 6, title: "Bangalore Connect Circle mixer", cat: "Reels", src: "" },
  { id: 7, title: "Campus chapter launch", cat: "Leader Talks", src: "" },
  { id: 8, title: "Storytelling lab", cat: "Workshops", src: "" },
];

export const IMMERSION = {
  name: "University Immersion Program",
  edition: "New Delhi Edition",
  tagline: "Where academic theory meets real-world execution.",
  facts: [
    { v: "2–7", l: "DAYS, FLEXIBLE" },
    { v: "20+", l: "STUDENTS / COHORT" },
    { v: "₹3,000", l: "FROM / STUDENT / DAY" },
  ],
  cycle: ["Applied Simulation", "Facilitated Debrief", "360° Observation", "Faculty Insights"],
  competencies: [
    "Leadership & Decision-Making",
    "Teamwork & Collaboration",
    "Critical Thinking & Logic",
    "Communication & Negotiation",
    "Creativity & Innovation",
    "Adaptability & Composure",
    "Entrepreneurial Initiative",
    "Analytical & Data Reasoning",
    "Digital & Technical Fluency",
    "Ethical Judgement",
    "Executive Stage Presence",
    "Crisis & Resource Management",
  ],
};

export const ANNOUNCEMENTS = [
  { date: "MAY 2026", tag: "SLOTS", title: "Mrs. Shukla's Fluency Chapters: Mon/Wed slots open", body: "Batch cap of 4. Only 2 slots left." },
  { date: "MAY 2026", tag: "MEETUP", title: "Bangalore Connect Circle mixer", body: "Offline city mixer for members. Friendships, wellbeing, real conversations." },
  { date: "MAY 2026", tag: "MILESTONE", title: "InteractUp crosses 5,000 confident builders", body: "400+ casing outlines solved. 300+ students helped past stage anxiety." },
];

export const BOOTH = {
  title: "30-Second Speaker Booth",
  pitch: "Ditch the speech jitters. Get a spontaneous topic, speak for 30 seconds, get an instant confidence scorecard.",
  seconds: 30,
  metrics: ["Fluency Score", "Topic Relevance", "Pace (WPM)", "Filler Words"],
  topics: [
    "Is doom-scrolling the new smoking?",
    "Should college attendance be optional?",
    "AI will make you lazier, or sharper?",
    "The most underrated skill nobody teaches",
    "Hustle culture is overrated",
    "Your city in 2040",
    "Would you rather be famous or respected?",
    "Group projects build character. Agree?",
  ],
};

export const STREAK = {
  title: "Certificate Streak System",
  rules: [
    "Show up to sessions to grow your streak.",
    "Losing a round never resets your rank.",
    "Every tier unlocks a LinkedIn-verifiable certificate with a verification ID.",
  ],
  tiers: [
    { name: "Newcomer", at: 0 },
    { name: "Speaker", at: 5 },
    { name: "Orator", at: 15 },
    { name: "Leader", at: 30 },
  ],
  // MOCK user progress
  current: 7,
  best: 12,
  week: [true, true, false, true, true, true, false],
};

// MOCK team profile for the watch "Profile" app.
export const TEAM_PROFILE = {
  team: "Team Asterisk",
  chapter: "Campus Chapter, New Delhi",
  points: 1240,
  rank: 18,
  members: [
    { name: "Member One", role: "Captain" },
    { name: "Member Two", role: "Speaker" },
    { name: "Member Three", role: "Researcher" },
    { name: "Member Four", role: "Designer" },
  ],
  badges: ["Gold Badge", "First Pitch", "Debate Finalist"],
};

export const CIRCLE_MATCH = {
  title: "Find Your Circle",
  questions: [
    { q: "Who are you right now?", options: ["Undergraduate", "Postgraduate", "Founder", "Working Professional", "Creative"] },
    { q: "What do you want to get better at?", options: ["Speaking", "Branding", "Wellness", "Casing", "Pitching"] },
    { q: "How much time can you give each week?", options: ["1–2 hours", "3–5 hours", "6+ hours"] },
  ],
  // Priority answer -> recommended circle (index into ECOSYSTEMS titles).
  results: {
    Speaking: { circle: "Fluency & Weekend Sessions", why: "JAM, debate, mock press and storytelling rounds until the stage feels like home." },
    Branding: { circle: "LinkedIn Personal Branding", why: "Grow your profile and audience with people doing the same, every week." },
    Wellness: { circle: "Connect Circle", why: "Friendships and wellbeing first. Offline mixers and small circles." },
    Casing: { circle: "Mind Nutrients", why: "Valuations, AI and strategy in 10-minute peer-taught sprints." },
    Pitching: { circle: "Start-Up Group", why: "Pitch, test MVPs, meet co-founders and get to funding expos." },
  } as Record<string, { circle: string; why: string }>,
};

export const STARTUP_LAUNCH = {
  title: "Startup Launch",
  line: "Turn theories into real execution.",
  pillars: [
    { t: "Weekly check-ins", d: "Peer accountability every week. Ship something, show it." },
    { t: "MVP testing", d: "A global testing ground of 6000+ young minds for your idea." },
    { t: "Co-founder match", d: "Meet builders who complete your skill set." },
    { t: "Venture pitching", d: "Pitch at funding expos and summits." },
  ],
  cta: { label: "Submit your pitch", href: "https://forms.gle/HYiU5XBBmQqhFTzx6" },
};

export const MIND_NUTRIENTS = {
  title: "Mind Nutrients",
  line: "Weekly peer-learning batches. Invite only.",
  how: [
    { t: "Groups of 6–7", d: "Small batches so everyone talks." },
    { t: "10-minute teach", d: "Each member teaches one topic in 10 minutes." },
    { t: "Valuations, AI & strategy", d: "Topics that sharpen how you think about business." },
  ],
  cta: { label: "Apply for a batch", href: "https://forms.gle/HPDf9FKAobU9k91t7" },
};

export const IMPACT_BRAND = {
  title: "Impact & Brand",
  line: "A pan-India ecosystem across 6000+ young minds and 45+ campuses.",
  audiences: [
    { t: "Students", d: "Leadership, careers & real execution." },
    { t: "Working professionals", d: "Domain circles, wealth & meetups." },
    { t: "Startups & builders", d: "Funding, summits & a global testing ground." },
  ],
  collabs: [
    "College / Campus Chapter",
    "Pan-India Live Projects & Field Audits",
    "Branded Competitions & Youth Awareness",
  ],
  liveProjects: ["Mystery Audit", "Fixed Asset Audit", "Stock Audit", "Market & Youth Research", "Campus Activation", "Corporate Collaborations"],
  cities: ["Delhi NCR", "Mumbai", "Bengaluru", "Pune", "Kolkata", "Tier-2/3 hubs"],
  cta: { label: "Partner on WhatsApp", href: "https://wa.me/918383848516" },
};

export const SOCIALS = [
  { label: "WhatsApp community", href: "https://chat.whatsapp.com/HrgxdxPQEn9DAlp4PFH6d0" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/interactup/" },
  { label: "Instagram", href: "https://www.instagram.com/interactup/" },
];
