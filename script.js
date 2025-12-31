/* القلوب */
const heartsContainer = document.querySelector(".hearts");
for(let i=0;i<30;i++){
  const heart = document.createElement("span");
  heart.innerText = "💜";
  heart.style.left = Math.random()*100 + "vw";
  heart.style.top = Math.random()*100 + "vh";
  heart.style.fontSize = (15 + Math.random()*25) + "px";
  heartsContainer.appendChild(heart);
}

/* النجوم */
const starsContainer = document.querySelector(".stars");
for(let i=0;i<80;i++){
  const star = document.createElement("span");
  const size = Math.random()*3 + 1;
  star.style.width = size + "px";
  star.style.height = size + "px";
  star.style.left = Math.random()*100 + "vw";
  star.style.top = Math.random()*100 + "vh";
  starsContainer.appendChild(star);
}

/* الثلج يظهر تدريجيًا */
const snowContainer = document.querySelector(".snow");
for(let i=0;i<50;i++){
  setTimeout(()=>{
    const snow = document.createElement("span");
    snow.textContent = "❄";
    snow.style.left = Math.random()*100 + "vw";
    snow.style.fontSize = (8 + Math.random()*12) + "px";
    snow.style.animationDuration = (5 + Math.random()*5) + "s";
    snowContainer.appendChild(snow);
  }, i*300);
}

/* عداد الأيام */
function startCounter() {
  const startDate = new Date("2024-01-01T00:00:00");
  const counterEl = document.getElementById("counter");
  setInterval(()=>{
    const now = new Date();
    let diff = now - startDate;
    let days = Math.floor(diff/(1000*60*60*24));
    counterEl.textContent = `بقينا سوا ${days} يوم ❤️`;
  },1000);
}
startCounter();

/* زر Next */
document.getElementById("submitBtn").onclick = ()=>{
  const pass = document.getElementById("passwordInput").value;
  if(pass === "1/1/2024"){
    window.location.href = "second.html"; // الانتقال للصفحة الثانية
  } else {
    alert("حاولي تاني يسكره");
  }
};