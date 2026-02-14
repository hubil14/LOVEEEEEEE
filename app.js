const yes = document.querySelector("#yes");
const no = document.querySelector("#no");
const gif = document.querySelector("#gif");
const text = document.querySelector("#text");
const vid = document.querySelector("video");
let count = 2;

const gifs = [
  "resources/skeptical-futurama.gif",
  "resources/cry.gif",
  "resources/IMSPECIAL.gif",
  "resources/5.crying.gif",
  "resources/5.crying.gif",
  "resources/lover.jpg"
];

// preload gifs
gifs.forEach(gifSrc => {
  const img = new Image();
  img.src = gifSrc;
});

no.addEventListener("click", () => {
  if (count == 2) {
    gif.src = "resources/skeptical-futurama.gif";
    text.innerHTML = "ANO LOKOHAN KITA TA PIGA PINDOT MO NO🤨";
    yes.style.height = "65%";
    yes.style.width = "60%";
    no.style.width = "30%";
    count++;
  } else if (count == 3) {
    gif.src = "resources/hey.gif";
    text.innerHTML = "DAE KA PWEDE MAG PINDOT SAN🥹";
    yes.style.height = "70%";
    yes.style.width = "70%";
    no.style.width = "20%";
    count++;
  } else if (count == 4) {
    gif.src = "resources/cry.gif";
    text.innerHTML = "IBI-AN KO IKA😭";
    yes.style.height = "80%";
    yes.style.width = "80%";
    no.style.fontSize = "4vh";
    no.style.width = "10%";
    count++;
  } else if (count == 5) {
    gif.src = "resources/IMSPECIAL.gif";
    text.innerHTML = "PLEASE I NEED YOU TO BE MY VALENTINE🥺😘";
    yes.style.height = "90%";
    yes.style.width = "96%";
    no.style.display = "none";
  }
});

yes.addEventListener("click", () => {
  vid.style.display = "block";
  gif.src = "resources/bemy.gif";
  text.innerHTML = "HAHAHAHA WARA KANG CHOICE BEBII 😘";
  yes.innerHTML = '<a href="https://www.facebook.com/share/14X27vB19pG/">Message me</a>';
  yes.style.height = "90%";
  yes.style.width = "96%";
  no.style.display = "none";

  setTimeout(() => {
    vid.style.display = "none";
  }, 9000);
});
