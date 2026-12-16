const emailInput = document.getElementById("email-input");

const feedback = document.getElementById("email-feedback");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

emailInput.addEventListener("input", function () {
  const email = emailInput.value.trim();

  feedback.classList.remove("valid", "invalid");

  if (email === "") {
    feedback.textContent = "Enter an email address to check it.";

    return;
  }

  if (emailPattern.test(email)) {
    feedback.textContent = "✓ This email address looks valid.";

    feedback.classList.add("valid");
  } else {
    feedback.textContent = "✕ Please enter a valid email address.";

    feedback.classList.add("invalid");
  }
});
