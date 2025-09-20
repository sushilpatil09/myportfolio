// ===========================
// Theme Toggle (Dark / Light)
// ===========================
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  themeToggle.textContent = document.body.classList.contains("light-theme") ? "☀️" : "🌙";
});

// ===========================
// Scroll Reveal Animation
// ===========================
function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");
  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      el.classList.add("active");
    }
  });
}
window.addEventListener("scroll", revealOnScroll);

// ===========================
// Skills Bar Animation
// ===========================
function animateSkills() {
  const skillBars = document.querySelectorAll(".bar span");
  skillBars.forEach(bar => {
    const target = bar.getAttribute("data-skill");
    bar.style.width = target + "%";
  });
}
window.addEventListener("scroll", () => {
  const skillsSection = document.querySelector("#skills");
  const rect = skillsSection.getBoundingClientRect();
  if (rect.top < window.innerHeight - 100) {
    animateSkills();
  }
});

// =============================
// EmailJS Contact Form Handler
// =============================
(function() {
  emailjs.init("o1y7ogmGM7PGlFHSp"); // Public Key
})();

document.getElementById("contact-form").addEventListener("submit", function(event) {
  event.preventDefault();

  const form = event.target;
  const formMessage = document.getElementById("form-message");

  emailjs.sendForm("service_ta9owdj", "template_94k58re", form)
    .then(() => {
      formMessage.textContent = "✅ Message sent successfully!";
      formMessage.className = "success";
      form.reset();
    })
    .catch((error) => {
      console.error("EmailJS Error:", error);
      formMessage.textContent = "❌ Failed to send. Please try again.";
      formMessage.className = "error";
    });
});


