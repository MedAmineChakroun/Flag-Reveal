// Import all flags from data.js
import { flags } from "./flagsData.js";

let availableFlags = [...flags];
let currentFlag;
let score = 0;

const flagContainer = document.getElementById("flag-container");
const optionsContainer = document.getElementById("options-container");
const scoreValue = document.getElementById("score-value");

function startGame() {
  score = 0;
  updateScore();
  availableFlags = [...flags]; // Reset available flags
  nextFlag();
}

function nextFlag() {
  if (availableFlags.length === 0) {
    alert("Congratulations! You've guessed all the flags. Starting over.");
    startGame();
    return;
  }

  // Pick a random flag
  const randomIndex = Math.floor(Math.random() * availableFlags.length);
  currentFlag = availableFlags[randomIndex];
  availableFlags.splice(randomIndex, 1);

  // Set flag image
  if (flagContainer) {
    flagContainer.style.backgroundImage = `url(${currentFlag.image})`;
  }

  // Clear previous options and add new ones
  if (optionsContainer) {
    optionsContainer.innerHTML = "";

    // Create a set of 4 options including the current flag
    const shuffledOptions = generateOptions(currentFlag);

    // Create buttons for each option
    shuffledOptions.forEach((flag) => {
      const button = document.createElement("button");
      button.textContent = flag.name;
      button.addEventListener("click", () => checkAnswer(flag.name));
      optionsContainer.appendChild(button);
    });
  }
}

function generateOptions(correctFlag) {
  const otherFlags = flags.filter((flag) => flag !== correctFlag);
  const randomOptions = otherFlags.sort(() => 0.5 - Math.random()).slice(0, 3);
  const options = [...randomOptions, correctFlag];
  return options.sort(() => 0.5 - Math.random());
}

function checkAnswer(selectedName) {
  if (selectedName === currentFlag.name) {
    score++;
    updateScore();
  } else {
    alert(`Wrong! The correct answer was ${currentFlag.name}.`);
    score = 0; // Reset score on wrong answer
    updateScore();
  }
  nextFlag();
}

function updateScore() {
  if (scoreValue) {
    scoreValue.textContent = score.toString();
  }
}

// Start the game when the script loads
startGame();
