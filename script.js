const buttonColors = ["red", "blue", "green", "yellow"];
let gamePattern = [];
let userClickedPattern = [];
let started = false;
let level = 0;
let gameActive = true; // ✅ flag to control user input

document.addEventListener("keydown", () => {
  if (!started) {
    document.getElementById("level-title").textContent = "Level " + level;
    nextSequence();
    started = true;
    gameActive = true; // Enable game input
  }
});

document.querySelectorAll(".btn").forEach((btn) => {
  btn.addEventListener("click", function () {
    if (!gameActive) return; // ✅ block clicks after wrong answer

    const userChosenColor = this.id;
    userClickedPattern.push(userChosenColor);
    animatePress(userChosenColor);
    checkAnswer(userClickedPattern.length - 1);
  });
});

function checkAnswer(currentLevel) {
  const userChosenColor = userClickedPattern[currentLevel];

  if (gamePattern[currentLevel] === userChosenColor) {
    playSound(userChosenColor); // ✅ only play sound if correct

    if (userClickedPattern.length === gamePattern.length) {
      setTimeout(() => {
        nextSequence();
      }, 1000);
    }
  } else {
    playSound("wrong"); // ✅ only this sound plays on error
    gameActive = false; // ✅ disable further clicks
    document.body.classList.add("game-over");
    document.getElementById("level-title").textContent = "Game Over, Press Any Key to Restart";

    setTimeout(() => {
      document.body.classList.remove("game-over");
    }, 200);

    startOver();
  }
}

function nextSequence() {
  userClickedPattern = [];
  level++;
  document.getElementById("level-title").textContent = "Level " + level;

  const randomNumber = Math.floor(Math.random() * 4);
  const randomChosenColor = buttonColors[randomNumber];
  gamePattern.push(randomChosenColor);

  const selectedButton = document.getElementById(randomChosenColor);
  selectedButton.classList.add("pressed");
  setTimeout(() => selectedButton.classList.remove("pressed"), 200);

  playSound(randomChosenColor);
}

function animatePress(color) {
  const button = document.getElementById(color);
  button.classList.add("pressed");
  setTimeout(() => button.classList.remove("pressed"), 100);
}

function playSound(name) {
  const audio = new Audio("sounds/" + name + ".mp3");
  audio.currentTime = 0;
  audio.play();
}

function startOver() {
  level = 0;
  gamePattern = [];
  started = false;
  gameActive = true; // ✅ re-enable input on restart
}

