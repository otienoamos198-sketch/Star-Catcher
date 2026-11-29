let score = 0;
let time = 15;
let isPaused = false;
let isPlaying = true;

let scoreDiv = document.getElementById("score");
let timerDiv = document.getElementById("timer");
let star = document.getElementById("star");
let winnerDiv = document.getElementById("winner");

let x = 50;
let y = 50;
let dx = 3;
let dy = 2.1;

// ===== SOUNDS =====
let audioCtx = null;

function getAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function playPop() {
  try {
    const ctx = getAudio();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
    osc.start();
    osc.stop(ctx.currentTime + 0.12);
  } catch(e) {}
}

function playWinSound() {
  try {
    const ctx = getAudio();
    // Ta-da! 4 notes: C - E - G - High C
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'triangle';
      const startTime = ctx.currentTime + (i * 0.15);
      osc.frequency.setValueAtTime(freq, startTime);
      gain.gain.setValueAtTime(0.0001, startTime);
      gain.gain.exponentialRampToValueAtTime(0.3, startTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.5);
      osc.start(startTime);
      osc.stop(startTime + 0.5);
    });
  } catch(e) {}
}

// ===== CELEBRATION CONFETTI =====
function startConfetti() {
  const game = document.getElementById('game');
  const colors = ['#FFD700', '#FF1493', '#00FFFF', '#FF4500', '#32CD32', '#FF69B4', '#FFFF00'];
  const emojis = ['🎉', '🎊', '⭐', '🏆', '✨', '🎈'];

  for (let i = 0; i < 80; i++) {
    setTimeout(() => {
      const confetti = document.createElement('div');
      const isEmoji = Math.random() > 0.5;
      if (isEmoji) {
        confetti.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        confetti.style.fontSize = (20 + Math.random() * 20) + 'px';
      } else {
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
      }
      confetti.style.position = 'absolute';
      confetti.style.left = Math.random() * 100 + '%';
      confetti.style.top = '-20px';
      confetti.style.zIndex = '50';
      confetti.style.pointerEvents = 'none';
      confetti.style.transition = 'top 2.5s ease-in, transform 2.5s ease-in, opacity 2.5s';
      game.appendChild(confetti);

      // Trigger fall
      requestAnimationFrame(() => {
        confetti.style.top = '110%';
        confetti.style.transform = `rotate(${Math.random() * 720 - 360}deg) translateX(${Math.random() * 100 - 50}px)`;
        confetti.style.opacity = '0';
      });

      setTimeout(() => confetti.remove(), 3000);
    }, i * 30);
  }
}

function moveStar() {
  if (isPaused || !isPlaying) return;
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
  if (!isPlaying || isPaused) return;
  score++;
  playPop();
  burstStars();
  scoreDiv.innerText = "Score: " + score;

  // WINNER CHECK - 30 catches!
  if (score >= 30) {
    clearInterval(countdown);
    clearInterval(starMover);
    isPlaying = false;
    playWinSound();
    startConfetti();
    document.getElementById('winScore').innerText = "You caught 30 / 30 stars!";
    document.getElementById('winPopup').classList.remove('hidden');
    document.getElementById('winPopup').style.display = "flex";
    star.style.display = "none";
  }
};

let countdown = setInterval(function() {
  if (isPaused || !isPlaying) return;
  time--;
  timerDiv.innerText = "Time: " + time;
  if (time <= 0) {
    clearInterval(countdown);
    clearInterval(starMover);
    isPlaying = false;

    if (score >= 30) {
      return;
    }

    // YOU LOST - show Failed popup
    document.getElementById('loseScore').innerText = "Time Up! You got " + score + " / 30";
    document.getElementById('losePopup').classList.remove('hidden');
    document.getElementById('losePopup').style.display = "flex";
    star.style.display = "none";
  }
}, 1000);

function burstStars() {
  const game = document.getElementById('game');
  const emojis = ['⭐', '✨', '💫', '🌟', '⭐'];
  
  for (let i = 0; i < 8; i++) {
    const pop = document.createElement('div');
    pop.className = 'pop-star';
    pop.textContent = emojis[i % emojis.length];
    pop.style.left = x + 20 + 'px';
    pop.style.top = y + 20 + 'px';
    const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.5;
    const distance = 50 + Math.random() * 50;
    pop.style.setProperty('--dx', Math.cos(angle) * distance + 'px');
    pop.style.setProperty('--dy', Math.sin(angle) * distance + 'px');
    game.appendChild(pop);
    setTimeout(() => pop.remove(), 800);
  }
}

document.getElementById('startStop').addEventListener('click', function() {
  isPaused = !isPaused;
  if (isPaused) {
    this.textContent = "▶ Start";
  } else {
    this.textContent = "⏸ Stop";
  }
});