// Toggle Menu for Mobile
function toggleMenu() {
  const nav = document.getElementById("nav-links");
  nav.classList.toggle("show");
}

// Simple Contact Form Handling
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  document.getElementById("formStatus").innerText = "✅ Message sent successfully!";
  this.reset();
});
