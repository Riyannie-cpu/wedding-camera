
const camera = document.getElementById("camera");
const cameraSection = document.querySelector(".camera-section");

camera.addEventListener("click", function () {
  cameraSection.classList.add("open");

  camera.setAttribute("aria-expanded", "true");
});
