let gameSeq = [];
let userSeq = [];
let started = false;
let level = 0;
let btnsColor = ["red","green","yellow","purple"];
let btns = document.querySelectorAll(".btn");
let highScore = localStorage.getItem("highScore") || 0;

document.addEventListener("keypress",function(){
  if(!started){
    started = true;
    levelUp();
  }
})

document.addEventListener("click",function(event){
  if(event.target.classList.contains("btn")){
    return;
  }

  if(!started){
    started = true;
    levelUp();
  }
})



function btnFlash(btn){
  btn.classList.add("flash");
  setTimeout(function(){
    btn.classList.remove("flash");
  },250)
}

function levelUp(){
  userSeq = [];
  level++;
  h2 = document.querySelector("h2");
  h2.innerText = `Level ${level}`;
  let rn = Math.floor(Math.random()*4);
  let btn = document.querySelector(`.${btnsColor[rn]}`);
  btnFlash(btn);
  gameSeq.push(btnsColor[rn]);
 
}

function checkColor(idx){
  if(gameSeq[idx] === userSeq[idx]){
    if(userSeq.length===gameSeq.length){
      setTimeout(levelUp,1000);
    }
  }
  else{
    highScore = Math.max(highScore,level);
    localStorage.setItem("highScore", highScore);
    h2.innerText = `Game Over!! Your Score was ${level}.Your Highest Score was ${highScore}!! Press Any key to start again`;
    let body = document.querySelector("body");
    body.style.backgroundColor = "red";
    setTimeout(function(){
      body.style.backgroundColor = "white";
    },150);
    
    reset();
  }
}

function btnPress(){
  let btn = this;
  btnFlash(btn);
  let color = btn.getAttribute("id");
  userSeq.push(color);
 
  checkColor(userSeq.length-1);
}

for(ibtn of btns){
  ibtn.addEventListener("click",btnPress);
}

function reset(){
  
  started = false;
  userSeq = [];
  gameSeq = [];
  level = 0;
}
