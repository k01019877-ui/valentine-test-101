let intro = document.getElementById("intro");
let cardScreen = document.getElementById("cardScreen");
let card = document.getElementById("card");
let message = document.getElementById("message");

let startY = 0;

// Step 1: Tap Intro
intro.addEventListener("click", () => {
  intro.classList.add("hidden");
  cardScreen.classList.remove("hidden");
});


// Swipe Detection
card.addEventListener("touchstart", (e) => {
  startY = e.touches[0].clientY;
});

card.addEventListener("touchmove", (e) => {
  let currentY = e.touches[0].clientY;

  // Swipe Up if moved 80px
  if (startY - currentY > 80) {
    openCard();
  }
});


// Open Card Function
function openCard() {
  card.classList.add("open");

  setTimeout(() => {
    message.classList.remove("hidden");
  }, 600);
}