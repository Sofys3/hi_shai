document.addEventListener("DOMContentLoaded", () => {
  const yes = document.getElementById("yesBtn");
  const no = document.getElementById("noBtn");
  const music = document.getElementById("bgMusic");
  const musicIcon = document.getElementById("musicWrapper");

  // Play music on icon click
  musicIcon.addEventListener("click", () => {
    music.play();
    musicIcon.innerText = "🎶";
  });

 // YES button
yes.onclick = () => {
  // Keep the music playing
  const music = document.getElementById("bgMusic");

  // Replace container content only, not the whole body
  const container = document.querySelector(".container");
  container.innerHTML = `
    <h1>YAY!! Sure ka?? Burger ka sakin 💖💖💖</h1>
    <p>Nakita ko yun kung nakailang NO ka >:(</p>
    <img src="celebrate.gif" alt="Celebration" class="celebrate">
  `;

  // Start confetti
  if (typeof startConfetti === "function") startConfetti();

  // Ensure music keeps playing
  music.play().catch(err => console.log("Music continuing...", err));
};


// NO button panics + runs away
const noTexts = [
  "eh",
  "ehh",
  "ehh??",
  "EH",
  "EHH",
  "EHHHH??",
  "SHAI",
  "SHAI??",
  "SHAI???",
  "ahm..",
  "ahm..",
  ":(",
  "usigi wag na",
  "sure kana?",
  "hehe di to titigil tamo"
];

let noIndex = 0;

no.addEventListener("mouseover", () => {
  // change text
  no.innerText = noTexts[noIndex];
  noIndex = (noIndex + 1) % noTexts.length;

  // move button
  const x = Math.random() * 300 - 150;
  const y = Math.random() * 200 - 100;
  no.style.transform = `translate(${x}px, ${y}px)`;
});

});
