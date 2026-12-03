
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let currentPlayer = "X";
let gameActive = true;

let board = ["", "", "", "", "", "", "", "", ""];

let scoreX = 0;
let scoreO = 0;

// All possible winning combinations
const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Handle cell clicks
cells.forEach(cell => {
    cell.addEventListener("click", () => {

        const index = Number(cell.dataset.index);

        if (!gameActive || board[index] !== "") {
            return;
        }

        board[index] = currentPlayer;

        cell.textContent = currentPlayer;

        cell.classList.add(currentPlayer.toLowerCase());

        checkWinner();
    });
});

// Check winner
function checkWinner() {

    let winningCombo = null;

    for (let combo of winningCombinations) {

        const [a, b, c] = combo;

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[b] === board[c]
        ) {
            winningCombo = combo;
            break;
        }
    }

    // If someone wins
    if (winningCombo) {

        gameActive = false;

        winningCombo.forEach(index => {
            cells[index].classList.add("winner");
        });

        statusText.textContent =
            "🎉 Player " + currentPlayer + " Wins!";

        if (currentPlayer === "X") {

            scoreX++;

            document.getElementById("scoreX").textContent = scoreX;

        } else {

            scoreO++;

            document.getElementById("scoreO").textContent = scoreO;
        }

        return;
    }

    // Check draw
    if (!board.includes("")) {

        gameActive = false;

        statusText.textContent = "🤝 It's a Draw!";

        return;
    }

    // Switch player
    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent =
        "Player " + currentPlayer + "'s Turn";
}

// Start a new game
function resetGame() {

    board = ["", "", "", "", "", "", "", "", ""];

    currentPlayer = "X";

    gameActive = true;

    cells.forEach(cell => {

        cell.textContent = "";

        cell.className = "cell";

    });

    statusText.textContent = "Player X's Turn";
}

// Reset score
function resetScore() {

    scoreX = 0;

    scoreO = 0;

    document.getElementById("scoreX").textContent = "0";

    document.getElementById("scoreO").textContent = "0";

    resetGame();
}
