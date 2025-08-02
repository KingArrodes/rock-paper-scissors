let humanScore = 0;
let computerScore = 0;


console.log("Hey, welcome to console Rock Paper Scissors!");
console.log("You can input rock, paper, or scissors, but remember to input your choice in lowercase and exactly as stated!");
for (let i = 0; i < 5; i++) {
    playGame();
}


function getComputerChoice() {
    let compChoice = Math.random();
    if (compChoice <= 0.33) {
        return "rock";
    } else if (compChoice <= 0.66) {
        return "paper";
    } else {
        return "scissors";
    }

}

function getHumanChoice() {
    let humanChoice = prompt("What do you want to throw out?");
    return humanChoice;
}

function playGame() {
    let humanSelection = getHumanChoice().toLowerCase();
    let computerSelection = getComputerChoice().toLowerCase();
    playRound(humanSelection, computerSelection);
    function playRound(humanChoice, computerChoice) {
        if (humanChoice == "rock" && computerChoice == "paper") {
            console.log("You lose! Paper beats rock.");
            computerScore++;
        }
        else if (humanChoice == "rock" && computerChoice == "scissors") {
            console.log("You win! Rock beats scissors.");
            humanScore++;
        }
        else if (humanChoice == "paper" && computerChoice == "rock") {
            console.log("You win! Paper beats rock.");
            humanScore++
        }
        else if (humanChoice == "paper" && computerChoice == "scissors") {
            console.log("You lose! Scissors beats paper.");
            computerScore++;
        }
        else if (humanChoice == "scissors" && computerChoice == "rock") {
            console.log("You lose! Rock beats scissors.");
            computerScore++;
        }
        else if (humanChoice == "scissors" && computerChoice == "paper") {
            console.log("You win! Scissors beats paper");
            humanScore++;
        } 
        else if (humanChoice == computerChoice) {
            console.log("You tied!");
        }

    }
}