/* ============================================================
   Shared data + localStorage persistence layer
   Used by every page: index, projects, skills, contact
   ============================================================ */

const PROJECTS = [
  {
    id: "daily-dabba",
    title: "The Daily Dabba",
    version: "v1.2 · shipped Feb 2026",
    date: "2026-02-10",
    category: "E-commerce",
    complexity: 2,
    desc: "A food delivery site with form validation, a responsive menu layout, and a working cart system built in vanilla JS.",
    tags: ["HTML", "CSS", "JavaScript", "Form Validation"],
    link: "#"
  },
  {
    id: "haveli-stays",
    title: "Haveli Stays",
    version: "v1.0 · shipped Mar 2026",
    date: "2026-03-18",
    category: "Booking",
    complexity: 4,
    desc: "A heritage hotel booking site with an image carousel, a room-finder quiz, and live weather pulled from the Open-Meteo API.",
    tags: ["JavaScript", "API Integration", "Carousel"],
    link: "#"
  },
  {
    id: "ironclad",
    title: "Ironclad Strength Co.",
    version: "v1.0 · shipped Jan 2026",
    date: "2026-01-22",
    category: "Landing Page",
    complexity: 3,
    desc: "A self-directed gym website with an animated SVG hero, themed membership tiers, and scroll-reveal animations, built single-file.",
    tags: ["SVG", "CSS Animation", "Scroll Reveal"],
    link: "#"
  },
  {
    id: "marginalia",
    title: "Marginalia",
    version: "v1.0 · shipped Jul 2026",
    date: "2026-07-02",
    category: "E-commerce",
    complexity: 4,
    desc: "A secondhand bookshop with a filterable catalog, a cart drawer, and a checkout form with live validation.",
    tags: ["JavaScript", "Cart System", "Form Validation"],
    link: "#"
  }
];

const SKILLS = {
  "Core": [
    { name: "HTML5", level: 90 },
    { name: "CSS3 (Flexbox, Grid, animation)", level: 85 },
    { name: "JavaScript (ES6+, DOM)", level: 80 }
  ],
  "Applied": [
    { name: "Responsive design", level: 85 },
    { name: "Form validation & UX states", level: 80 },
    { name: "API integration (fetch, REST)", level: 70 },
    { name: "Local storage & client-side state", level: 75 }
  ],
  "Tooling": [
    { name: "Git & GitHub", level: 70 },
    { name: "Browser dev tools / debugging", level: 78 }
  ]
};

/* ---------------- storage helpers ---------------- */
const STORE_KEYS = {
  theme: "portfolio:theme",
  bookmarks: "portfolio:bookmarks",
  filters: "portfolio:project-filters",
  draft: "portfolio:contact-draft"
};

function safeGet(key, fallback){
  try{
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  }catch(e){
    return fallback;
  }
}
function safeSet(key, value){
  try{
    localStorage.setItem(key, JSON.stringify(value));
  }catch(e){ /* storage unavailable or full — fail silently, UI still works in-memory */ }
}

/* ---------------- theme ---------------- */
function applyTheme(theme){
  document.documentElement.setAttribute('data-theme', theme);
  const btn = document.getElementById('themeToggle');
  if(btn) btn.textContent = theme === 'light' ? '☾' : '☀';
}
function initTheme(){
  const saved = safeGet(STORE_KEYS.theme, 'dark');
  applyTheme(saved);
  const btn = document.getElementById('themeToggle');
  if(btn){
    btn.addEventListener('click', ()=>{
      const current = document.documentElement.getAttribute('data-theme') || 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      safeSet(STORE_KEYS.theme, next);
    });
  }
}

/* ---------------- bookmarks (persist across every page) ---------------- */
function getBookmarks(){
  return safeGet(STORE_KEYS.bookmarks, []);
}
function toggleBookmark(id){
  let marks = getBookmarks();
  if(marks.includes(id)){
    marks = marks.filter(m=>m!==id);
  } else {
    marks.push(id);
  }
  safeSet(STORE_KEYS.bookmarks, marks);
  updateSavedPill();
  return marks;
}
function updateSavedPill(){
  const el = document.getElementById('savedCount');
  if(el) el.textContent = getBookmarks().length;
}

/* ---------------- active nav link ---------------- */
function markActiveNav(){
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav.primary a').forEach(a=>{
    if(a.getAttribute('href') === path) a.classList.add('active');
  });
}

/* ---------------- init on every page ---------------- */
document.addEventListener('DOMContentLoaded', ()=>{
  initTheme();
  updateSavedPill();
  markActiveNav();
});
