function getComputerChoice(){
    const randoMizer = Math.floor(Math.random()*3);
    let computerChoice = "";
    
    if(randoMizer === 0)
        computerChoice = "Rock";
    else if(randoMizer === 1)
        computerChoice = "Paper";
    else if(randoMizer === 2)
        computerChoice = "Scissors";

    return computerChoice;
}

function playGame(){
    const buttonClicked = document.querySelectorAll("button");
    const computerChoice = getComputerChoice();

    let humanChoice = "";
    buttonClicked.forEach(button =>{
        button.addEventListener("click", () =>{
            humanChoice = button.id;
            const result = matchResult(humanChoice, computerChoice);
            document.getElementById("result").innerHTML = "You choose : "+ humanChoice + 
" and Computer choose : "+ computerChoice + " Result = "+ result;

        });
    });

}

function matchResult(humanChoice, computerChoice){
    let result = "";

    if((computerChoice === "Rock" && humanChoice === "Rock") ||
       (computerChoice === "Paper" && humanChoice === "Paper") ||
       (computerChoice === "Scissors" && humanChoice === "Scissors"))
        result ="Draw";
    else if((computerChoice === "Rock" && humanChoice === "Paper") ||
            (computerChoice === "Paper" && humanChoice === "Scissors") ||
            (computerChoice === "Scissors" && humanChoice === "Rock"))
        result = "Win";
    else if((computerChoice === "Rock" && humanChoice === "Scissors") ||
            (computerChoice === "Paper" && humanChoice === "Rock") ||
            (computerChoice === "Scissors" && humanChoice === "Paper"))
        result = "Lose";

    return result;

}


playGame();






