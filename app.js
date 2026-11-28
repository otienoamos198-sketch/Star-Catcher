let score = 0;
let time = 15;

let scoreDiv = document.getElementById("score");
let timerDiv = document.getElementById("timer");
let star = document.getElementById("star");
let winnerDiv = document.getElementById("winner");

let x = 50;
let y = 50;
let dx = 1;
let dy = 0.7;

function moveStar() {
  x = x + dx;
  y = y + dy;
  if (x + 65 >= 500) { dx = -dx; x = 500 - 65; }
  if (x <= 0) { dx = -dx; x = 0; }
  if (y + 65 >= 400) { dy = -dy; y = 400 - 65; }
  if (y <= 0) { dy = -dy; y = 0; }
  star.style.left = x + "px";
  star.style.top = y + "px";
}

let starMover = setInterval(moveStar, 20);

star.onclick = function() {
  score++;
  scoreDiv.innerText = "Score: " + score;

  // WINNER CHECK - 30 catches!
  if (score >= 30) {
    clearInterval(countdown);
    clearInterval(starMover);
    winnerDiv.innerText = "🏆 WINNER! 🏆 Amos, You Are A Star Catcher Champion! 🏆";
    winnerDiv.style.display = "block";
    star.style.display = "none";
    alert("🏆 CONGRATULATIONS! You caught 30 stars! YOU WIN! 🏆");
  }
};

let countdown = setInterval(function() {
  time--;
  timerDiv.innerText = "Time: " + time;
  if (time <= 0) {
    clearInterval(countdown);
    clearInterval(starMover);
    if (score < 30) {
      alert("Time Up! You got " + score + " / 30. Try Again!");
    }
  }
}, 1000);