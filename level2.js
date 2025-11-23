// Your 4 words, in order:
const wordList = ["memories", "love", "kisses", "cake"];
let wordIndex = 0;
let selectedWord = wordList[wordIndex];

// Always reveal E
let guessedLetters = ["e"];

let wrongAttempts = 0;
const maxAttempts = 6;

const wordDisplay = document.getElementById("wordDisplay");
const hangmanImage = document.getElementById("hangmanImage");
const message = document.getElementById("message");
const lettersDiv = document.getElementById("letters");

// FINAL screens
const gameContainer = document.getElementById("gameContainer");
const letterContainer = document.getElementById("letterContainer");

function updateWordDisplay() {
  wordDisplay.textContent = selectedWord
    .split("")
    .map(letter => guessedLetters.includes(letter) ? letter : "_")
    .join(" ");
}

function createKeyboard() {
  lettersDiv.innerHTML = ""; // reset keyboard

  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

  alphabet.forEach(letter => {
    let btn = document.createElement("button");
    btn.textContent = letter;
    btn.classList.add("letter-btn");

    btn.addEventListener("click", () => handleGuess(btn, letter.toLowerCase()));
    lettersDiv.appendChild(btn);
  });
}

function handleGuess(button, letter) {
  button.disabled = true;

  if (selectedWord.includes(letter)) {
    guessedLetters.push(letter);
    updateWordDisplay();

    // Check if word completed
    if (selectedWord.split("").every(l => guessedLetters.includes(l))) {
      message.textContent = "✨ Correct!";

      wordIndex++;

      // Move to next word
      if (wordIndex < wordList.length) {
        setTimeout(() => {
          selectedWord = wordList[wordIndex];
          guessedLetters = ["e"];
          wrongAttempts = 0;
          hangmanImage.src = `assets/hangman/0.png`;
          message.textContent = "";
          updateWordDisplay();
          createKeyboard();
        }, 1200);
      } else {
        // All words solved → show letter
        setTimeout(() => {
          gameContainer.style.display = "none";
          letterContainer.style.display = "flex";
        }, 1500);
      }
    }

  } else {
    // Wrong guess
    wrongAttempts++;
    hangmanImage.src = `assets/hangman/${wrongAttempts}.png`;

    if (wrongAttempts >= maxAttempts) {
      message.textContent = `💔 The correct word was: ${selectedWord}`;

      wordIndex++;

      if (wordIndex < wordList.length) {
        setTimeout(() => {
          selectedWord = wordList[wordIndex];
          guessedLetters = ["e"];
          wrongAttempts = 0;
          hangmanImage.src = `assets/hangman/0.png`;
          message.textContent = "";
          updateWordDisplay();
          createKeyboard();
        }, 2000);
      } else {
        setTimeout(() => {
          gameContainer.style.display = "none";
          letterContainer.style.display = "flex";
        }, 2000);
      }
    }
  }
}

// Keyboard typing support
document.addEventListener("keydown", e => {
  const key = e.key.toUpperCase();
  const button = [...document.querySelectorAll(".letter-btn")]
    .find(b => b.textContent === key);

  if (button && !button.disabled) {
    handleGuess(button, key.toLowerCase());
  }
});

// Initialize
createKeyboard();
updateWordDisplay();