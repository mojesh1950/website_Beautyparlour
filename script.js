const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

const dateInput = document.getElementById("date");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString().split("T")[0];
dateInput.min = localToday;
document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("bookingForm").addEventListener("submit", function (event) {
  event.preventDefault();

  if (!this.reportValidity()) return;

  const data = new FormData(this);
  const name = data.get("customerName").trim();
  const phone = data.get("customerPhone").trim();
  const service = data.get("service");
  const date = data.get("date");
  const time = data.get("time");
  const message = data.get("message").trim();

  const bookingMessage = [
    "Hello KRUPA Beauty Parlour! I would like to request an appointment.",
    "",
    `Name: ${name}`,
    `Customer mobile: ${phone}`,
    `Service: ${service}`,
    `Preferred date: ${date}`,
    `Preferred time: ${time}`,
    message ? `Additional message: ${message}` : "",
    "",
    "Please confirm whether this slot is available. Thank you!"
  ].filter(Boolean).join("\n");

  const whatsappUrl = `https://wa.me/9177139739?text=${encodeURIComponent(bookingMessage)}`;
  document.getElementById("formStatus").textContent =
    "Opening WhatsApp with your appointment request. Please press Send in WhatsApp.";
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});
