let cards = ["🐶", "🐱", "🦊", "🐼", "🐸", "🐵", "🦁", "🐧", "🐶", "🐱", "🦊", "🐼", "🐸", "🐵", "🦁", "🐧"];

const board = document.getElementById("board");
const movesDisplay = document.getElementById("moves");
const matchesDisplay = document.getElementById("matches");
const restartButton = document.getElementById("restart");
const winMessage = document.getElementById("winMessage");

let firstCard = null;
let secondCard = null;
let lockBoard = false;
let moves = 0;
let matches = 0;

function shuffleCards() {
  for (let i = cards.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    let temp = cards[i];
    cards[i] = cards[j];
    cards[j] = temp;
  }
}

function createBoard() {
  board.innerHTML = "";
  winMessage.textContent = "";
  winMessage.classList.remove("show");
  moves = 0;
  matches = 0;
  movesDisplay.textContent = "0";
  matchesDisplay.textContent = "0";
  firstCard = null;
  secondCard = null;
  lockBoard = false;

  shuffleCards();

  for (let i = 0; i < cards.length; i++) {
    let card = document.createElement("div");
    card.className = "card";
    card.dataset.emoji = cards[i];

    let inner = document.createElement("div");
    inner.className = "card-inner";

    let front = document.createElement("div");
    front.className = "card-front";
    front.textContent = "?";

    let back = document.createElement("div");
    back.className = "card-back";
    back.textContent = cards[i];

    inner.appendChild(front);
    inner.appendChild(back);
    card.appendChild(inner);

    card.addEventListener("click", flipCard);
    board.appendChild(card);
  }
}

function flipCard() {
  if (lockBoard === true) {
    return;
  }
  if (this === firstCard) {
    return;
  }
  if (this.classList.contains("matched") === true) {
    return;
  }

  this.classList.add("flipped");

  if (firstCard === null) {
    firstCard = this;
    return;
  }

  secondCard = this;
  moves = moves + 1;
  movesDisplay.textContent = moves;
  checkForMatch();
}

function checkForMatch() {
  if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
    matches = matches + 1;
    matchesDisplay.textContent = matches;
    resetTurn();
    checkWin();
  } else {
    lockBoard = true;
    firstCard.classList.add("wrong");
    secondCard.classList.add("wrong");
    setTimeout(hideCards, 800);
  }
}

function hideCards() {
  firstCard.classList.remove("flipped");
  secondCard.classList.remove("flipped");
  firstCard.classList.remove("wrong");
  secondCard.classList.remove("wrong");
  resetTurn();
}

function resetTurn() {
  firstCard = null;
  secondCard = null;
  lockBoard = false;
}

function checkWin() {
  if (matches === 8) {
    winMessage.textContent = "You won in " + moves + " moves!";
    winMessage.classList.add("show");
  }
}

restartButton.addEventListener("click", createBoard);

createBoard();
