const announcement = document.querySelector("p");

function gameboard() {
    let board = [
        ["", "", ""],
        ["", "", ""],
        ["", "", ""],
    ];

    const getBoard = () => board;

    let validMove = true;

    function addMarker(row, col, player) {

        if (board[row][col] === "") {
            board[row][col] = player;
            validMove = true;
        } else {
            validMove = false;
        }
    }

    const getValidMove = () => validMove;

    const checkWinCondition = (marker) => {
        let won = false;

        if ((marker === board[0][0] && board[0][0] === board[0][1] && board[0][1] === board[0][2]) ||
            (marker === board[1][0] && board[1][0] === board[1][1] && board[1][1] === board[1][2]) ||
            (marker === board[2][0] && board[2][0] === board[2][1] && board[2][1] === board[2][2]) ||
            (marker === board[0][0] && board[0][0] === board[1][0] && board[1][0] === board[2][0]) ||
            (marker === board[0][1] && board[0][1] === board[1][1] && board[1][1] === board[2][1]) ||
            (marker === board[0][2] && board[0][2] === board[1][2] && board[1][2] === board[2][2]) ||
            (marker === board[0][0] && board[0][0] === board[1][1] && board[1][1] === board[2][2]) ||
            (marker === board[2][0] && board[2][0] === board[1][1] && board[1][1] === board[0][2])) {
            won = true;
        }

        return { won };
    }

    return { getBoard, addMarker, getValidMove, checkWinCondition };
}

function gameController() {
    const board = gameboard();

    const players = [
        {
            name: "Player One",
            marker: "X"
        },
        {
            name: "Player Two",
            marker: "O"
        }
    ];

    let activePlayer = players[0];

    function switchPlayerTurn() {
        activePlayer = activePlayer === players[0] ? players[1] : players[0];
    }

    const getActivePlayer = () => activePlayer;

    function printNewRound() {
        announcement.textContent = `${getActivePlayer().name}'s turn.`;
    }

    const playRound = (cell) => {
        let row;
        let col;

        switch(cell) {
            case "1":
                row = 0;
                col = 0;
                break;
            case "2":
                row = 0;
                col = 1;
                break;
            case "3":
                row = 0;
                col = 2;
                break;
            case "4":
                row = 1;
                col = 0;
                break;
            case "5":
                row = 1;
                col = 1;
                break;
            case "6":
                row = 1;
                col = 2;
                break;
            case "7":
                row = 2;
                col = 0;
                break;
            case "8":
                row = 2;
                col = 1;
                break;
            case "9":
                row = 2;
                col = 2;
                break;
        }

        board.addMarker(row, col, getActivePlayer().marker);

        let gameOver = false;

        if (board.getValidMove() === true) {
            const result = board.checkWinCondition(getActivePlayer().marker);

            if (result.won === true) {
                announcement.textContent = `${getActivePlayer().name} has won!`;
                gameOver = true;
            } else if ((result.won === false) && (board.getBoard().flat().includes("") === false)) {
                announcement.textContent = "It's a tie!";
                gameOver = true;
            } else {
                switchPlayerTurn();
                printNewRound();
            }
        } else {
            printNewRound();
        }

        return { gameOver };
    }

    printNewRound();

    return { playRound, getActivePlayer, getBoard: board.getBoard };
}

function displayController() {
    const game = gameController();
    const board = game.getBoard();

    function updateGameboard() {
        const gameboard = document.getElementById("container");

        while (gameboard.hasChildNodes()) {
            gameboard.removeChild(gameboard.firstChild);
        }

        function showOnGameboard(value, index) {
            const cell = document.createElement("button");
            cell.classList.add("cell");
            cell.textContent = value;
            cell.id = index + 1;
            gameboard.appendChild(cell);
        } 

        board.flat().forEach(showOnGameboard);
    }

    function playRound(cell) {
        const gameOver = game.playRound(cell).gameOver;
        updateGameboard();
        if (!gameOver) { clickToAddMarker() };
    }

    function clickToAddMarker() {
        const cells = document.querySelectorAll(".cell");
        cells.forEach((cell) => {
            cell.addEventListener("click", (event) => {
                const id = event.target.id;
                playRound(id);
            })
        })
    }

    updateGameboard();
    clickToAddMarker();
}

displayController();

const restartButton = document.getElementById("restart");
restartButton.addEventListener("click", () => {
    location.reload();
})