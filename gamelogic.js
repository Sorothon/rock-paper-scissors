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

function getComputerChoice() {
    let compSelect = Math.floor(Math.random() * 3 ) + 1;
    let compChoice = ""

    if (compSelect === 1) {
        compChoice = "Rock"
    }
    else if (compSelect === 2) {
        compChoice = "Paper"
    }
    else if (compSelect === 3) {
        compChoice = "Scissors"
    }
    return compChoice;
}

function getHumanChoice () {
    let humanChoice = prompt("Please choose Rock, Paper, or Scissors: ")
    return humanChoice;
}