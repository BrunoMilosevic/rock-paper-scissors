function takeLives(){
    document.querySelector(".heart").remove();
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
function displayWeapons(humanWeapon, computerWeapon){
   displayParagraph.textContent = `YOU CHOSE: ${humanWeapon} - COMPUTER CHOSE: ${computerWeapon}`;
}
function enableButtons(){
   rock_btn.disabled = false;
   paper_btn.disabled = false;
   scissors_btn.disabled = false;
}
function blockButtons(){
   rock_btn.disabled = true;
   paper_btn.disabled = true;
   scissors_btn.disabled = true;
}
function resetScore(){
   computerScore = 0;
   userScore = 0;
}
function resetGame(){
   let livesDiv = document.querySelector(".lives");
   livesDiv.innerHTML = ""; // To empty the .lives div
   for (let i = 0; i < 5; i++){
      let heart = document.createElement("span");
      heart.className = "heart";
      heart.textContent = "💙";
      livesDiv.appendChild(heart);
   }
   enableButtons();
   resetScore();
   displayScore(userScore, computerScore);
   displayWeapons("", "");
   let weaponsHeader = document.createElement("h3")
   weaponsHeader.textContent = "CHOOSE YOUR WEAPON";
   messageDiv.appendChild(weaponsHeader);
   document.querySelector(".message-display button").remove();
}


function game_logic(userChoice, computerChoice){

   if (userChoice === "rock"){
      if (computerChoice === "rock"){
         console.log("TIE");
      }else if (computerChoice === "paper"){
         console.log("COMPUTER WINS");
         computerScore += 1;
         takeLives()
      }else{
         console.log("YOU WIN");
         userScore += 1;
      }
      console.log(`You chose ${userChoice} and computer chose ${computerChoice}`);
      displayScore(userScore, computerScore);
   }
   if (userChoice === "paper"){
      if (computerChoice === "rock"){
         console.log("You win");
         userScore += 1;
      }else if (computerChoice ==="paper"){
         console.log("TIE");
      }else{
         console.log("Computer wins!");
         computerScore += 1;
         takeLives()
      }
      console.log(`You chose ${userChoice} and computer chose ${computerChoice}`);
      displayScore(userScore, computerScore);
   }
   if (userChoice === "scissors"){
      if(computerChoice === "scissors"){
         console.log("TIE");
      }else if (computerChoice === "paper"){
         console.log("YOU WIN");
         userScore +=1;
      }else{
         console.log("COMPUTER_WINS");
         computerScore +=1;
         takeLives()
      }
      console.log(`You chose ${userChoice} and computer chose ${computerChoice}`);
      displayScore(userScore, computerScore);
   }
   if (userScore === 5 || computerScore === 5){
      let weaponsHeader = document.querySelector(".message-display h3");
      weaponsHeader.remove();
      blockButtons();
      let resetBtn = document.createElement("button")
      resetBtn.textContent = "RESET";
      resetBtn.addEventListener("click", resetGame)
      messageDiv.appendChild(resetBtn)
   }
   if (computerScore === 5){
      displayParagraph.textContent = "COMPUTER WON THE GAME";
      blockButtons();
   if (userScore === 5){
      displayParagraph.textContent = "YOU WON THE GAME!"
   }   
   console.log(`User: ${userScore}      Computer: ${computerScore}`)
   
   }
   let userWeapon = userChoice == "rock" ? "🪨" : userChoice == "paper" ? "📄" : "✂️";
   let computerWeapon =  computerChoice == "rock" ? "🪨" : computerChoice == "paper" ? "📄" : "✂️";
   displayWeapons(userWeapon, computerWeapon);


}

let userScore = 0;
let computerScore = 0;
let rock_btn = document.querySelector("#rock")
rock_btn.addEventListener("click", () =>{
   game_logic("rock", getComputerChoice());
});
let paper_btn = document.querySelector("#paper")
paper_btn.addEventListener("click", () =>{
   game_logic("paper", getComputerChoice());
});
let scissors_btn = document.querySelector("#scissors")
scissors_btn.addEventListener("click", () =>{
   game_logic("scissors", getComputerChoice());
});
let displayParagraph = document.querySelector(".weapons-display");
let messageDiv = document.querySelector(".message-display");











































