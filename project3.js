const password = document.getElementById("password");
const eyes = document.querySelectorAll(".eye");

password.addEventListener("focus", () => {
  eyes.forEach(eye => {
    eye.style.height = "2px"; // eyes close
  });
});

password.addEventListener("blur", () => {
  eyes.forEach(eye => {
    eye.style.height = "6px"; // eyes open
  });
});
