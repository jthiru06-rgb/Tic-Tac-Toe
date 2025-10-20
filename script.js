// Select DOM elements
const board = document.getElementById('board');
const message = document.getElementById('message');
const resetBtn = document.getElementById('resetBtn');
const onePlayerBtn = document.getElementById('onePlayerBtn');
const twoPlayerBtn = document.getElementById('twoPlayerBtn');
const levelSelection = document.getElementById('levelSelection');
const easyBtn = document.getElementById('easyBtn');
const mediumBtn = document.getElementById('mediumBtn');
const hardBtn = document.getElementById('hardBtn');

let cells = [];
let currentPlayer = 'X';
let gameActive = false;
let onePlayerMode = false;
let computerLevel = 'hard';

// Create board
function createBoard() {
  board.innerHTML = '';
  cells = [];
  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.addEventListener('click', () => handleClick(i));
    board.appendChild(cell);
    cells.push(cell);
  }
  message.textContent = `Player ${currentPlayer}'s turn`;
}

// Handle player click
function handleClick(index) {
  if (!gameActive || cells[index].textContent !== '') return;

  cells[index].textContent = currentPlayer;
  if (checkWinner()) {
    message.textContent = onePlayerMode && currentPlayer === 'O' ? `💻 Computer wins!` : `🎉 Player ${currentPlayer} wins!`;
    gameActive = false;
    return;
  }

  if (cells.every(cell => cell.textContent !== '')) {
    message.textContent = "It's a draw!";
    gameActive = false;
    return;
  }

  if (onePlayerMode) {
    if (currentPlayer === 'X') {
      currentPlayer = 'O';
      message.textContent = "Computer's turn";
      setTimeout(computerMove, 500);
      return;
    } else {
      currentPlayer = 'X';
    }
  } else {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  }

  message.textContent = `Player ${currentPlayer}'s turn`;
}

// Computer move
function computerMove() {
  let move = null;

  if (computerLevel === 'easy') {
    const empty = cells.map((cell, i) => cell.textContent === '' ? i : null).filter(i => i !== null);
    move = empty[Math.floor(Math.random() * empty.length)];
  } else if (computerLevel === 'medium') {
    if (Math.random() < 0.7) move = findBestMove('O') || findBestMove('X');
    if (move === null) {
      const empty = cells.map((cell, i) => cell.textContent === '' ? i : null).filter(i => i !== null);
      move = empty[Math.floor(Math.random() * empty.length)];
    }
  } else if (computerLevel === 'hard') {
    move = findBestMove('O') || findBestMove('X') || (cells[4].textContent === '' ? 4 : null);
    if (move === null) {
      const corners = [0,2,6,8].filter(i => cells[i].textContent === '');
      if (corners.length > 0) move = corners[Math.floor(Math.random() * corners.length)];
    }
    if (move === null) {
      const empty = cells.map((cell, i) => cell.textContent === '' ? i : null).filter(i => i !== null);
      move = empty[Math.floor(Math.random() * empty.length)];
    }
  }

  if (move !== null) cells[move].textContent = 'O';

  if (checkWinner()) {
    message.textContent = "💻 Computer wins!";
    gameActive = false;
    return;
  }

  if (cells.every(cell => cell.textContent !== '')) {
    message.textContent = "It's a draw!";
    gameActive = false;
    return;
  }

  currentPlayer = 'X';
  message.textContent = `Player ${currentPlayer}'s turn`;
}

// Find winning/blocking move
function findBestMove(player) {
  const winningCombinations = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  for (let combo of winningCombinations) {
    const [a,b,c] = combo;
    const values = [cells[a].textContent, cells[b].textContent, cells[c].textContent];
    if (values.filter(v => v === player).length === 2 && values.includes('')) {
      return combo[values.indexOf('')];
    }
  }
  return null;
}

// Check winner
function checkWinner() {
  const winningCombinations = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  return winningCombinations.some(combo => {
    const [a,b,c] = combo;
    return cells[a].textContent && cells[a].textContent === cells[b].textContent && cells[a].textContent === cells[c].textContent;
  });
}

// Reset game
resetBtn.addEventListener('click', () => {
  currentPlayer = 'X';
  gameActive = true;
  createBoard();
  if(onePlayerMode) levelSelection.style.display = 'block';
});

// Mode selection
onePlayerBtn.addEventListener('click', () => {
  onePlayerMode = true;
  levelSelection.style.display = 'block';
});

twoPlayerBtn.addEventListener('click', () => {
  onePlayerMode = false;
  levelSelection.style.display = 'none';
  startGame();
});

// Level selection
easyBtn.addEventListener('click', () => {
  computerLevel = 'easy';
  startGame();
});

mediumBtn.addEventListener('click', () => {
  computerLevel = 'medium';
  startGame();
});

hardBtn.addEventListener('click', () => {
  computerLevel = 'hard';
  startGame();
});

// Start game
function startGame() {
  currentPlayer = 'X';
  gameActive = true;
  createBoard();
  message.textContent = `Player ${currentPlayer}'s turn`;
}
