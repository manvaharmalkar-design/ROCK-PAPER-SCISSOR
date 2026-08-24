let playerScore = 0;
let computerScore = 0;

function playGame(playerChoice) {

    // Stop the game if someone already won
    if (playerScore === 4 || computerScore === 4) {
        return;
    }

    let choices = ["Rock", "Paper", "Scissors"];
    let computerChoice = choices[Math.floor(Math.random() * 3)];

    let result = "";

    if (playerChoice === computerChoice) {
        result = "DRAW! 🤝";
    }
    else if (
        (playerChoice === "Rock" && computerChoice === "Scissors") ||
        (playerChoice === "Paper" && computerChoice === "Rock") ||
        (playerChoice === "Scissors" && computerChoice === "Paper")
    ) {
        result = "YOU WIN THIS ROUND! 🎉";
        playerScore++;
    }
    else {
        result = "YOU LOSE THIS ROUND! 😭";
        computerScore++;
    }

    document.getElementById("computer").innerHTML =
        "COMPUTER CHOSE: " + computerChoice;

    document.getElementById("result").innerHTML =
        result;

    document.getElementById("score").innerHTML =
        "YOU: " + playerScore + " | COMPUTER: " + computerScore;

    // Best of 7 winner
    if (playerScore === 4) {
        document.getElementById("result").innerHTML =
            "🏆 YOU WON THE GAME! 🏆";
    }
    else if (computerScore === 4) {
        document.getElementById("result").innerHTML =
            "💙 COMPUTER WON THE GAME! 💙";
    }
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;

    document.getElementById("computer").innerHTML =
        "COMPUTER CHOSE: —";

    document.getElementById("result").innerHTML =
        "MAKE YOUR MOVE!";

    document.getElementById("score").innerHTML =
        "YOU: 0 | COMPUTER: 0";
}
