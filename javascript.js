const ROCK = "rock";
const PAPER = "paper";
const SCISSORS = "scissors";

// INTERFACE

const buttonRock = document.querySelector(".buttonRock");
const buttonPaper = document.querySelector(".buttonPaper");
const buttonScissors = document.querySelector(".buttonScissors");
const divGameLog = document.querySelector(".game-log");

function buttonRockEventListener() {
    playGame(ROCK);
}

function buttonPaperEventListener() {
    playGame(PAPER);
}

function buttonScissorsEventListener() {
    playGame(SCISSORS);
}

function addTextToGameLog(text) {
    let textNode = document.createTextNode(text);
    let paragraph = document.createElement("p");

    paragraph.appendChild(textNode);
    divGameLog.appendChild(paragraph);
}

function cleanGameLog() {
    let childs = divGameLog.querySelectorAll("p");

    for(child of childs) {
        divGameLog.removeChild(child);
    }
}

buttonRock.addEventListener("click", buttonRockEventListener);
buttonPaper.addEventListener("click", buttonPaperEventListener);
buttonScissors.addEventListener("click", buttonScissorsEventListener);

// GAME LOGIC

const MAX_ROUNDS = 5;

let human_score = 0;
let computer_score = 0;
let rounds_number = 1;

function getRandomInt(max) {
    return Math.floor(Math.random() * max);
}

function getComputerChoice() {
    // 0 - rock; 1 - paper; 2 - scissors
    let computer_choice = getRandomInt(3);
    
    if(computer_choice === 0) {
        return ROCK;
    }
    if(computer_choice === 1) {
        return PAPER;
    }
    return SCISSORS;
}

function playRound(human_choice, computer_choice) {
    addTextToGameLog("You: " + human_choice + ". Computer: " + computer_choice + ".");

    if(human_choice === computer_choice) {
        addTextToGameLog("No round winner!");
    }   
    else {
        let human_wins = 
            human_choice === ROCK && computer_choice === SCISSORS ||
            human_choice === PAPER && computer_choice === ROCK ||
            human_choice === SCISSORS && computer_choice === PAPER;

        if(human_wins){
            addTextToGameLog("You win the round!");
            human_score++;
        }
        else {
            addTextToGameLog("You lose the round!");
            computer_score++;
        }
    }

    addTextToGameLog("Your Score: " + human_score + ". Computer Score: " + computer_score + ".");
}

function playGame(human_choice) {
    if(rounds_number === 1) {
        cleanGameLog();
    }

    playRound(human_choice, getComputerChoice());

    if(rounds_number < MAX_ROUNDS) {
        rounds_number++;
    }
    else {
        if(human_score === computer_score) {
            addTextToGameLog("No game winner!");
        }
        else if(human_score > computer_score) {
            addTextToGameLog("You win the game!");
        }
        else {
            addTextToGameLog("You lose the game!");
        }

        human_score = 0;
        computer_score = 0;
        rounds_number = 1;
    }
}
