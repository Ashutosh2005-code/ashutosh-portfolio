const profile = {
  email: "soashutosh@gmail.com",
  github: "https://github.com/Ashutosh2005-code",
  resume: "resume.pdf",
  roles: [
    "Full Stack Developer",
    "AI/ML Enthusiast",
    "Java & DSA Learner",
    "Problem Solver",
  ],
};

const highlights = [
  { icon: "⌂", label: "Degree track", value: "B.Tech CSE — AI & ML" },
  { icon: "◷", label: "Expected graduation", value: "2028" },
  { icon: "⌘", label: "Primary focus", value: "Full Stack & AI/ML" },
  { icon: "⌬", label: "Core practice", value: "Java, DSA & React" },
];

const skills = [
  { icon: "</>", category: "Frontend", items: ["HTML5", "CSS3", "JavaScript", "React"] },
  { icon: "⌘", category: "Backend", items: ["Node.js", "Express.js"] },
  { icon: "▤", category: "Database", items: ["MongoDB", "SQL"] },
  { icon: ">_", category: "Programming", items: ["Java", "Python"] },
  { icon: "✳", category: "AI / ML", items: ["Machine Learning", "Scikit-learn", "YOLOv8", "OCR"] },
  { icon: "⚙", category: "Tools", items: ["Git", "GitHub", "VS Code", "Google Colab"] },
];

const projects = [
  {
    title: "E-Commerce Website",
    status: "Live Project",
    category: "Frontend",
    thumbnail: "ecommerce",
    description: "Developed a React-based E-Commerce web application using component-based frontend development. The project demonstrates reusable components, structured page layouts, user-friendly interfaces, and practical frontend development skills.",
    features: [
      "React-based component architecture",
      "User-friendly shopping interface",
      "Structured, reusable UI components",
      "Responsive frontend design",
    ],
    technologies: ["React.js"],
    repoUrl: "https://github.com/Ashutosh2005-code/E-commerce-web-site",
    liveUrl: "https://e-commerce-web-site1.vercel.app/",
  },
  {
    title: "Personal Portfolio Website",
    status: "Live Project",
    category: "Portfolio",
    thumbnail: "portfolio",
    description: "Designed and developed a responsive personal portfolio to showcase technical skills, projects, education, and professional profile. Includes interactive navigation, animated UI elements, and dynamic project filtering and search.",
    features: [
      "Responsive personal portfolio design",
      "Interactive navigation and animations",
      "Dynamic project filtering and search",
      "Dedicated skills, education, experience, resume, and contact sections",
    ],
    technologies: ["HTML5", "CSS3", "JavaScript"],
    repoUrl: "https://github.com/Ashutosh2005-code/ashutosh-portfolio",
    liveUrl: "https://ashutosh2005-code.github.io/ashutosh-portfolio/",
  },
];
const categories = ["All", ...new Set(projects.map((project) => project.category))];

const htmlEscape = (value) =>
  String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);

const highlightsRoot = document.querySelector("#about-highlights");
highlightsRoot.innerHTML = highlights.map(({ icon, label, value }) => `
  <article class="highlight-card">
    <span class="highlight-icon" aria-hidden="true">${htmlEscape(icon)}</span>
    <p class="highlight-label">${htmlEscape(label)}</p>
    <p class="highlight-value">${htmlEscape(value)}</p>
  </article>
`).join("");

document.querySelector("#skills-grid").innerHTML = skills.map(({ icon, category, items }) => `
  <article class="skill-card">
    <div class="skill-card-heading">
      <span class="skill-icon" aria-hidden="true">${htmlEscape(icon)}</span>
      <h3>${htmlEscape(category)}</h3>
    </div>
    <div class="tag-list">${items.map((item) => `<span>${htmlEscape(item)}</span>`).join("")}</div>
  </article>
`).join("");

const filtersRoot = document.querySelector("#project-filters");
const projectsRoot = document.querySelector("#projects-grid");
const projectSearch = document.querySelector("#project-search");
let activeCategory = "All";

filtersRoot.innerHTML = categories.map((category, index) => `
  <button class="filter-button" type="button" aria-pressed="${index === 0}" data-category="${htmlEscape(category)}">
    ${htmlEscape(category)}
  </button>
`).join("");

function projectCard(project) {
  const statusClass = project.status === "In Development" ? " in-development" : "";

  return `
    <article class="project-card">
      <div class="project-thumbnail project-thumbnail-${htmlEscape(project.thumbnail)}" aria-hidden="true">
        <div class="thumbnail-browser">
          <div class="thumbnail-bar"><span></span><span></span><span></span><small>${htmlEscape(project.title)}</small></div>
          ${project.thumbnail === "ecommerce" ? `
            <div class="thumbnail-store">
              <div class="thumbnail-store-nav"><b>FORM &amp; FIELD</b><span>NEW ARRIVALS　 OBJECTS　 JOURNAL</span><i>⌕　 BAG (0)</i></div>
              <div class="thumbnail-store-hero">
                <div><small>MADE FOR EVERYDAY</small><strong>Find your<br />new favorite.</strong><i>EXPLORE THE COLLECTION　 ↗</i></div>
                <div class="thumbnail-product"><span class="product-sun"></span><span class="product-vase"></span><span class="product-label">CERAMIC / 01</span></div>
              </div>
            </div>
          ` : `
            <div class="thumbnail-portfolio">
              <div class="thumbnail-portfolio-nav"><b>AA<span>.</span></b><span>ABOUT　 WORK　 CONTACT</span></div>
              <div class="thumbnail-portfolio-hero">
                <div><small>FULL STACK DEVELOPER</small><strong>Building for<br /><em>what’s next.</em></strong><i>VIEW SELECTED WORK　 ↗</i></div>
                <div class="thumbnail-avatar"><span>A</span><i></i></div>
              </div>
              <div class="thumbnail-project-tiles"><span></span><span></span><span></span></div>
            </div>
          `}
        </div>
      </div>
      <div class="project-content">
        <div class="project-topline">
          <span class="project-category">${htmlEscape(project.category)}</span>
          <span class="project-status${statusClass}">${htmlEscape(project.status)}</span>
        </div>
        <h3>${htmlEscape(project.title)}</h3>
        <p class="project-description">${htmlEscape(project.description)}</p>
        <ul class="project-features">${project.features.map((feature) => `<li>${htmlEscape(feature)}</li>`).join("")}</ul>
        <div class="project-tech">${project.technologies.map((technology) => `<span>${htmlEscape(technology)}</span>`).join("")}</div>
      </div>
      <div class="project-actions">
        <a class="project-link project-link-live" href="${htmlEscape(project.liveUrl)}" target="_blank" rel="noopener noreferrer" aria-label="Live Demo: ${htmlEscape(project.title)}">Live Demo <span class="external-arrow" aria-hidden="true">↗</span></a>
        <a class="project-link" href="${htmlEscape(project.repoUrl)}" target="_blank" rel="noopener noreferrer" aria-label="GitHub repository: ${htmlEscape(project.title)}">GitHub <span class="external-arrow" aria-hidden="true">↗</span></a>
      </div>
    </article>
  `;
}

function renderProjects() {
  const query = projectSearch.value.trim().toLowerCase();
  const visibleProjects = projects.filter((project) => {
    const matchesCategory = activeCategory === "All" || project.category === activeCategory;
    const searchableText = [
      project.title,
      project.status,
      project.category,
      project.description,
      ...project.features,
      ...project.technologies,
    ].join(" ").toLowerCase();
    return matchesCategory && searchableText.includes(query);
  });

  if (visibleProjects.length === 0) {
    projectsRoot.innerHTML = `
      <div class="empty-state">
        <span class="empty-state-icon" aria-hidden="true">⌕</span>
        <h3>No matching projects found</h3>
        <p>Try a different search or reset your filters.</p>
        <button type="button" data-reset-projects>Reset filters</button>
      </div>
    `;
    return;
  }

  projectsRoot.innerHTML = visibleProjects.map(projectCard).join("");
}

filtersRoot.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  activeCategory = button.dataset.category;
  filtersRoot.querySelectorAll("[data-category]").forEach((filter) => {
    filter.setAttribute("aria-pressed", String(filter === button));
  });
  renderProjects();
});

projectSearch.addEventListener("input", renderProjects);
projectsRoot.addEventListener("click", (event) => {
  if (event.target.closest("[data-reset-projects]")) {
    activeCategory = "All";
    projectSearch.value = "";
    filtersRoot.querySelectorAll("[data-category]").forEach((filter) => {
      filter.setAttribute("aria-pressed", String(filter.dataset.category === "All"));
    });
    renderProjects();
    projectSearch.focus();
    return;
  }

  const pendingLink = event.target.closest("[data-pending-repo]");
  if (pendingLink) {
    showToast(`The ${pendingLink.dataset.pendingRepo} repository link has not been added yet. Opening the GitHub profile instead.`);
  }
});

renderProjects();

const toast = document.querySelector("#toast");
const toastMessage = toast.querySelector(".toast-message");
let toastTimer;

function showToast(message) {
  window.clearTimeout(toastTimer);
  toastMessage.textContent = message;
  toast.hidden = false;
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 4200);
}

toast.querySelector(".toast-close").addEventListener("click", () => {
  window.clearTimeout(toastTimer);
  toast.hidden = true;
});

async function copyEmail() {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(profile.email);
    } else {
      const textarea = document.createElement("textarea");
      textarea.value = profile.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand("copy");
      textarea.remove();
      if (!copied) throw new Error("Clipboard access was denied.");
    }

    const label = document.querySelector(".copy-label");
    label.textContent = "Copied!";
    showToast("Email address copied to clipboard.");
    window.setTimeout(() => {
      label.textContent = "Copy email";
    }, 2200);
  } catch {
    showToast(`Copy unavailable — please copy ${profile.email} manually.`);
  }
}

document.querySelector(".copy-email").addEventListener("click", copyEmail);

const resumeCard = document.querySelector("#resume-card");
const resumeUrl = new URL(profile.resume, document.baseURI);

function renderResumeAvailable() {
  resumeCard.innerHTML = `
    <div class="resume-copy">
      <span class="resume-icon" aria-hidden="true">▤</span>
      <div><h3>Ashutosh_Acharya_Resume.pdf</h3><p>Your resume is ready to download as a PDF.</p></div>
    </div>
    <a class="button button-primary resume-download" href="${htmlEscape(resumeUrl.href)}" download="Ashutosh_Acharya_Resume.pdf">Download resume <span aria-hidden="true">↓</span></a>
  `;
}

function renderResumeMissing() {
  resumeCard.innerHTML = `
    <div class="resume-copy resume-missing">
      <span class="resume-icon" aria-hidden="true">!</span>
      <div>
        <h3>Resume PDF not added yet</h3>
        <p>Place your PDF beside <code>index.html</code> and name it <code>resume.pdf</code> to enable the download. Recruiters can request a copy by email in the meantime.</p>
      </div>
    </div>
    <a class="button button-secondary" href="#contact">Request via email <span aria-hidden="true">↗</span></a>
  `;
}

fetch(resumeUrl.href, { method: "HEAD" })
  .then((response) => {
    const contentType = response.headers.get("content-type") || "";
    if (!response.ok || !contentType.toLowerCase().includes("application/pdf")) {
      throw new Error("A PDF resume is not available.");
    }
    renderResumeAvailable();
  })
  .catch(renderResumeMissing);

document.querySelector("#current-year").textContent = new Date().getFullYear();

const roleElement = document.querySelector(".typed-role");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

if (reducedMotion) {
  roleElement.textContent = profile.roles[0];
} else {
  function typeNextCharacter() {
    const currentRole = profile.roles[roleIndex];
    characterIndex += deleting ? -1 : 1;
    roleElement.textContent = currentRole.slice(0, characterIndex);

    let delay = deleting ? 38 : 72;
    if (!deleting && characterIndex === currentRole.length) {
      deleting = true;
      delay = 1450;
    } else if (deleting && characterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % profile.roles.length;
      delay = 300;
    }
    window.setTimeout(typeNextCharacter, delay);
  }
  window.setTimeout(typeNextCharacter, 450);
}

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector("#primary-links");

function closeMenu() {
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation menu");
  navLinks.classList.remove("is-open");
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
  navLinks.classList.toggle("is-open", !isOpen);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeMenu();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

const header = document.querySelector("#site-header");
const backToTop = document.querySelector(".back-to-top");
const observedSections = ["home", "about", "skills", "projects", "experience", "education", "resume", "contact"]
  .map((id) => document.getElementById(id));
const sectionNavigation = [...navLinks.querySelectorAll("a")];
let scrollTicking = false;

function updateScrollUI() {
  header.classList.toggle("is-scrolled", window.scrollY > 15);
  backToTop.classList.toggle("is-visible", window.scrollY > 400);
  let currentSection = "home";
  for (const section of observedSections) {
    if (section && section.getBoundingClientRect().top <= 130) currentSection = section.id;
  }
  sectionNavigation.forEach((link) => {
    const isCurrent = link.getAttribute("href") === `#${currentSection}`;
    link.classList.toggle("is-active", isCurrent);
    if (isCurrent) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
  scrollTicking = false;
}

window.addEventListener("scroll", () => {
  if (scrollTicking) return;
  scrollTicking = true;
  window.requestAnimationFrame(updateScrollUI);
}, { passive: true });

updateScrollUI();
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
});

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}
