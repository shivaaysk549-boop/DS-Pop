function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("show");
}

function closeMenu() {
  document.getElementById("navLinks").classList.remove("show");
}

function sendLocation() {
  if (!navigator.geolocation) {
    alert("Location not supported");
    return;
  }

  navigator.geolocation.getCurrentPosition(pos => {
    let lat = pos.coords.latitude;
    let lon = pos.coords.longitude;

    let msg =
      "Hello, I want POP & Interior work.\n" +
      "My location:\n" +
      "https://www.google.com/maps?q=" + lat + "," + lon;

    window.open(
      "https://wa.me/916307682949?text=" + encodeURIComponent(msg),
      "_blank"
    );
  });
}

/* HERO TEXT ROTATION */
const texts = [
  "False Ceiling",
  "Gypsum Work",
  "Murga Jali"

];

let index = 0;
const textElement = document.getElementById("changingText");

setInterval(() => {
  textElement.style.opacity = 0;

  setTimeout(() => {
    index = (index + 1) % texts.length;
    textElement.textContent = texts[index];
    textElement.style.opacity = 1;
  }, 500);
}, 2500);
