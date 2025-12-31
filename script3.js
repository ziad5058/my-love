/***********************
 * النجوم (النقط)
 ***********************/
const dotsContainer = document.querySelector(".dots");
if (dotsContainer) {
  for (let i = 0; i < 150; i++) {
    const dot = document.createElement("span");
    dot.style.top = Math.random() * 100 + "%";
    dot.style.left = Math.random() * 100 + "%";
    dot.style.animationDuration = (1 + Math.random() * 3) + "s";
    dotsContainer.appendChild(dot);
  }
}

/***********************
 * القلوب في الخلفية
 ***********************/
const heartsBg = document.querySelector(".hearts-bg");
if (heartsBg) {
  for (let i = 0; i < 30; i++) {
    const heart = document.createElement("span");
    heart.innerText = "💜";
    heart.style.top = Math.random() * 100 + "%";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";
    heart.style.animationDuration = (6 + Math.random() * 8) + "s";
    heartsBg.appendChild(heart);
  }
}

/***********************
 * الثلج
 ***********************/
const snowContainer = document.querySelector(".snow");
if (snowContainer) {
  for (let i = 0; i < 60; i++) {
    setTimeout(() => {
      const snow = document.createElement("span");
      snow.textContent = "❄";
      snow.style.left = Math.random() * 100 + "vw";
      snow.style.animationDuration = (6 + Math.random() * 6) + "s";
      snowContainer.appendChild(snow);

      setTimeout(() => snow.remove(), 12000);
    }, i * 200);
  }
}

/***********************
 * قلب التفاعل (سريع جدًا)
 ***********************/
let count = 0;
const heartBtn = document.getElementById("heart");
const countSpan = document.getElementById("count");

const emojis = ["💜","💓","❤️","💖","💕","💞","✨"];

if (heartBtn) {
  heartBtn.addEventListener("pointerdown", (e) => {
    e.preventDefault();

    // العداد
    if (countSpan) {
      count++;
      countSpan.innerText = count;
    }

    // إيموجي عشوائي
    const emoji = document.createElement("span");
    emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];

    const rect = heartBtn.getBoundingClientRect();
    emoji.style.position = "fixed";
    emoji.style.left = rect.left + rect.width / 2 + "px";
    emoji.style.top = rect.top + rect.height / 2 + "px";
    emoji.style.fontSize = (22 + Math.random() * 16) + "px";
    emoji.style.zIndex = "999";
    emoji.style.pointerEvents = "none";
    emoji.style.animation = "flyUp 1s ease-out forwards";

    document.body.appendChild(emoji);
    setTimeout(() => emoji.remove(), 1000);
  });
}

/***********************
 * أنيميشن الإيموجي
 ***********************/
const style = document.createElement("style");
style.innerHTML = `
@keyframes flyUp {
  0% {
    transform: translate(-50%, -50%) scale(1);
    opacity: 1;
  }
  100% {
    transform: translate(-50%, -180px) scale(1.6);
    opacity: 0;
  }
}
`;
document.head.appendChild(style);

/***********************
 * زر NEXT
 ***********************/
const nextBtn = document.getElementById("nextBtn");
if (nextBtn) {
  nextBtn.addEventListener("click", () => {
    window.location.href = "fourth.html";
  });
}