// display winner on screen
// players can't play once game has been won
// reset button
// Players can choose name and symbol


const grid = document.querySelector('.grid');
const gridItems = document.querySelectorAll(".grid-item");
const startGame = document.querySelector(".start");
const players = document.querySelector(".players");
const game = document.querySelector(".game");
const reset = document.querySelector(".reset");
const player1Display = document.querySelector(".player1-display");
const player2Display = document.querySelector(".player2-display");


let Player1;
let Player2;
let gameOver = false;


let currentPlayer = "X";
const winningCombos = 
[
        // Rows
    [[0,0], [0,1], [0,2]],
    [[1,0], [1,1], [1,2]],
    [[2,0], [2,1], [2,2]],

    // Columns
    [[0,0], [1,0], [2,0]],
    [[0,1], [1,1], [2,1]],
    [[0,2], [1,2], [2,2]],

    // Diagonals
    [[0,0], [1,1], [2,2]],
    [[0,2], [1,1], [2,0]]
];

let board = [
    ["","",""],
    ["","",""],
    ["","",""],
];

    
 gridItems.forEach((gridItem, index) => {
    gridItem.addEventListener('click', function(event) {

    if (gameOver) return;



    const child = event.target.closest('.grid-item');

    const row = Math.floor(index/3);
    const col = index%3;

    console.log(row, col);

    if (child.textContent === '') {
        child.textContent = currentPlayer;

        board[row][col] = currentPlayer;

        if (checkWinner() === "X") {
            console.log(Player1.name + "has "+ Player1.wins + " wins");
            Player1.wins += 1
            gameOver = true;

        } else if (checkWinner() === "O") {
            console.log(Player2.name + "has "+ Player2.wins + " wins");
            Player2.wins += 1;
            gameOver = true;


        } else if (checkWinner() === "cat's game"){
            console.log("Cat's Game");
            gameOver = true;
        }

        currentPlayer = currentPlayer === "X" ? "O" : "X";
    }

    });
});

reset.addEventListener("click", () => {
    gameOver = false;
    board = [
    ["","",""],
    ["","",""],
    ["","",""],
    ];

    gridItems.forEach(gridItem => {
        gridItem.textContent = "";
    });

    currentPlayer = "X";

    player1Display.textContent = Player1.name + " wins: " + Player1.wins;
    player2Display.textContent = Player2.name + " wins: " + Player2.wins;



});

startGame.addEventListener("click", () => {
    const playerX = document.querySelector(".player-x").value;
    const playerO = document.querySelector(".player-o").value;

    if (playerX === "" || playerO === "") {
        alert("Add player name");
    } else {

        Player1 = new Player("X", playerX, 0);
        Player2 = new Player("O", playerO, 0);

        player1Display.textContent = Player1.name + " wins: " + 0;
        player2Display.textContent = Player2.name + " wins: " + 0;


        players.style.display = "none";
        game.style.display = "flex";

    }
});








function checkWinner() {
    for (const combo of winningCombos) { 
        
        const [a,b,c] = combo;

        const first = board[a[0]][a[1]];

        if (first !== "" && first === board[b[0]][b[1]] && first === board[c[0]][c[1]]) {
            return first;
        }
    }
    
    for (const row of board) {
        for (const cell of row) {
            if (cell === "") {
            return;
        }
        }  
    }

    return "cat's game";
}




function Player(symbol, name, wins) {
  this.symbol = symbol;
  this.name = name;
  this.wins = wins;

}


