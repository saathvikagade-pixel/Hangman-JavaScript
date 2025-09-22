const hangmanImage = document.querySelector(".hangman-box img");
const wordDisplay = document.querySelector(".word-display");
const guessesText = document.querySelector(".guesses-text b");
const keyboardDiv = document.querySelector(".keyboard");
const gameModal = document.querySelector(".game-modal");
const playAgainBtn = document.querySelector(".play-again");

const letterButtons = new Map();
for (let i = 97; i <= 122; i++) {
  const letter = String.fromCharCode(i);
  const btn = document.createElement("button");
  btn.textContent = letter;
  keyboardDiv.appendChild(btn);
  letterButtons.set(letter, btn);
  btn.addEventListener("click", () => initGame(btn, letter));
}

document.addEventListener("keydown", (e) => {
    if (!startScreen.classList.contains("hidden")) return;

  const a = document.activeElement;
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (a && (a.tagName === "INPUT" || a.tagName === "TEXTAREA" || a.isContentEditable)) return;

  const key = e.key.toLowerCase();

  // play letters while modal is hidden
  if (key.length === 1 && key >= "a" && key <= "z" && !gameModal.classList.contains("show")) {
    const btn = letterButtons.get(key);
    if (btn && !btn.disabled) {
      btn.focus();               // optional: visual feedback
      initGame(btn, key);
    }
  }

  // press Enter to start a new round when modal is visible
  if (key === "enter" && gameModal.classList.contains("show")) {
    e.preventDefault();          // in case a button is focused
    /*getRandomWord();*/
  }
});

const startScreen  = document.querySelector('.start-screen');
const startBtn     = document.getElementById('start-btn');
const diffForm     = document.getElementById('difficulty-form');

const DIFFICULTY = {
  easy:   { maxGuesses: 6, showHint: true  },
  medium: { maxGuesses: 5, showHint: true  },
  hard:   { maxGuesses: 4, showHint: false },
};

let difficulty = localStorage.getItem('difficulty') || 'medium';
[...diffForm.elements.difficulty].forEach(r => r.checked = (r.value === difficulty));

let currentWord, correctLetters, wrongGuessCount;
let maxGuesses;

const applyDifficulty = () => {
  const cfg = DIFFICULTY[difficulty];
  maxGuesses = cfg.maxGuesses;
  document.querySelector('.hint-text').style.visibility = cfg.showHint ? 'visible' : 'hidden';
};

// START button: read selection, save, apply, start round
startBtn.addEventListener('click', () => {
  difficulty = diffForm.querySelector('input[name="difficulty"]:checked').value;
  localStorage.setItem('difficulty', difficulty);
  applyDifficulty();
  getRandomWord();
  startScreen.classList.add('hidden');
});

const resetGame = () => {
    correctLetters = [];
    wrongGuessCount = 0;
    hangmanImage.src = `Images/Hangman-${wrongGuessCount}.png`;
    guessesText.innerText = `${wrongGuessCount} / ${maxGuesses}`;
    keyboardDiv.querySelectorAll("button").forEach(btn => btn.disabled = false);
    wordDisplay.innerHTML = currentWord.split("").map(() => `<li class = "letter"></li>`).join("");
    gameModal.classList.remove("show");
}

const getRandomWord = () => {
    const { word, hint } = wordList[Math.floor(Math.random() * wordList.length)];
    currentWord = word;
    /*console.log(word);*/
    document.querySelector(".hint-text b").innerText = hint;
    resetGame();

}

const gameOver= (isVictory) => {
    setTimeout(() => {
        const modalText = isVictory ? `You found the word:` : `The correct word was`;
        gameModal.querySelector("img").src = `Images/${isVictory ? 'Happy' : 'sad_animation_GIF_by_Qubitz_Studio'}.gif`;
        gameModal.querySelector("h4").innerText = `${isVictory ? 'Congrats!' : 'Game Over!'}`;
        gameModal.querySelector("p").innerHTML = `${modalText} <b>${currentWord}</b>`;
        gameModal.classList.add("show");
    }, 300);
}

const initGame = (button, clickedLetter) => {
    if (currentWord.includes(clickedLetter)) {
        [...currentWord].forEach((letter, index) => {
            if(letter === clickedLetter) {
                correctLetters.push(letter);
                wordDisplay.querySelectorAll("li")[index].innerText = letter;
                wordDisplay.querySelectorAll("li")[index].classList.add("guessed");
            }
        })
    } else {
        wrongGuessCount++;
        hangmanImage.src = `Images/Hangman-${wrongGuessCount}.png`;
    }
    button.disabled = true;
    guessesText.innerText = `${wrongGuessCount} / ${maxGuesses}`;

    if(wrongGuessCount === maxGuesses) return gameOver(false);
    if(correctLetters.length === currentWord.length) return gameOver(true);
}

/*for (let i = 97; i <= 122; i++) {
    const button = document.createElement("button");
    button.innerText = String.fromCharCode(i);
    keyboardDiv.appendChild(button);
    button.addEventListener("click", e => initGame(e.target, String.fromCharCode(i)));
}*/

document.querySelector('.play-again').insertAdjacentHTML('afterend','<button id="change-diff" class="ghost">Change difficulty</button>');
document.getElementById('change-diff').addEventListener('click', ()=> { startScreen.classList.remove('hidden'); });

document.getElementById('change-diff').addEventListener('click', () => {
  gameModal.classList.remove('show');     // hide modal
  startScreen.classList.remove('hidden'); // show start screen
});



/*getRandomWord();*/
playAgainBtn.addEventListener("click", getRandomWord);