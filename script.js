const projects = [
  {
    id: 1,
    category: "data",
    categoryLabel: "DATA ENGINEERING",
    bannerText: "PIPELINE: RAW_DATA → AIRFLOW_DAG → WAREHOUSE_SERVING",
    title: "Airbnb Data Transformation & Serving Workflow",
    meta: "Data Engineering Assignment • Nov 2026",
    summary: "Designed an end-to-end automated data pipeline ingesting, cleaning, and serving structured listing analytics.",
    stack: ["Apache Airflow", "Python", "SQL", "ETL Design"],
    overview: "Raw hospitality datasets contain missing values, inconsistent pricing formats, and unnormalized schemas that slow down analytical queries.",
    execution: "Built a modular DAG workflow separating ingestion, validation, transformation, and serving layers so downstream dashboards query clean, partitioned tables.",
    takeaways: [
      "Enforced schema validation checks before loading records into the serving layer.",
      "Documented task dependencies and retry policies for fault-tolerant pipeline runs.",
      "Reduced manual preprocessing overhead through repeatable automated tasks."
    ],
    links: [
      { label: "View GitHub Repository ↗", url: "https://github.com/aimanhakimi0711/S03-G5" }
    ]
  },
  {
    id: 2,
    category: "dev",
    categoryLabel: "PROGRAMMING & SYSTEM DESIGN",
    bannerText: "SYSTEM: SEAT_MATRIX[][] → BOOKING_ENGINE → RECEIPT_OUT",
    title: "Movie Ticket Booking System",
    meta: "SCSE1013 Fundamental Programming • Nov 2026",
    summary: "Applied computational thinking and modular programming to build a seat-reservation and pricing workflow.",
    stack: ["C++", "Computational Thinking", "Flowcharts", "Pseudocode"],
    overview: "Translated real-world cinema ticketing rules—seat availability, ticket tiers, and input validation—into a structured console application.",
    execution: "Decomposed the system into modular functions handling showtime selection, 2D seat-map state updates, fare calculation, and booking confirmation.",
    takeaways: [
      "Applied decomposition, pattern recognition, and abstraction prior to writing code.",
      "Prevented double-booking edge cases with strict boundary and state checks.",
      "Collaborated in a team workflow with clear pseudocode and test cases."
    ],
    links: [
      { label: "View Source Code ↗", url: "https://github.com/yourusername" }
    ]
  },
  {
    id: 3,
    category: "industry",
    categoryLabel: "INDUSTRY CASE STUDY",
    bannerText: "CASE STUDY: OR TECHNOLOGIES (ORTECH) • RETAIL 360 ANALYTICS",
    title: "ORTECH Analytics Engineering Case Study",
    meta: "Industry Talk Reflection • Muhammad Haziq Norazmi • Dec 2026",
    summary: "Key architectural insights on how modern analytics engineering powers retail intelligence in production.",
    stack: ["Analytics Engineering", "Data Warehousing", "Business Intelligence"],
    overview: "Industry session led by Analytics Engineering Manager Muhammad Haziq Norazmi covering real-world retail data platforms (Project Retail 360).",
    execution: "Analyzed how raw point-of-sale and customer events are modeled into clean business metrics for retail decision-making.",
    takeaways: [
      "Bridging raw data engineering and business analytics requires strong data modeling.",
      "Data quality and clear stakeholder definitions matter as much as tooling.",
      "Connected classroom database theory directly to industry production stacks."
    ],
    links: []
  },
  {
    id: 4,
    category: "dev",
    categoryLabel: "COMPETITIVE PROGRAMMING",
    bannerText: "ALGORITHMS: CONSTRAINTS → COMPLEXITY_O(N log N) → ACCEPTED",
    title: "Algorithmic Problem Setting & Competitive Coding",
    meta: "CodeRush & Polygon • Dec 2026",
    summary: "Authoring problem statements, edge-case test generators, and C++ reference solutions.",
    stack: ["C++", "Polygon", "Algorithms", "Test Case Generation"],
    overview: "Participated in problem setting and competitive programming practice, focusing on correctness under tight time and memory limits.",
    execution: "Wrote reference solutions, stress-tested edge cases, and validated input constraints to ensure fair problem difficulty.",
    takeaways: [
      "Strengthened ability to spot corner cases (overflow, empty inputs, worst-case complexity).",
      "Improved code speed and clarity under competitive time pressure."
    ],
    links: []
  }
];

const grid = document.getElementById("projectGrid");
const filterBtns = document.querySelectorAll(".filter-btn");
const modal = document.getElementById("projectModal");
let filteredProjects = [...projects];
let currentIndex = 0;

function renderCards(items) {
  grid.innerHTML = items.map((item, index) => `
    <article class="project-card" data-index="${index}" tabindex="0">
      <div class="card-thumb">${item.bannerText}</div>
      <div class="card-content">
        <span class="badge">${item.categoryLabel}</span>
        <h3>${item.title}</h3>
        <p>${item.summary}</p>
        <span class="card-cta">Open Popout Details ↗</span>
      </div>
    </article>
  `).join("");

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("click", () => openModal(Number(card.dataset.index)));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(Number(card.dataset.index));
      }
    });
  });
}

function openModal(index) {
  currentIndex = index;
  const item = filteredProjects[currentIndex];
  if (!item) return;

  document.getElementById("modalTag").textContent = item.categoryLabel;
  document.getElementById("modalBanner").textContent = item.bannerText;
  document.getElementById("modalTitle").textContent = item.title;
  document.getElementById("modalMeta").textContent = item.meta;
  document.getElementById("modalOverview").textContent = item.overview;
  document.getElementById("modalExecution").textContent = item.execution;

  document.getElementById("modalStack").innerHTML = item.stack
    .map((tech) => `<span class="stack-pill">${tech}</span>`)
    .join("");

  document.getElementById("modalTakeaways").innerHTML = item.takeaways
    .map((point) => `<li>${point}</li>`)
    .join("");

  const linksContainer = document.getElementById("modalLinks");
  linksContainer.innerHTML = item.links.length
    ? item.links.map((l) => `<a href="${l.url}" target="_blank" rel="noopener" class="btn btn-primary">${l.label}</a>`).join("")
    : `<span class="muted">Academic / Reflection Entry</span>`;

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// Filter handling
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    filteredProjects = filter === "all"
      ? [...projects]
      : projects.filter((p) => p.category === filter);
    renderCards(filteredProjects);
  });
});

// Modal controls
document.getElementById("closeModalBtn").addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});

document.getElementById("prevProjectBtn").addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + filteredProjects.length) % filteredProjects.length;
  openModal(currentIndex);
});

document.getElementById("nextProjectBtn").addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % filteredProjects.length;
  openModal(currentIndex);
});

document.addEventListener("keydown", (e) => {
  if (!modal.classList.contains("open")) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "ArrowLeft") document.getElementById("prevProjectBtn").click();
  if (e.key === "ArrowRight") document.getElementById("nextProjectBtn").click();
});

// Copy email button
const copyBtn = document.getElementById("copyEmailBtn");
copyBtn.addEventListener("click", async () => {
  const email = copyBtn.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    copyBtn.textContent = "Copied: " + email;
    setTimeout(() => (copyBtn.textContent = "Copy Email"), 2500);
  } catch {
    copyBtn.textContent = email;
  }
});

// Initial render
renderCards(filteredProjects);