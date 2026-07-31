const loader = document.getElementById("loader");
const hero = document.querySelector(".hero");
const start = document.getElementById("start");
const song = document.getElementById("song");

const gallery = document.getElementById("gallery");
const slide = document.getElementById("slide");

const photos = [
  "images/1.jpg",
  "images/2.jpg",
  "images/3.jpg",
  "images/4.jpg",
  "images/5.jpg",
  "images/6.jpg",
  "images/7.jpg",
  "images/8.jpg",
  "images/9.jpg",
  "images/10.jpg",
  "images/11.jpg"
];

let current = 0;

setTimeout(() => {
  loader.style.display = "none";
  hero.style.display = "flex";
}, 3000);

start.addEventListener("click", () => {

  song.play();

  start.style.display = "none";

  gallery.style.display = "block";

  slide.src = photos[0];

  setInterval(() => {
    current++;

    if (current >= photos.length) {
      current = 0;
    }

    slide.src = photos[current];

  }, 3000);

});