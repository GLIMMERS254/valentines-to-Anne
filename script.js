// ---------- Typewriter Letter (~150 words) ----------
const letterText = `Ann Kaboo, every day with you is a dream come true. Your smile lights up my darkest days, your voice fills my heart with joy, and your love makes me the happiest person alive. I promise to always cherish, support, and adore you, to laugh and cry with you, and to make every moment unforgettable. You are my soulmate, my heart, my everything. I love you endlessly, my Kabby. Forever yours, Raymond 💙`;
let i=0;
const letterEl = document.getElementById("letter-text");
function typeWriter() {
  if(i<letterText.length){
    letterEl.innerHTML += letterText.charAt(i);
    i++;
    setTimeout(typeWriter,35);
  }
}
typeWriter();

// ---------- Countdown ----------
const daysLoved = 30;
document.getElementById("countdown").innerText = `I've loved you for ${daysLoved} days 💖`;

// ---------- Gift boxes ----------
const boxes = document.querySelectorAll(".box");
const modal = document.getElementById("modal");
const modalText = document.getElementById("modal-text");
const closeBtn = document.querySelector(".close");
boxes.forEach(box=>{
  box.addEventListener("click",()=>{
    modal.style.display="block";
    modalText.innerHTML=`<img src="${box.src}" width="120"><br>${box.dataset.content}`;
  });
});
closeBtn.onclick=()=>{modal.style.display="none";}
window.onclick=e=>{if(e.target==modal) modal.style.display="none";}

// ---------- Music & Voice ----------
const music = document.getElementById("music");
const voice = document.getElementById("voice");

// Music control
document.getElementById("music-toggle").onclick=()=>{
  music.paused ? music.play() : music.pause();
}

// Voice control
document.getElementById("voice-toggle").onclick=()=>{
  if(!voice.paused){
    voice.pause();
  } else {
    // Pause background music while voice plays
    music.pause();
    voice.play();
  }
}

// When voice ends, resume music
voice.onended = ()=>{
  music.play();
}

// ---------- Word Scramble Game ----------
const words = ["RAYMOND","KABBY","LOVE","HEART","HUG","KISS","CANDY","CUPID","SMILE","ROMANCE"];
const grid = document.getElementById("puzzle-grid");
const result = document.getElementById("puzzle-result");

// Fill the grid with only necessary letters
let allBoxes = [];
words.forEach(word=>{
  word.split("").forEach(l=>{
    let box = document.createElement("div");
    box.className="puzzle-box";
    // Randomly prefill 30% letters as hints
    if(Math.random()<0.3){
      box.textContent = l;
      box.classList.add("prefill");
      box.contentEditable = false;
    } else {
      box.contentEditable = true;
    }
    box.dataset.letter = l;
    grid.appendChild(box);
    allBoxes.push(box);
  });
});

// Check puzzle
document.getElementById("checkPuzzle").onclick = ()=>{
  let correct = 0;
  allBoxes.forEach(box=>{
    if(box.textContent.toUpperCase() === box.dataset.letter && box.dataset.letter!=="") correct++;
  });
  result.innerText = `You got ${correct} out of ${words.join("").length} letters correct! 💖`;
}