let score = 0;
let time = 15;
let isPaused = false;

let scoreDiv = document.getElementById("score");
let timerDiv = document.getElementById("timer");
let star = document.getElementById("star");
let winnerDiv = document.getElementById("winner");

let x = 50;
let y = 50;
let dx = 1;
let dy = 0.7;

function moveStar() {
  if (isPaused) return;
  x = x + dx;
  y = y + dy;

  const game = document.getElementById('game');
  const maxX = game.clientWidth - 65;
  const maxY = game.clientHeight - 65;

  if (x >= maxX) { dx = -dx; x = maxX; }
  if (x <= 0) { dx = -dx; x = 0; }
  if (y >= maxY) { dy = -dy; y = maxY; }
  if (y <= 0) { dy = -dy; y = 0; }

  star.style.left = x + "px";
  star.style.top = y + "px";
}

let starMover = setInterval(moveStar, 20);

star.onclick = function() {
    if (!isPlaying) return;
  score++;
  burstStars();
  scoreDiv.innerText = "Score: " + score;

  // WINNER CHECK - 30 catches!
  if (score >= 30) {
  clearInterval(countdown);
  clearInterval(starMover);
  isPlaying = false;
  document.getElementById('winScore').innerText = "You caught 30 / 30 stars!";
  document.getElementById('winPopup').style.display = "flex";
    star.style.display = "none";
    document.getElementById('winPopup').classList.remove('hidden');
  }
};

let countdown = setInterval(function() {
  if (isPaused) return;
  time--;
  timerDiv.innerText = "Time: " + time;
  if (time <= 0) {
    clearInterval(countdown);
    clearInterval(starMover);
    if (score < 30) {
    clearInterval(countdown);
document.getElementById('loseScore').innerText = "Time Up! You got " + score + " / 30";
document.getElementById('losePopup').style.display = "flex";
    }
  }
}, 1000);
function burstStars() {
  const game = document.getElementById('game');
  const emojis = ['⭐', '✨', '💫', '🌟', '⭐'];
  
  for (let i = 0; i < 8; i++) {
    const pop = document.createElement('div');
    pop.className = 'pop-star';
    pop.textContent = emojis[i % emojis.length];
    
    // Start at the star's current position
    pop.style.left = x + 20 + 'px';
    pop.style.top = y + 20 + 'px';
    
    // Fly out in a random direction
    const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.5;
    const distance = 50 + Math.random() * 50;
    pop.style.setProperty('--dx', Math.cos(angle) * distance + 'px');
    pop.style.setProperty('--dy', Math.sin(angle) * distance + 'px');
    
    game.appendChild(pop);
    
    // Delete it after animation finishes so it doesn't pile up
    setTimeout(() => pop.remove(), 800);
  }
}
document.getElementById('closePopup').addEventListener('click', function() {
  document.getElementById('winPopup').classList.add('hidden');
  // restart the game here - same code as your Play Again button
  location.reload();
});
document.getElementById('startStop').addEventListener('click', function() {
  isPaused = !isPaused;
  if (isPaused) {
    this.textContent = "▶ Start";
  } else {
    this.textContent = "⏸ Stop";
  }
});
document.getElementById('closeLose').addEventListener('click', function() {
  location.reload();
});
if (time <= 0) {
  clearInterval(countdown);
  clearInterval(starMover);
  isPlaying = false;

  if (score >= 30) {
    return;
  }

  document.getElementById('loseScore').innerText = "Time Up! You got " + score + " / 30";
  document.getElementById('losePopup').style.display = "flex";
  document.getElementById('losePopup').classList.remove('hidden');
} 