/* الخلفية */
const dotsContainer = document.querySelector(".dots");
for (let i = 0; i < 150; i++) {
  const dot = document.createElement("span");
  dot.style.top = Math.random() * 100 + "%";
  dot.style.left = Math.random() * 100 + "%";
  dot.style.animationDuration = (1 + Math.random() * 3) + "s";
  dotsContainer.appendChild(dot);
}

const heartsBg = document.querySelector(".hearts-bg");
for (let i = 0; i < 30; i++) {
  const heart = document.createElement("span");
  heart.innerText = "💜";
  heart.style.top = Math.random() * 100 + "%";
  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = (15 + Math.random() * 25) + "px";
  heart.style.animationDuration = (6 + Math.random() * 8) + "s";
  heartsBg.appendChild(heart);
}

/* تشغيل الفيديو */
function playVideo() {
  document.getElementById("videoOverlay").style.display = "none";
  const iframe = document.getElementById("ytVideo");
  iframe.src += "&autoplay=1";
}

// مصفوفة الصور
const images = ["lo1.jpg", "lo2.jpg", "lo3.jpg", "lo4.jpg", "lo5.jpg", "lo6.jpg"];
let current = 0;

// تحميل كل الصور مسبقًا
const preloadedImages = [];
let loadedCount = 0;

images.forEach(src => {
  const img = new Image();
  img.src = src;
  img.onload = () => {
    loadedCount++;
    // بعد ما كل الصور تتحمل
    if (loadedCount === images.length) {
      startSlider();
    }
  };
  preloadedImages.push(img);
});

const slideImg = document.getElementById("slideImg");

function startSlider() {
  slideImg.src = preloadedImages[current].src; // عرض أول صورة
  setInterval(() => {
    current = (current + 1) % preloadedImages.length;
    slideImg.src = preloadedImages[current].src;
  }, 2500); // تغيير كل 2.5 ثانية
}
/* العداد */
const counter = document.getElementById("counter");
function updateCounter() {
  const startDate = new Date("2024-01-01T00:00:00");
  const now = new Date();
  const diff = now - startDate;

  const days = Math.floor(diff / (1000*60*60*24));
  const hours = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
  const minutes = Math.floor((diff % (1000*60*60)) / (1000*60));
  const seconds = Math.floor((diff % (1000*60)) / 1000);

  counter.innerText =
    `${days} Days : ${hours} Hours : ${minutes} Minutes : ${seconds} Seconds`;
}
setInterval(updateCounter, 1000);
updateCounter();

/* زر NEXT */
document.getElementById("nextBtn").onclick = () => {
  window.location.href = "fifth.html";
};