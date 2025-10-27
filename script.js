const form = document.getElementById("subscribeForm");
const emailInput = document.getElementById("emailInput");
const errorMessage = document.getElementById("errorMessage");
const successDialog = document.getElementById("successDialog");
const userEmail = document.getElementById("userEmail");
const closeDialog = document.getElementById("closeDialog");

const emailRegex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = emailInput.value.trim();

  if (!emailRegex.test(email)) {
    errorMessage.textContent = "Please enter the valid email";
    emailInput.style.borderColor = "#ff5c5c";
    return;
  }

  errorMessage.textContent = "";
  emailInput.style.borderColor = "#999";

  userEmail.textContent = email;
  successDialog.showModal();

  document.getElementById("formContainer").style.display = "none";
});

closeDialog.addEventListener("click", () => {
  successDialog.close();
});
