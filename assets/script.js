// 1. Set the current year in the footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = String(new Date().getFullYear());
}

// 2. Theme toggle with localStorage persistence
const themeStorageKey = "davious-portfolio-theme";
const themeToggle = document.getElementById("themeToggle");

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-mode", isDark);
  if (themeToggle) {
    themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
    themeToggle.setAttribute("aria-pressed", String(isDark));
  }
}

const savedTheme = localStorage.getItem(themeStorageKey);
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
    localStorage.setItem(themeStorageKey, nextTheme);
    applyTheme(nextTheme);
  });
}

// 3. Mobile menu toggle (with outside click and Escape support)
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");

function closeNav() {
  if (!siteNav || !navToggle) return;
  siteNav.classList.remove("open");
  navToggle.setAttribute("aria-expanded", "false");
}

if (navToggle && siteNav) {
  navToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    const isOpen = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("click", (event) => {
    if (!siteNav.contains(event.target) && !navToggle.contains(event.target)) {
      closeNav();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeNav();
    }
  });
}

// 4. Active navigation link highlight on scroll
const navLinks = Array.from(document.querySelectorAll(".site-nav a[href^='#']"));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if (sections.length > 0 && "IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = `#${entry.target.id}`;
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === id);
          });
        }
      });
    },
    { rootMargin: "-25% 0px -60% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
}

// 5. Repository link mapping
const repoUrls = {
  "student-portal": "https://github.com/Samuel-Nadela/ICB3215-group1-course-regtration-portal",
  "portfolio": "https://github.com/Samuel-Nadela/samuel-nadela"
};

document.querySelectorAll("[data-repo]").forEach((link) => {
  const key = link.getAttribute("data-repo");
  if (key && repoUrls[key]) {
    link.href = repoUrls[key];
  }
});

// 6. Contact form validation
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const errorStatus = document.getElementById("error");

if (contactForm && formStatus && errorStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    formStatus.textContent = "";
    errorStatus.textContent = "";

    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    const senderName = nameInput ? nameInput.value.trim() : "";
    const senderEmail = emailInput ? emailInput.value.trim() : "";
    const senderMessage = messageInput ? messageInput.value.trim() : "";

    if (senderName.length < 2) {
      errorStatus.textContent = "Please enter your name (at least 2 characters).";
      if (nameInput) nameInput.focus();
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail)) {
      errorStatus.textContent = "Please enter a valid email address.";
      if (emailInput) emailInput.focus();
      return;
    }

    if (senderMessage.length < 10) {
      errorStatus.textContent = "Please write a message of at least 10 characters.";
      if (messageInput) messageInput.focus();
      return;
    }

    formStatus.textContent = `Thanks, ${senderName}! Your message has been received. I will get back to you soon.`;
    contactForm.reset();
  });
}