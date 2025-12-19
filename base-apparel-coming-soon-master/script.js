// Email JS:

(function () {
  emailjs.init("5ga8WShZVxFCaSls9");
})();

const form = document.getElementById("contact-form");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  emailjs.sendForm(
    "service_gjx5qhr",
    "template_mews16d",
    this
  ).then(() => {
    alert("Email Sent!");
    form.reset();
  }).catch(error => {
    console.error(error);
    alert("Please provide a valid email");
  });
});