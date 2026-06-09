const skillSets = {
  frontend: [
    ["React.js", 82],
    ["Tailwind CSS", 78],
    ["Redux Toolkit", 68],
    ["HTML/CSS", 86],
  ],
  backend: [
    ["Node.js", 74],
    ["Express.js", 72],
    ["MongoDB", 70],
    ["Mongoose", 66],
  ],
  fundamentals: [
    ["Data Structures & Algorithms", 80],
    ["OOP", 76],
    ["REST APIs", 74],
    ["Git Workflow", 72],
  ],
};

const root = document.documentElement;
const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const menuToggle = document.querySelector("[data-menu-toggle]");
const themeToggle = document.querySelector("[data-theme-toggle]");
const themeIcon = document.querySelector("[data-theme-icon]");
const skillPanel = document.querySelector("[data-skill-panel]");
const year = document.querySelector("[data-year]");

year.textContent = new Date().getFullYear();

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme) {
  root.dataset.theme = savedTheme;
  themeIcon.textContent = savedTheme === "dark" ? "☀" : "☾";
}

themeToggle.addEventListener("click", () => {
  const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = nextTheme;
  localStorage.setItem("portfolio-theme", nextTheme);
  themeIcon.textContent = nextTheme === "dark" ? "☀" : "☾";
});

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

nav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    nav.classList.remove("open");
  }
});

function renderSkills(type) {
  skillPanel.innerHTML = skillSets[type]
    .map(
      ([name, score]) => `
        <div class="skill-row">
          <span>${name}</span>
          <div><i style="width: ${score}%"></i></div>
        </div>
      `
    )
    .join("");
}

document.querySelectorAll("[data-skill-tab]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-skill-tab]").forEach((tab) => tab.classList.remove("active"));
    button.classList.add("active");
    renderSkills(button.dataset.skillTab);
  });
});

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");

    document.querySelectorAll("[data-project]").forEach((card) => {
      card.classList.toggle("hide", filter !== "all" && card.dataset.project !== filter);
    });
  });
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 }
);

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      const target = Number(element.dataset.count);
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 45));
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        element.textContent = `${current}+`;
      }, 24);
      countObserver.unobserve(element);
    });
  },
  { threshold: 0.8 }
);

document.querySelectorAll("[data-count]").forEach((element) => countObserver.observe(element));

const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav a")];

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 10);
  const current = sections.findLast((section) => section.offsetTop - 130 <= window.scrollY);
  navLinks.forEach((link) => {
    link.classList.toggle("active", current && link.getAttribute("href") === `#${current.id}`);
  });
});

document.querySelector("[data-back-top]").addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

document.querySelector("[data-contact-form]").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.querySelector("[data-form-status]");

  if (!form.checkValidity()) {
    status.textContent = "Please fill every field correctly.";
    form.reportValidity();
    return;
  }

  const data = new FormData(form);
  const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
  const body = encodeURIComponent(`${data.get("message")}\n\nReply to: ${data.get("email")}`);
  window.location.href = `mailto:saptarshimandal428@gmail.com?subject=${subject}&body=${body}`;
  status.textContent = "Opening your email app...";
  form.reset();
});
