function startConfetti() {
  const colors = ["#ff69b4", "#ff1493", "#ffb6c1", "#d10068"];

  for (let i = 0; i < 120; i++) {
    const conf = document.createElement("div");
    conf.style.position = "fixed";
    conf.style.width = "10px";
    conf.style.height = "10px";
    conf.style.borderRadius = "50%";
    conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    conf.style.left = Math.random() * window.innerWidth + "px";
    conf.style.top = "-10px";

    document.body.appendChild(conf);

    conf.animate(
      [
        { transform: "translateY(0)", opacity: 1 },
        { transform: `translateY(${window.innerHeight}px)`, opacity: 0 }
      ],
      {
        duration: 3000 + Math.random() * 2000,
        easing: "ease-out"
      }
    );

    setTimeout(() => conf.remove(), 5000);
  }
}
