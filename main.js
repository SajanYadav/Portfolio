import { projects } from "./data.js";
import renderProjects from "./render.js";

renderProjects(projects, "projects-list");
// --- Theme Switcher (persists in localStorage) ---
const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.documentElement.setAttribute("data-theme", theme);
  if (themeToggle) {
    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.textContent = isDark ? "Light mode" : "Dark mode";
  }
}

const savedTheme = localStorage.getItem("portfolio.theme") || "light";
applyTheme(savedTheme);

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    localStorage.setItem("portfolio.theme", next);
    applyTheme(next);
  });
}

// --- Contact Form Validation ---
const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");

if (contactForm && feedback) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!name || !email || !message) {
      feedback.style.color = "#c62828";
      feedback.textContent = "Please fill in your name, email, and message.";
      return;
    }

    if (!emailValid) {
      feedback.style.color = "#c62828";
      feedback.textContent = "Please enter a valid email address.";
      return;
    }

    feedback.style.color = "#15803d";
    feedback.textContent = "Message sent successfully! Thank you for reaching out.";
    contactForm.reset();
  });
}