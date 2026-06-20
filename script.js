function gameboard() {
    let board = [
        [0, 0, 0],
        [0, 0, 0],
        [0, 0, 0],
    ];

    const getBoard = () => board;

    let validMove = true;

    function addMarker(row, col, player) {

        if (board[row][col] === 0) {
            board[row][col] = player;
            validMove = true;
        } else {
            console.log("That cell is already marked. Please choose another cell.")
            validMove = false;
        }
    }

    const getValidMove = () => validMove;

    const printBoard = () => {
        console.log(board);
    }

    const checkWinCondition = () => {
        let won = false;

        if ((game.getActivePlayer().marker === board[0][0] && board[0][0] === board[0][1] && board[0][1] === board[0][2]) ||
            (game.getActivePlayer().marker === board[1][0] && board[1][0] === board[1][1] && board[1][1] === board[1][2]) ||
            (game.getActivePlayer().marker === board[2][0] && board[2][0] === board[2][1] && board[2][1] === board[2][2]) ||
            (game.getActivePlayer().marker === board[0][0] && board[0][0] === board[1][0] && board[1][0] === board[2][0]) ||
            (game.getActivePlayer().marker === board[0][1] && board[0][1] === board[1][1] && board[1][1] === board[2][1]) ||
            (game.getActivePlayer().marker === board[0][2] && board[0][2] === board[1][2] && board[1][2] === board[2][2]) ||
            (game.getActivePlayer().marker === board[0][0] && board[0][0] === board[1][1] && board[1][1] === board[2][2]) ||
            (game.getActivePlayer().marker === board[2][0] && board[2][0] === board[1][1] && board[1][1] === board[0][2])) {
            won = true;
        }

        return { won };
    }

    return { getBoard, addMarker, getValidMove, printBoard, checkWinCondition };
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
        board.printBoard();
        console.log(`${getActivePlayer().name}'s turn.`);
    }

    const playRound = (cell) => {
        let row;
        let col;

        switch(cell) {
            case "topLeft":
                row = 0;
                col = 0;
                break;
            case "topMiddle":
                row = 0;
                col = 1;
                break;
            case "topRight":
                row = 0;
                col = 2;
                break;
            case "middleLeft":
                row = 1;
                col = 0;
                break;
            case "center":
                row = 1;
                col = 1;
                break;
            case "middleRight":
                row = 1;
                col = 2;
                break;
            case "bottomLeft":
                row = 2;
                col = 0;
                break;
            case "bottomMiddle":
                row = 2;
                col = 1;
                break;
            case "bottomRight":
                row = 2;
                col = 2;
                break;
        }

        board.addMarker(row, col, getActivePlayer().marker);

        if (board.getValidMove() === true) {
            const result = board.checkWinCondition();

            if (result.won === true) {
                board.printBoard();
                console.log(`${game.getActivePlayer().name} has won!`);
            } else if ((result.won === false) && (board.getBoard().flat().includes(0) === false)) {
                board.printBoard();
                console.log("It's a tie!");
            } else {
                switchPlayerTurn();
                printNewRound();
            }
        } else {
            printNewRound();
        }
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
            gameboard.appendChild(cell);
        } 

        board.flat().forEach(showOnGameboard);
    }

    function playRound(cell) {
        game.playRound(cell);
    }

    return { updateGameboard, playRound };
}