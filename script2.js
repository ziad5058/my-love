// القلوب الخلفية
const heartsBg = document.querySelector(".hearts-bg");
for(let i=0;i<50;i++){
  const h = document.createElement("span");
  h.innerText = "💜";
  h.style.left = Math.random()*100 + "vw";
  h.style.top = Math.random()*100 + "vh";
  h.style.fontSize = (15 + Math.random()*25) + "px";
  heartsBg.appendChild(h);
}

// النجوم الخلفية
const starsBg = document.querySelector(".stars-bg");
for(let i=0;i<80;i++){
  const s = document.createElement("span");
  starsBg.appendChild(s);
  s.style.left = Math.random()*100 + "vw";
  s.style.top = Math.random()*100 + "vh";
  s.style.width = (2 + Math.random()*3) + "px";
  s.style.height = (2 + Math.random()*3) + "px";
  s.style.borderRadius = "50%";
  s.style.background = "white";
  s.style.opacity = 0.3;
}

// الثلج ينزل تدريجيًا
const snow = document.querySelector(".snow");
for(let i=0;i<40;i++){
  setTimeout(()=>{
    const s = document.createElement("span");
    s.textContent = "❄";
    s.style.left = Math.random()*100 + "vw";
    s.style.fontSize = (8 + Math.random()*12) + "px";
    s.style.animationDuration = (5 + Math.random()*5) + "s";
    snow.appendChild(s);
  }, i*300);
}

// الضغط على القلب ينقل للصفحة الثالثة
document.getElementById("clickHeart").addEventListener("click", () => {
  window.location.href = "third.html"; // عدل حسب اسم الصفحة الثالثة
});