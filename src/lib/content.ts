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

export const GALLERY_FILTERS = ["All", "Leader Talks", "Debates & Battles", "Reels & Clips", "Workshops & Meetups"] as const;

// Real items from https://interactup.in/gallery. Photos are in /public/gallery; reels stream from the live site.
export const GALLERY = [
  { id: 1, title: "Mock Press: Samay Raina Simulation", cat: "Reels & Clips", src: "https://interactup.in/assets/gallery/mock_press_samay.mp4", desc: "A highly entertaining mock press session demonstrating confident humor, body language, and spontaneous speech skills." },
  { id: 2, title: "Mock Press: Rahul Gandhi Simulation", cat: "Reels & Clips", src: "https://interactup.in/assets/gallery/mock_press_rahul.mp4", desc: "An incredible mock press event where student builders roleplay press conferences under extreme cross-examination." },
  { id: 3, title: "Reel: JAM 2.0 Speaking Clash", cat: "Reels & Clips", src: "https://interactup.in/assets/gallery/jam_reel_1.mp4", desc: "High-energy visual recap of student builders crushing stage anxiety in 60-second impromptu games." },
  { id: 4, title: "Reel 2: JAM 2.0 Speaking Clash", cat: "Reels & Clips", src: "https://interactup.in/assets/gallery/jam_reel_2.mp4", desc: "Fast-paced Just A Minute (JAM) rounds showcasing rapid upskilling and stage presence." },
  { id: 5, title: "Inspire Talk: Agam Agarwal", cat: "Leader Talks", src: "/gallery/inspire_agam.png", desc: "Tech Lead Agam Agarwal shares keys to scaling operations and cracking software mastermind frameworks." },
  { id: 6, title: "Inspire Talk: Rajeev Tiwari", cat: "Leader Talks", src: "/gallery/inspire_rajeev.png", desc: "VP-level strategic insights on leading teams, driving execution, and launching soft-skill growth hubs." },
  { id: 7, title: "Leader Talk: CA & CFA Elite", cat: "Leader Talks", src: "/gallery/cfa_talk.png", desc: "An open masterclass exploring operational rigor and structured corporate problem-solving, welcoming learners across every stream." },
  { id: 8, title: "Leader Talk: HR Lead, Volvo India", cat: "Leader Talks", src: "/gallery/volvo_talk.png", desc: "Deep dive into recruitment psychology, resume casing reviews, and building corporate communication value." },
  { id: 9, title: "Leader Talk: VP, Paytm", cat: "Leader Talks", src: "/gallery/paytm_talk.png", desc: "Tech operations, scaling customer products, and starting up as early-stage Gen-Z builders." },
  { id: 10, title: "Leader Talk: Darpan Vashishtha", cat: "Leader Talks", src: "/gallery/darpan_talk.png", desc: "Corporate career blueprints, imposter syndrome elimination, and structured personal branding strategies." },
  { id: 11, title: "Leader Talk: VP, Bain & Company", cat: "Leader Talks", src: "/gallery/bain_talk.png", desc: "Case interview frameworks, casing essentials, and operations mastery from a top-tier consulting leader." },
  { id: 12, title: "Intense Speaking Battle", cat: "Debates & Battles", src: "/gallery/speaking_battle_intense.png", desc: "A high-energy impromptu debating tournament designed to help students eliminate speaking anxiety." },
  { id: 13, title: "Weekly Speaking Battle", cat: "Debates & Battles", src: "/gallery/speaking_battle.png", desc: "Weekend active showcases where builders practice impromptu debates under Mrs. Shweta Shukla's coaching." },
  { id: 14, title: "The Orator's Arena Tournament", cat: "Debates & Battles", src: "/gallery/orators_arena.png", desc: "Public speaking battles structured with dynamic topics and peer-evaluated scoring feedback." },
  { id: 15, title: "Turncoat Debate Challenge", cat: "Debates & Battles", src: "/gallery/turncoat.png", desc: "Impromptu turncoat round practice to boost mental agility and conquer stage fear in 3 days." },
  { id: 16, title: "Hustle & Market Masterclass", cat: "Workshops & Meetups", src: "/gallery/hustle_market.png", desc: "Interactive marketing strategies, brand cases, and collaborative startup ideation check sheets." },
  { id: 17, title: "CV Review & Mock Interviews", cat: "Workshops & Meetups", src: "/gallery/cv_review.png", desc: "One-on-one resume feedback directories and casing nutrients to unlock top-tier jobs." },
  { id: 18, title: "Professional Meetup Bangalore", cat: "Workshops & Meetups", src: "/gallery/meetup_bangalore.png", desc: "Offline city networking mixer bringing students and professionals from every academic and career stream together in Bangalore." },
  { id: 19, title: "StartUp to ScaleUp: Satya Mehta", cat: "Workshops & Meetups", src: "/gallery/startup_scaleup.png", desc: "Founding operations checklists, minimum viable products, and pitch frameworks for early-stage builders." },
];

export const IMMERSION = {
  eyebrow: "INSTITUTIONAL EXPERIENTIAL LEARNING • NEW DELHI",
  headline: ["Where academic theory meets", "real-world execution."],
  intro:
    "InteractUp partners with universities and colleges to deliver customizable, multi-day immersion programmes in New Delhi—combining live market challenges, strategic mind games, and structured behavioural observation.",
  whatsapp: "918383848516",
  ratePerDay: 3000,
  facts: [
    { l: "DURATION", v: "2–7 Days (Flexible)" },
    { l: "COHORT SIZE", v: "20+ Students" },
    { l: "LOCATION", v: "New Delhi" },
    { l: "STARTING FROM", v: "₹3,000 / student / day" },
  ],
  sections: [
    { id: "pedagogy", label: "Pedagogy" },
    { id: "workshops", label: "Workshops" },
    { id: "simulations", label: "Simulations" },
    { id: "delhi", label: "Delhi Exposure" },
    { id: "itinerary", label: "Itinerary" },
    { id: "investment", label: "Investment" },
  ],
  cycle: [
    { name: "Applied Simulation", body: "Students navigate ambiguous briefs, live markets, and constrained resources." },
    { name: "Facilitated Debrief", body: "External trainers dissect decision-making, biases, and team dynamics after each round." },
    { name: "360° Observation", body: "Continuous tracking of leadership, composure, and analytical clarity beyond grades." },
    { name: "Faculty Insights", body: "Partner institutions receive a qualitative cohort summary of strengths and growth areas." },
  ],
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
  workshops: [
    { name: "Personality & Leadership Workshops", body: "Expert-led sessions with external trainers focused on self-awareness and executive presence." },
    { name: "AdMack", body: "Transform an unexpected product brief into a persuasive, high-impact advertising campaign." },
    { name: "Business Pitch", body: "Convert a raw concept into a structured, defensible business pitch under time constraints." },
    { name: "The Spotlight Arena & Creative Showdown", body: "Spontaneous public speaking on stage alongside unconventional team execution challenges." },
  ],
  assessment: [
    "Leadership & Ownership",
    "Confidence & Expression",
    "Initiative & Risk-Taking",
    "Emotional Intelligence",
    "Negotiation & Tact",
    "Pressure Decisions",
    "Team Accountability",
    "Final Standings & Awards",
  ],
  market: [
    "Entrepreneurial Opportunity Spotting",
    "Quantitative Pricing & Margins",
    "Live Stakeholder Negotiation",
    "Resource & Capital Optimisation",
    "Customer & Market Discovery",
    "Digital & Pitch Analytics",
  ],
  gameFilters: [
    { id: "all", label: "All (10)" },
    { id: "strategy", label: "Strategy & Logic" },
    { id: "technical", label: "Technical & Market" },
    { id: "leadership", label: "Leadership & Ethics" },
  ],
  games: [
    { title: "The Sealed Brief", cat: "strategy", focus: "Information-Based Strategy", fit: "All Disciplines", desc: "Teams decode incomplete briefs under shifting constraints to formulate a coherent, defensible strategy." },
    { title: "Blind Commander", cat: "leadership", focus: "Communication & Coordination", fit: "Management & Engineering", desc: "Tests clarity, trust, and precision when operational instructions must flow without direct visual contact." },
    { title: "Survival Simulation", cat: "strategy", focus: "Resource Management", fit: "All Disciplines", desc: "Forces rapid prioritisation of scarce assets when every allocation carries an immediate trade-off." },
    { title: "Build Under Pressure", cat: "technical", focus: "Creative & Technical Execution", fit: "Engineering & Design", desc: "Combines rapid ideation with hands-on structural or workflow prototyping against a ticking clock." },
    { title: "The Great Negotiation", cat: "leadership", focus: "Strategic Decision-Making", fit: "Management, Law & Policy", desc: "Multi-party negotiation where teams balance competition, alliances, and InteractUp Credits." },
    { title: "The Final Code", cat: "strategy", focus: "Observation & Logic", fit: "All Disciplines", desc: "High-stakes analytical puzzle requiring sharp observation, pattern recognition, and teamwork." },
    { title: "The Market Pulse", cat: "technical", focus: "Quantitative & Pricing", fit: "Commerce & Management", desc: "Data-driven market simulation testing unit economics, demand forecasting, and margin strategy." },
    { title: "Digital & Tech Sprint", cat: "technical", focus: "Applied Technical Thinking", fit: "Computer Science & STEM", desc: "Teams architect a rapid digital workflow or AI-assisted solution for a real urban challenge." },
    { title: "Crisis Room Simulation", cat: "leadership", focus: "Crisis Leadership", fit: "Management & Media", desc: "Simulated PR, operational, and stakeholder emergencies requiring calm, decisive action." },
    { title: "Boardroom Ethics Dilemma", cat: "leadership", focus: "Ethical Judgement", fit: "Law, Policy & MBA", desc: "Evaluates principled decision-making when commercial incentives clash with stakeholder trust." },
  ],
  monuments: [
    { name: "India Gate", img: "india-gate", tag: "National Landmark", desc: "Iconic civic monument along Kartavya Path offering historical context and evening reflection." },
    { name: "Qutub Minar", img: "qutub-minar", tag: "UNESCO World Heritage", desc: "12th-century sandstone tower and archaeological complex showcasing Delhi's architectural evolution." },
    { name: "Humayun's Tomb", img: "humayuns-tomb", tag: "UNESCO World Heritage", desc: "Celebrated Mughal garden-tomb architecture providing rich historical and design perspective." },
    { name: "Lotus Temple", img: "lotus-temple", tag: "Architectural Icon", desc: "Expressionist white marble landmark surrounded by reflecting pools and quiet landscaped grounds." },
    { name: "Red Fort (Lal Qila)", img: "red-fort", tag: "UNESCO World Heritage", desc: "Historic Mughal citadel and national symbol of India's heritage (subject to itinerary timing)." },
  ],
  morePlaces: [
    { name: "Connaught Place", tag: "Commercial Hub", desc: "Premier business, retail, and architectural centre in the heart of New Delhi." },
    { name: "Janpath Market", tag: "Street Market", desc: "Vibrant street-market environment ideal for real-world negotiation and observation." },
    { name: "Pradhanmantri Sangrahalaya", tag: "Intellectual Hub", desc: "Interactive national museum chronicling modern Indian governance and leadership." },
    { name: "National Museum", tag: "Cultural Archive", desc: "Curated galleries spanning five millennia of art, history, and civilisational heritage." },
    { name: "Dilli Haat", tag: "Craft & Enterprise", desc: "Open-air craft bazaar showcasing regional artisans, micro-enterprise, and culinary diversity." },
    { name: "Lodhi Garden", tag: "Heritage Park", desc: "15th-century architectural park suited to outdoor reflection and group engagement." },
    { name: "Purana Qila & Rajghat", tag: "Historical Circuit", desc: "Additional heritage and memorial destinations tailored to your department's focus." },
  ],
  evenings: [
    { k: "Live Singer & Jamming", v: "Invited artist performance followed by an interactive student sing-along." },
    { k: "Open-Stage Showcase", v: "Informal platform for student expression and cross-team bonding." },
    { k: "Grand Finale & Awards", v: "Recognition of standout performers and InteractUp Credit honours." },
  ],
  pathways: [
    { k: "International Youth Summit (Dec Edition)", v: "Global themes, discussions, and cross-university collaboration." },
    { k: "Special Winners' Arena", v: "Top performers compete alongside winners from other InteractUp platforms." },
  ],
  itinerary: [
    {
      tab: "Day 1",
      title: "Day 1 — Arrival, Workshops & Market Kickoff",
      items: [
        "Early-morning arrival in New Delhi & accommodation check-in",
        "Orientation, icebreakers, and introductory team-building challenges",
        "Expert-led interactive workshop & personality-based activities",
        "Strategic competitions and initial Real Delhi Market Challenge",
        "Evening live singer performance with interactive jamming session",
      ],
    },
    {
      tab: "Day 2",
      title: "Day 2 — Market Mastery, Mind Games & Grand Finale",
      items: [
        "Practical market-based challenge execution & team competitions",
        "Curated mind games, technical sprints, and decision-making arenas",
        "Guided Delhi sightseeing & city exposure across key landmarks",
        "Open-stage student talent showcase & fun performances",
        "Grand Finale closing ceremony with awards, prizes & InteractUp Credits",
      ],
    },
    {
      tab: "Day 3 (Standard Check-Out)",
      title: "Day 3 — Morning Check-Out (For 2-Day Cohorts)",
      items: [
        "Accommodation check-out by 11:00 AM",
        "Group departure with faculty cohort debrief and post-immersion pathways",
      ],
    },
    {
      tab: "Extendable Days (Day 3–7+)",
      title: "Extendable Days (Day 3 to Day 7+) — Deep Immersion Modules",
      items: [
        "Corporate, startup, or NCR industry visits tailored to your academic department",
        "Extended multi-round hackathons, policy debates, or quantitative case competitions",
        "Additional Delhi cultural & intellectual circuits (Pradhanmantri Sangrahalaya, National Museum, Dilli Haat)",
        "Final-day Grand Finale, faculty feedback debrief, and departure",
      ],
    },
  ],
  coverage: [
    "Student accommodation arrangements",
    "Meals throughout the programme",
    "Structured immersion & market challenges",
    "Expert-led workshops & facilitators",
    "Behavioural tracking & InteractUp Credits",
    "Curated mind games & technical sprints",
    "Guided Delhi sightseeing itinerary",
    "On-ground coordination & all materials",
  ],
  outcomes: [
    "Stronger confidence & public communication",
    "Practical teamwork & leadership",
    "Sharper analytical decision-making",
    "Adaptability in unfamiliar environments",
    "Entrepreneurial & quantitative thinking",
    "Clear awareness of personal strengths",
    "Cross-campus & metropolitan exposure",
    "Access to future summits & arenas",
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
