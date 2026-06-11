function gameboard() {
    const board = [
        [0, 0, 0],
        [0, 0, 0],
        [0, 0, 0],
    ];

    const printBoard = () => {
        console.log(board);
    }

    return { printBoard };
}