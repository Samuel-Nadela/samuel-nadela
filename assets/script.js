// 1. Set the current year in the footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = String(new Date().getFullYear());
}

// 2. Mobile menu toggle
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("siteNav");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// 3. Theme toggle 
const themeStorageKey = "davious-portfolio-theme";
const headerInner = document.querySelector(".header-inner");

const sunIcon = `
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4"></circle>
    <path d="M12 2v2"></path>
    <path d="M12 20v2"></path>
    <path d="m4.93 4.93 1.41 1.41"></path>
    <path d="m17.66 17.66 1.41 1.41"></path>
    <path d="M2 12h2"></path>
    <path d="M20 12h2"></path>
    <path d="m6.34 17.66-1.41 1.41"></path>
    <path d="m19.07 4.93-1.41 1.41"></path>
  </svg>
`;

const moonIcon = `
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
  </svg>
`;

const themeButton = document.createElement("button");
themeButton.type = "button";
themeButton.className = "theme-toggle";
themeButton.id = "themeToggle";

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-mode", isDark);
  themeButton.innerHTML = isDark ? sunIcon : moonIcon;
  themeButton.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
  themeButton.setAttribute("aria-pressed", String(isDark));
}

const savedTheme = localStorage.getItem(themeStorageKey);
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

const mobileQuery = window.matchMedia("(max-width: 680px)");
let headerControls = null;

if (headerInner) {
  headerControls = document.createElement("div");
  headerControls.className = "header-controls";
  headerControls.appendChild(themeButton);
  if (navToggle) {
    headerControls.appendChild(navToggle);
  }
  headerInner.appendChild(headerControls);
}

function syncThemeButtonPlacement(isMobile) {
  if (!siteNav || !headerControls) return;

  if (isMobile) {
    if (themeButton.parentElement !== siteNav) {
      siteNav.appendChild(themeButton);
    }
  } else if (themeButton.parentElement !== headerControls) {
    headerControls.prepend(themeButton);
  }
}

syncThemeButtonPlacement(mobileQuery.matches);
mobileQuery.addEventListener("change", (event) => {
  syncThemeButtonPlacement(event.matches);
});

themeButton.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
  localStorage.setItem(themeStorageKey, nextTheme);
  applyTheme(nextTheme);
});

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

    formStatus.textContent = `Thanks, ${senderName}! Your message has been received. I will get back to you soon. `;
    contactForm.reset();
  });
}