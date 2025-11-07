document.addEventListener("DOMContentLoaded", () => {
  // 🌗 Theme toggle
  const toggle = document.getElementById("theme-toggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      toggle.innerHTML = document.body.classList.contains("dark")
        ? '<i class="fas fa-sun"></i>'
        : '<i class="fas fa-moon"></i>';
    });
  }

  // 📩 Contact Form Submission
  const contactForm = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  if (contactForm && status) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const serviceID = "service_lbov5jk";
      const templateID = "template_h9ekrzl";
      const publicKey = "ZD3ukBzEBx3RcX4Wo";

      emailjs.sendForm(serviceID, templateID, contactForm, publicKey)
        .then(() => {
          status.textContent = "Email sent successfully!";
          status.style.color = "green";
          contactForm.reset();
        })
        .catch((error) => {
          console.error("EmailJS Error:", error);
          status.textContent = "Failed to send email. Please try again.";
          status.style.color = "red";
        });
    });
  }
});
