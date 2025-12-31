/* الخلفية: النقاط والقلوب */
const dotsContainer = document.querySelector(".dots");
for(let i=0;i<150;i++){
  const dot=document.createElement("span");
  dot.style.top=Math.random()*100+"%";
  dot.style.left=Math.random()*100+"%";
  dot.style.animationDuration=(1+Math.random()*3)+"s";
  dotsContainer.appendChild(dot);
}
const heartsBg=document.querySelector(".hearts-bg");
for(let i=0;i<30;i++){
  const heart=document.createElement("span");
  heart.innerText="💜";
  heart.style.top=Math.random()*100+"%";
  heart.style.left=Math.random()*100+"%";
  heart.style.fontSize=(15+Math.random()*25)+"px";
  heart.style.animationDuration=(6+Math.random()*8)+"s";
  heartsBg.appendChild(heart);
}

/* زر AGAIN */
document.getElementById("againBtn").onclick=()=>{
  window.location.href="index.html";
};

/* الثلج الرومانسي */
function createSnow() {
  const snow = document.createElement("span");
  snow.textContent="❄";
  snow.style.position="fixed";
  snow.style.top="-10px";
  snow.style.left=Math.random()*100+"vw";
  snow.style.fontSize=(10+Math.random()*15)+"px";
  snow.style.opacity=Math.random()*0.7;
  snow.style.zIndex="5";
  snow.style.pointerEvents="none";
  snow.style.transition="transform 7s linear, opacity 7s linear";
  document.body.appendChild(snow);
  setTimeout(()=>{
    snow.style.transform=`translateY(${window.innerHeight+20}px)`;
    snow.style.opacity=0;
  },50);
  setTimeout(()=>snow.remove(),7500);
}
setInterval(createSnow,300);