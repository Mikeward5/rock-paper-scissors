// get computer choice (DONE)
// get user choice
// keep track of human score and computer score
// play a round
// end a round when a player gets to 5
let humanScore = 0;
let computerScore = 0;
let round = 0

let getComputerChoice = () => {
    let number = Math.floor(Math.random()  * 3)
    switch(number) {
        case 0:
            return 'rock';
            break;
        case 1:
            return 'paper';
            break;
        case 2:
            return 'scissors';
            break;
    }
}

let getHumanChoice = () => {
   let humanChoice = prompt("rock, paper, or scissors?").toLowerCase();

    while (humanChoice !== "rock" && humanChoice !== "paper" && humanChoice !== "scissors") {
        humanChoice = prompt("please choose either rock, paper or scissors!!!").toLowerCase();
    }
        return humanChoice;
    }

const playRound = (humanChoice, computerChoice) => {
  if(humanChoice === computerChoice) {
    console.log("This round is a draw");
    return;
  }
  if(humanChoice === "rock") {
    if(computerChoice === "paper") {
        computerScore++
        console.log("The computer has won")
        console.log("Computer score: " + computerScore);
        console.log("Human score: " + humanScore);
    }
    if(computerChoice === "scissors") {
        humanScore++
        console.log("You have won this round");
        console.log("Computer score: " + computerScore);
        console.log("Human score: " + humanScore);
    }
  }
  if(humanChoice === "paper") {
    if(computerChoice === "scissors") {
        computerScore++
        console.log("The computer has won");
        console.log("Computer score: " + computerScore);
        console.log("Human score: " + humanScore);
    }
    if(computerChoice === "rock") {
        humanScore++
        console.log("You have won this round");
        console.log("Computer score: " + computerScore);
        console.log("Human score: " + humanScore);
    }
  }
  if(humanChoice === "scissors") {
    if(computerChoice === "rock") {
        computerScore++
        console.log("The computer has won");
        console.log("Computer score: " + computerScore);
        console.log("Human score: " + humanScore);
    }
    if(computerChoice === "paper") {
        humanScore++
        console.log("You have won this round");
        console.log("Computer score: " + computerScore);
        console.log("Human score: " + humanScore);
    }
  }
}

const playGame = () => {
    do {
        const humanSelection = getHumanChoice();
        console.log(humanSelection)
        const computerSelection = getComputerChoice()
        console.log(computerSelection);
        playRound(humanSelection, computerSelection);
        round++
        console.log("Round " + round)
} while (round <= 4)
}


playGame();

