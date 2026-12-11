let human_score = 0;
let computer_score = 0;

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function getHumanChoice() {
<<<<<<< HEAD
    let human_choice = prompt("Write your choice: rock, paper or sicssors");
=======
    let human_choice = prompt("Write your chose: rock, paper or sicssors");
>>>>>>> 85cc83516f112362da8e67a0c43cf62b1dddefcf
    
    // Make human_choice case-insensitive so that players can input "rock", "ROCK", "RocK", or other variations.
    return human_choice.toLowerCase();
}

function getComputerChoice() {
    // 0 - rock; 1 - paper; 2 - scissors
    let computer_choice = getRandomInt(3);
    
    if(computer_choice === 0) {
        return "rock";
    }
    if(computer_choice === 1) {
        return "paper";
    }
    return "scissors"
}

function printScore() {
    console.log("Your Score: " + human_score + " Computer Score: " + computer_score);
}

function playRound(human_choice, computer_choice) {
    let result = "You: " + human_choice + " Computer: " + computer_choice;

    console.log(result);

    if(human_choice === computer_choice) {
        console.log("No round winner!");
    }
    else if(human_choice < computer_choice){
        console.log("You win the round!");
        human_score++;
    }
    else {
        console.log("You lose the round!");
        computer_score++;
    }

    printScore();
}

function playGame() {
    const NUM_ROUNDS = 5;

    // Play NUM_ROUNDS rounds and decide a winner
    for(let i=0; i<NUM_ROUNDS; i++) {
        console.log("Round: " + (i+1))
        playRound(getHumanChoice(), getComputerChoice());
    }

    if(human_score === computer_score) {
        console.log("No game winner!");
    }
    else if(human_score > computer_score) {
        console.log("You win the game!");
    }
    else {
        console.log("You lose the game!");
    }

    human_score = 0;
    computer_score = 0;
}

playGame();
