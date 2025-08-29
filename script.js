const cells = document.querySelectorAll('.cell');
const gameStatus = document.getElementById('game-status');
const currentTurn = document.getElementById('current-turn');
const xWinsDisplay = document.getElementById('x-wins');
const oWinsDisplay = document.getElementById('o-wins');
const tiesDisplay = document.getElementById('ties');
const newGameBtn = document.getElementById('newGameBtn');
const resetScoreBtn = document.getElementById('resetScoreBtn');
const pvpBtn = document.getElementById('pvpBtn');
const aiBtn = document.getElementById('aiBtn');

let currentPlayer = 'X';
let gameBoard = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;
let vsAI = false;
let scores = { x: 0, o: 0, ties: 0 };

const winningConditions = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function handleCellClick(e) {
  const index = e.target.dataset.index;

  if (gameBoard[index] !== '' || !gameActive) return;

  gameBoard[index] = currentPlayer;
  e.target.textContent = currentPlayer;
  e.target.classList.add(currentPlayer.toLowerCase());

  if (checkWinner()) return;

  currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  currentTurn.textContent = currentPlayer;

  if (vsAI && currentPlayer === 'O') {
    setTimeout(aiMove, 500);
  }
}

function aiMove() {
  let emptyCells = gameBoard.map((val, idx) => val === '' ? idx : null).filter(v => v !== null);
  let choice = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  gameBoard[choice] = 'O';
  cells[choice].textContent = 'O';
  cells[choice].classList.add('o');

  if (checkWinner()) return;

  currentPlayer = 'X';
  currentTurn.textContent = currentPlayer;
}

function checkWinner() {
  for (let combo of winningConditions) {
    const [a, b, c] = combo;
    if (gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c]) {
      gameActive = false;
      gameStatus.textContent = `Player ${gameBoard[a]} Wins!`;
      gameStatus.classList.add('winner');

      combo.forEach(i => cells[i].classList.add('winning'));

      if (gameBoard[a] === 'X') scores.x++;
      else scores.o++;

      updateScoreDisplay();
      return true;
    }
  }

  if (!gameBoard.includes('')) {
    gameActive = false;
    gameStatus.textContent = "It's a Tie!";
    scores.ties++;
    updateScoreDisplay();
    return true;
  }

  return false;
}

function updateScoreDisplay() {
  xWinsDisplay.textContent = scores.x;
  oWinsDisplay.textContent = scores.o;
  tiesDisplay.textContent = scores.ties;
}

function resetGame() {
  currentPlayer = 'X';
  gameBoard = ['', '', '', '', '', '', '', '', ''];
  gameActive = true;
  gameStatus.textContent = 'Make your move!';
  gameStatus.classList.remove('winner');
  currentTurn.textContent = 'X';

  cells.forEach(cell => {
    cell.textContent = '';
    cell.classList.remove('x', 'o', 'winning');
  });
}

function resetScore() {
  scores = { x: 0, o: 0, ties: 0 };
  updateScoreDisplay();
  gameStatus.textContent = 'Make your move!';
  gameStatus.classList.remove('winner');
}

pvpBtn.addEventListener('click', () => {
  vsAI = false;
  pvpBtn.classList.add('active');
  aiBtn.classList.remove('active');
  resetGame();
});

aiBtn.addEventListener('click', () => {
  vsAI = true;
  aiBtn.classList.add('active');
  pvpBtn.classList.remove('active');
  resetGame();
});

cells.forEach(cell => cell.addEventListener('click', handleCellClick));
newGameBtn.addEventListener('click', resetGame);
resetScoreBtn.addEventListener('click', resetScore);
