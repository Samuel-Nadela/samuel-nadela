// 1. Set the current year in the footer
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

//Mobile menu toggle 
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


const themeStorageKey = "davious-portfolio-theme";
const headerInner = document.querySelector(".header-inner");


const themeButton = document.createElement("button");
themeButton.type = "button";
themeButton.className = "theme-toggle";
themeButton.id = "themeToggle";

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-mode", isDark);
  themeButton.textContent = isDark ? "Light mode" : "Dark mode";
  themeButton.setAttribute("aria-pressed", String(isDark));
}


const savedTheme = localStorage.getItem(themeStorageKey);
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

if (headerInner) {
  headerInner.appendChild(themeButton);
}

themeButton.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
  localStorage.setItem(themeStorageKey, nextTheme);
  applyTheme(nextTheme);
});


const repoUrls = {
  "student-portal": "https://github.com/Samuel-Nadela/ICB3215-group1-course-regtration-portal",
  "portfolio": "https://github.com/Samuel-Nadela/samuel-nadela"
};

document.querySelectorAll("[data-repo]").forEach((link) => {
  const key = link.getAttribute("data-repo");
  if (repoUrls[key]) {
    link.href = repoUrls[key];
  }
});

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");
const errorStatus = document.getElementById("error");

if (contactForm && formStatus && errorStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    
    formStatus.textContent = "";
    errorStatus.textContent = "";

    const senderName = document.getElementById("name").value.trim();
    const senderEmail = document.getElementById("email").value.trim();
    const senderMessage = document.getElementById("message").value.trim();

    if (senderName.length < 2) {
      errorStatus.textContent = "Please enter your name (at least 2 characters).";
      return;
    }

    if (!senderEmail.includes("@") || !senderEmail.includes(".")) {
      errorStatus.textContent = "Please enter a valid email address.";
      return;
    }

    if (senderMessage.length < 10) {
      errorStatus.textContent = "Please write a message of at least 10 characters.";
      return;
    }

    formStatus.textContent = `Thanks, ${senderName}! Your message has been received.`;
    contactForm.reset();
  });
}