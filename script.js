function getComputerChoice() {
    let random = Math.floor((Math.random() * 3));
    switch (random) {
        case 0:
            return "rock";
        case 1:
            return "paper";
        case 2:
            return "scissors";
        default:
            return;
    }
}

function getHumanChoice() {
    return prompt("Input Hand(rock/paper/scissors): ").toLowerCase();
}

function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}

function playGame() {
    function playRound(humanChoice, computerChoice) {
        let message = "";
        let outcome = "";

        if (humanChoice === computerChoice) {
            outcome = 'draw';
        }
        else {
            if (humanChoice === 'rock') {
                if (computerChoice === 'paper') {
                    outcome = 'lose';
                }
                else {
                    outcome = 'win';
                }
            }
            else if (humanChoice === 'paper') {
                if (computerChoice === 'rock') {
                    outcome = 'win';
                }
                else {
                    outcome = 'lose';
                }
            }
            else {
                if (computerChoice === 'rock') {
                    outcome = 'lose';
                }
                else {
                    outcome = 'win';
                }
            }
        }

        updateScore(outcome);
        message = generateMessage(outcome, humanChoice, computerChoice);
        console.log(message);
    }

    function updateScore(outcome) {
        switch (outcome) {
            case 'win':
                humanScore++;
                break;
            case 'lose':
                computerScore++;
                break;
            default:
                break;
        }
    }

    let nGame = 5;
    let humanScore = 0;
    let computerScore = 0;

    for (let i = 0; i < nGame; i++) {
        playRound(getHumanChoice(), getComputerChoice());
    }

    console.log(`SCORING\nHuman: ${humanScore}\nComputer: ${computerScore}`);
}


function generateMessage(outcome, humanChoice, computerChoice) {
    if (outcome === 'win') {
        return `You win! ${capitalize(humanChoice)} beats ${capitalize(computerChoice)}.`;
    }
    else if (outcome === 'lose') {
        return `You lose! ${capitalize(computerChoice)} beats ${capitalize(humanChoice)}.`;
    }
    else {
        return `Draw! ${capitalize(humanChoice)} ties with ${capitalize(computerChoice)}`;
    }
}

playGame();