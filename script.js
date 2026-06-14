function gameboard() {
    let board = [
        [0, 0, 0],
        [0, 0, 0],
        [0, 0, 0],
    ];

    const getBoard = board;

    let invalidMove = false;

    function addMarker(row, col, player) {

        if (board[row][col] === 0) {
            board[row][col] = player;
            invalidMove = false;
        } else {
            console.log("That cell is already marked. Please choose another cell.")
            invalidMove = true;
        }
    }

    const getInvalidMove = () => invalidMove;

    const printBoard = () => {
        console.log(board);
    }

    return { getBoard, addMarker, getInvalidMove, printBoard };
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

        if (board.getInvalidMove() === false) {
            switchPlayerTurn();
            printNewRound();
        } else {
            printNewRound();
        }
    }

    printNewRound();

    return { playRound, getActivePlayer };
}

const game = gameController();