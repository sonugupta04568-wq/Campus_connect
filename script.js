/* =========================================================
   CampusConnect — Interactive Scripts
   ========================================================= */

/* ---------- Mobile menu ---------- */
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

/* ---------- Sticky navbar shadow ---------- */
window.addEventListener("scroll", () => {
  const navbar = document.getElementById("navbar");
  navbar.style.boxShadow = window.scrollY > 20 ? "0 4px 18px rgba(15,28,58,0.08)" : "none";
});

/* ---------- Toast notification ---------- */
let toastTimer;
function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2600);
}

/* ---------- Notes & PYQ search + filter ---------- */
const searchInput = document.getElementById("noteSearch");
const filterSelect = document.getElementById("noteFilter");
const notesGrid = document.getElementById("notesGrid");
const notesEmpty = document.getElementById("notesEmpty");

function applyNotesFilter() {
  const query = searchInput.value.trim().toLowerCase();
  const category = filterSelect.value;
  let visible = 0;

  document.querySelectorAll(".note-card").forEach((card) => {
    const catOk = category === "all" || card.dataset.cat === category;
    const textOk = card.textContent.toLowerCase().includes(query);
    const show = catOk && textOk;
    card.style.display = show ? "" : "none";
    if (show) visible++;
  });

  notesEmpty.hidden = visible !== 0;
}

searchInput.addEventListener("input", applyNotesFilter);
filterSelect.addEventListener("change", applyNotesFilter);

/* ---------- AI Career Roadmap generator ---------- */
const roadmapForm = document.getElementById("roadmapForm");
const roadmapResult = document.getElementById("roadmapResult");
const roadmapList = document.getElementById("roadmapList");

const ROADMAPS = {
  sde: [
    "Master one language deeply (Python/Java/C++): syntax, OOP, data structures.",
    "Complete DSA — arrays, strings, linked lists, trees, graphs, DP. Solve 150+ problems.",
    "Build 2–3 full-stack projects (HTML/CSS/JS + a framework + database).",
    "Learn Git/GitHub, deploy projects and write clean, documented code.",
    "Practice 200+ coding problems on LeetCode (Easy → Medium → Hard).",
    "Prepare OS, DBMS, Networking fundamentals for interviews.",
    "Mock interviews with seniors/alumni + revise HR questions.",
    "Apply to internships & campus drives; target 1 internship before final year."
  ],
  data: [
    "Master Python + core libraries: NumPy, Pandas, Matplotlib.",
    "Learn Statistics & Probability essentials for data analysis.",
    "Understand SQL deeply — joins, aggregation, window functions.",
    "Machine Learning basics: regression, classification, clustering.",
    "Complete 2–3 end-to-end ML projects on real datasets.",
    "Learn deep learning foundations (TensorFlow/PyTorch) basics.",
    "Prepare ML interview questions + build a strong Kaggle profile.",
    "Apply for data/ML internships and contribute to open-source datasets."
  ],
  core: [
    "Build strong fundamentals in your core engineering subjects.",
    "Master engineering drawing, lab practices and simulation tools.",
    "Learn industry tools relevant to your branch (CAD, MATLAB, ANSYS, etc.).",
    "Work on a major real-world project in your final year.",
    "Prepare for core company aptitude + technical rounds (GATE-level basics).",
    "Get certifications in your domain (e.g., NPTEL, Coursera).",
    "Network with alumni working in core companies.",
    "Apply for PSU/core internships and campus drives."
  ],
  product: [
    "Understand product lifecycle: ideation, design, development, launch.",
    "Learn basics of UX/UI, market research and user psychology.",
    "Build case-study practice from real products you use daily.",
    "Master tools: Figma basics, analytics (Google Analytics), SQL.",
    "Create a product portfolio with 2–3 detailed case studies.",
    "Join product communities and follow PM blogs/podcasts.",
    "Practice product management interview frameworks (A/B testing, metrics).",
    "Apply for PM internships at startups and tech companies."
  ],
  higher: [
    "Focus on your core subjects — aim for high CGPA (8+) early.",
    "Start GATE preparation from 2nd–3rd year (subject-wise depth).",
    "Clear fundamentals: mathematics, core subjects, aptitude.",
    "Take mock tests regularly and analyse mistakes weekly.",
    "For MS abroad: prepare for GRE/TOEFL/IELTS and build a strong profile.",
    "Get 2–3 research projects / papers under professors' guidance.",
    "Secure strong letters of recommendation and internships.",
    "Apply to universities based on profile matching + deadlines."
  ]
};

roadmapForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const branch = document.getElementById("branch").value;
  const year = document.getElementById("year").value;
  const goal = document.getElementById("goal").value;

  const baseSteps = ROADMAPS[goal] || ROADMAPS.sde;
  const yearNames = { 1: "1st", 2: "2nd", 3: "3rd", 4: "4th" };
  const branchNames = {
    cse: "Computer Science",
    it: "IT",
    ece: "Electronics & Communication",
    mech: "Mechanical",
    civil: "Civil",
    other: "your branch"
  };

  const steps = [
    `🎓 You're in your ${yearNames[year] || "current"} year of ${branchNames[branch] || "your branch"} targeting ${goalLabels(goal)}.`,
    ...baseSteps.map((s, i) =>
      (i === 0 && year === "4")
        ? s.replace("Master one language", "Now finalising — quickly revise") 
        : s
    ),
    `📅 Set a weekly study plan and track your progress in this ${yearNames[year]} year.`
  ];

  roadmapList.innerHTML = "";
  steps.forEach((step) => {
    const li = document.createElement("li");
    li.textContent = step;
    roadmapList.appendChild(li);
  });

  roadmapForm.style.display = "none";
  roadmapResult.hidden = false;
  roadmapResult.scrollIntoView({ behavior: "smooth", block: "center" });
});

function goalLabels(goal) {
  const labels = {
    sde: "Software Development",
    data: "Data Science / AI",
    core: "Core Engineering",
    product: "Product Management",
    higher: "Higher Studies"
  };
  return labels[goal] || "a successful career";
}

function resetRoadmap() {
  roadmapResult.hidden = true;
  roadmapForm.style.display = "";
  document.getElementById("roadmapForm").scrollIntoView({ behavior: "smooth", block: "center" });
}

/* ---------- Reveal animations on scroll ---------- */
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".feature-card, .note-card, .intern-card, .prep-card, .event-card").forEach((el) => {
  el.classList.add("reveal");
  observer.observe(el);
});