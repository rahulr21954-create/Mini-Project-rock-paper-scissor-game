let userScore=0;
let compScore=0;
let choices=document.querySelectorAll(".choice");

let msg=document.querySelector("#msg");
let cscore=document.querySelector("#comp-score");
let uscore=document.querySelector("#user-score");
let computerChoice=document.querySelector("#computerChoice");
let yourChoice=document.querySelector("#yourChoice");

//computer choice generation
let genCompChoice=()=>{
    let compChoice=["rock","paper","scissors"];
    const randIdx=Math.floor(Math.random()*3);
    computerChoice.innerText=compChoice[randIdx];
    return compChoice[randIdx];
}
//user choice generation
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        let userChoice=choice.getAttribute("id");
        yourChoice.innerText=userChoice;
        playGame(userChoice);
    });
});

const showWinner=(userWin)=>{
    if(userWin===true){
        console.log("You win!__");
        userScore++;
        msg.innerText="You Win.";
        msg.style.backgroundColor="green";
        uscore.innerText=userScore;
    }
    else{
        console.log("You Lose!__");
        compScore++;
        msg.innerText="You Lose.";
        msg.style.backgroundColor="red";
        cscore.innerText=compScore;
    }
}

const drawGame=()=>{
    console.log("Game is Draw!__");
    msg.innerText="Game is Draw! Play again.";
    msg.style.backgroundColor=" rgb(20, 20, 70)";
}
const playGame=(userChoice)=>{
    console.log("user choice=",userChoice);
    const compChoice=genCompChoice();
    console.log("computer choice=",compChoice);
    if(userChoice===compChoice){
        drawGame();
    }
    else{
         let userWin=true;
        if(userChoice==="rock"){
            //genCompChoice=scissors,paper
            userWin=compChoice==="paper"?false:true;
        }
        else if(userChoice==="paper"){
            //rock,scissors
            userWin=compChoice==="scissors"?false:true;
        }
        else{
            //rock,paper
            userWin=compChoice==="rock"?false:true;
        }
         showWinner(userWin);
    }
};