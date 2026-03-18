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
function playRound () {
    roundCounter += 1
    if (humanChoice === "Rock") {
        if (compChoice === "Paper") {
            computerScore += 1
        }
        else if (compChoice === "Scissors") {
            humanScore += 1
        }
    }
    else if (humanChoice === "Paper") {
        if (compChoice === "Scissors") {
            computerScore += 1
        }
        else if (compChoice === "Rock") {
            humanScore += 1
        }
    }
    else if (humanChoice === "Scissors") {
        if (compChoice === "Rock") {
            computerScore += 1
        }
        else if (compChoice === "Paper") {
            humanScore += 1
        }
    }

}


const btns = document.querySelectorAll("button");
const mainBody = document.querySelector("body");
const roundDisplay = document.createElement("h3");
const displayChoice = document.createElement("p");
const displayCompChoice = document.createElement("p")
const displayScore = document.createElement("h4")

btns.forEach((btn) => {
btn.addEventListener("click", () => {
    if (roundCounter < 5){ 
        roundDisplay.textContent = "Round: " + roundCounter;
        mainBody.appendChild(roundDisplay);

        humanChoice = btn.getAttribute("class");
        
        displayChoice.textContent ="You chose: " + humanChoice;
        mainBody.appendChild(displayChoice);

        compChoice = getComputerChoice();
        
        displayCompChoice.textContent = "Computer chose: " + compChoice;
        mainBody.appendChild(displayCompChoice);

        playRound()

        displayScore.textContent = "The score is Human: " + humanScore + " vs Computer: " + computerScore
        mainBody.appendChild(displayScore)

        
    }

    else {
        roundDisplay.textContent = "Round: " + roundCounter;
        mainBody.appendChild(roundDisplay);

        humanChoice = btn.getAttribute("class");
        
        displayChoice.textContent ="You chose: " + humanChoice;
        mainBody.appendChild(displayChoice);

        compChoice = getComputerChoice();
        
        displayCompChoice.textContent = "Computer chose: " + compChoice;
        mainBody.appendChild(displayCompChoice);

        playRound()

        displayScore.textContent = "The score is Human: " + humanScore + " vs Computer: " + computerScore
        mainBody.appendChild(displayScore)

        const displayGameEnd = document.createElement("h2");
        if (humanScore > computerScore) {
           displayGameEnd.textContent = "You Win!!!" 
        }
        else if (humanScore < computerScore) {
            displayGameEnd.textContent = "You Lose!!!"
        }
        else if (humanScore == computerScore) {
            displayGameEnd.textContent = "It's a Tie!!!"
        }
        mainBody.appendChild(displayGameEnd);
    }
    });
});

