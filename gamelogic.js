//Pseudocode plan:
//DISPLAY welcome message and player choice
//GET player input as a string
//DETERMINE computer selection
//IF player beats computer:
    //THEN INCREMENT player score by 1
//ELSE:
    //INCREMENT computer score by 1
//ENDIF
//DISPLAY current score
//INIT game for next round
//REPEAT game 
    //UNTIL round 5
//DISPLAY final Score
//DETERMINE winner
//DISPLAY Winner
//DISPLAY play again option
//INIT entire game

let humanScore = 0
let computerScore = 0
let roundCounter = 1

function getComputerChoice() {
    let compLogic = Math.floor(Math.random() * 3 ) + 1;
    let compSelect = ""

    if (compLogic === 1) {
        compSelect = "Rock"
    }
    else if (compLogic === 2) {
        compSelect = "Paper"
    }
    else if (compLogic === 3) {
        compSelect = "Scissors"
    }
    return compSelect;
}

function getHumanChoice () {
    let humanSelect = prompt("Please choose Rock, Paper, or Scissors: ")
    return humanSelect;
}

function playRound () {
    let humanChoice = getHumanChoice();
    let compChoice = getComputerChoice();
    roundCounter += 1
    if (humanChoice === "Rock") {
        if (compChoice === "Paper") {
            computerScore += 1
            console.log("You lose! Paper beats Rock")
        }
        else if (compChoice === "Scissors") {
            humanScore += 1
            console.log("You Win! Rock beats Scissors")
        }
        else if (compChoice === "Rock"){
            console.log("TIED")
        }
    }
    else if (humanChoice === "Paper") {
        if (compChoice === "Scissors") {
            computerScore += 1
            console.log("You lose! Scissors beats Rock")
        }
        else if (compChoice === "Rock") {
            humanScore += 1
            console.log("You Win! Paper beats Rock")
        }
        else if (compChoice === "Paper"){
            console.log("TIED")
        }
    }
    else if (humanChoice === "Scissors") {
        if (compChoice === "Rock") {
            computerScore += 1
            console.log("You lose! Rock beats Scissors")
        }
        else if (compChoice === "Paper") {
            humanScore += 1
            console.log("You Win! Scissors beats Paper")
        }
        else if (compChoice === "Scissors"){
            console.log("TIED")
        }
    }

}

function playGame(){
    playRound()
    playRound()
    playRound()
    playRound()
    playRound()
    if (roundCounter <= 5){
    console.log(`The score is ${humanScore} to ${computerScore}!`);
   }
   else if (roundCounter > 5){
        if (humanScore > computerScore){
            console.log("YOU WIN!!!")
        } 
        else if (humanScore < computerScore){
            console.log("YOU LOSE!")
        }
        else if (humanScore === computerScore){
            console.log("TIED")
        }

   }
}
