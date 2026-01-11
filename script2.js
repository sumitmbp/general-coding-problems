let humanScore = 0;
let computerScore = 0;
function play(human){
    x=Math.random()*100+1;
    choice=human;
    if(x<=33){
        return ["rock",choice]
    }else if(x<=66){
        return ["paper",choice]
    }else{
        return ["scissor",choice]
    }
}
let i = 0
let options=["rock", "paper", "scissor"]
while(i<5){
    let randomInput=options[Math.floor(Math.random() * options.length)]
    let result = play(randomInput);
    let compMove = result[0];
    let humanMove = result[1];
    let roundResult = "";
    if(compMove === humanMove) {
        roundResult = "It's a Draw!";
    }else if((humanMove === "rock" && compMove === "scissor") ||
        (humanMove === "paper" && compMove === "rock") ||
        (humanMove === "scissor" && compMove === "paper")){
        roundResult = "Human Wins!";
        humanScore++; 
    } else {
        roundResult = "Computer Wins!";
        computerScore++;
    }
   console.log(`Round ${i + 1}: Human: ${humanMove} vs Computer: ${compMove} -> ${roundResult}`);
   i++
}
console.log(`Final Score - Human: ${humanScore} | Computer: ${computerScore}`);