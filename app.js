let userScore =0;
let compScore = 0;
let drawScore =0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const compSc = document.querySelector("#comp");
const youSc = document.querySelector("#you");
const drawSc = document.querySelector("#draw");


const genCompChoice = () =>
{
    const option = ["rock" , "paper" , "scissors"];
    const random = Math.floor(Math.random() * 3);
    return option[random];
};

const draw = () =>{
    console.log("Game is draw !");
    msg.innerText ="game Draw !";

};

const showWinner = (userWin,compChoice,userChoice) =>{
    if(userWin){
        userScore++;
youSc.innerText = userScore;
        console.log("You Win !");
        msg.innerText =`you Won ! your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
    }else {
        compScore++;
compSc.innerText = compScore;
        console.log("Comp Win !");
        msg.innerText =`you Lose ! computer choice ${compChoice} beats ${userChoice}`;
        msg.style.backgroundColor="red";
    }
};
const playGame =(userChoice) =>
{
    console.log("User Choice :" , userChoice);
    const compChoice = genCompChoice();
    console.log("Computer Choice =" , compChoice);

if(userChoice===compChoice){
    draw();
    drawScore++;
    drawSc.innerText =drawScore;

}else {
    let userWin =true;
    if(userChoice ==="rock"){
        userWin = compChoice ==="paper" ? false : true;
    } else if(userChoice ==="paper"){
        userWin = compChoice === "scissors" ? false : true;
    }else {
        userWin= compChoice==="rock" ? false :true;
    }
    showWinner(userWin,compChoice,userChoice );


}
};


choices.forEach((choice) =>
{
// console.log(choice);
choice.addEventListener("click" ,() => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
});
});

