function takeLives(){
    //Convert NodeList to Array
    let livesArr = Array.from(document.querySelectorAll(".heart"));
    livesArr.pop();
}

function getComputerChoice(){
   let choices = ["rock", "paper", "scissors"];
   let random_index = Math.floor(Math.random() * choices.length);
   return choices[random_index];
}
function displayScore(humanScore, computerScore){
   let playerScoreSpan = document.querySelector(".score-points-you");
   let computerScoreSpan = document.querySelector(".score-points-cpu");

   playerScoreSpan.textContent = humanScore;
   computerScoreSpan.textContent = computerScore;
}

function game_logic(user_choice, computer_choice){
   if (user_choice === "rock"){
      if (computer_choice === "rock"){
         
         console.log("TIE");
      }else if (computer_choice === "paper"){
         console.log("COMPUTER WINS");
         computerScore += 1;
      }else{
         console.log("YOU WIN");
         userScore += 1;
      }
      console.log(`You chose ${user_choice} and computer chose ${computer_choice}`);
   }
   if (user_choice === "paper"){
      if (computer_choice === "rock"){
         console.log("You win");
         userScore += 1;
      }else if (computer_choice ==="paper"){
         console.log("TIE");
      }else{
         console.log("Computer wins!");
         computerScore += 1;
      }
      console.log(`You chose ${user_choice} and computer chose ${computer_choice}`);
   }
   if (user_choice === "scissors"){
      if(computer_choice === "scissors"){
         console.log("TIE");
      }else if (computer_choice === "paper"){
         console.log("YOU WIN");
         userScore +=1;
      }else{
         console.log("COMPUTER_WINS");
         computerScore +=1;
      }
      console.log(`You chose ${user_choice} and computer chose ${computer_choice}`);
   }
   console.log(`User: ${userScore}      Computer: ${computerScore}`)
   displayScore(userScore, computerScore);

}

let userScore = 0;
let computerScore = 0;
let rock_btn = document.querySelector("#rock").addEventListener("click", () =>{
   game_logic("rock", getComputerChoice());
});
let paper_btn = document.querySelector("#paper").addEventListener("click", () =>{
   game_logic("paper", getComputerChoice());
});
let scissors_btn = document.querySelector("#scissors").addEventListener("click", () =>{
   game_logic("scissors", getComputerChoice());
})











































