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

function getHumanChoice(){
    return prompt("Input Hand(rock/paper/scissors): ").toLowerCase();
}

