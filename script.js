// This file loads in <head>, so the theme is set before the page appears.
const root = document.documentElement;

let savedTheme = null;
try {
  savedTheme = localStorage.getItem("portfolio-theme");
} catch (e) {}

// Use the saved choice. If there is none, the site is dark.
root.dataset.theme = savedTheme || "dark";

// Wait until the page is ready, then connect the buttons.
document.addEventListener("DOMContentLoaded", () => {
  // 1. Dark mode button
  const themeButton = document.getElementById("theme");
  const updateLabel = () => {
    themeButton.textContent = root.dataset.theme === "dark" ? "Light mode" : "Dark mode";
  };
  themeButton.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try {
      localStorage.setItem("portfolio-theme", root.dataset.theme);
    } catch (e) {}
    updateLabel();
  });
  updateLabel();

  // 2. Show or hide contacts (phones and tablets)
  const contacts = document.getElementById("contacts");
  const contactsButton = document.getElementById("show-contacts");
  const setContacts = (open) => {
    contacts.classList.toggle("closed", !open);
    contactsButton.setAttribute("aria-expanded", open);
    contactsButton.textContent = open ? "Hide contacts" : "Show contacts";
  };
  contactsButton.addEventListener("click", () => {
    setContacts(contacts.classList.contains("closed"));
  });
  setContacts(false);

  // 3. Year in the footer
  document.getElementById("year").textContent = new Date().getFullYear();

  // 4. Save as PDF button (resume page only)
  const printButton = document.getElementById("print");
  if (printButton) printButton.addEventListener("click", () => window.print());

  // 5. Contact form (contact page only): opens the visitor's email app
  const form = document.getElementById("message-form");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = form.elements.name.value;
      const message = form.elements.message.value;
      const subject = encodeURIComponent("Message from " + name);
      const body = encodeURIComponent(message + "\n\n" + name);
      document.getElementById("form-status").textContent =
        "Your email app should open now. Press Send there to finish. If nothing opens, please use the email address on this page.";
      location.href = form.dataset.email + "?subject=" + subject + "&body=" + body;
    });
  }

  // 6. 3D tilt: cards and the home picture lean towards the mouse.
  // It is off on touch screens and for people who turn off animations.
  if (matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
    const addTilt = (area, target, degrees) => {
      area.addEventListener("pointermove", (event) => {
        const box = area.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width - 0.5; // -0.5 is left, 0.5 is right
        const y = (event.clientY - box.top) / box.height - 0.5;
        target.style.setProperty("--ry", x * degrees + "deg");
        target.style.setProperty("--rx", -y * degrees + "deg");
      });
      area.addEventListener("pointerleave", () => {
        target.style.removeProperty("--ry");
        target.style.removeProperty("--rx");
      });
    };
    document.querySelectorAll(".tilt").forEach((card) => addTilt(card, card, 5));
    const hero = document.querySelector(".hero");
    if (hero) addTilt(hero, hero.querySelector(".stack"), 16);
  }
});
