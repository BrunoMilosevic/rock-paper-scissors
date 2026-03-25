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

function game_logic(user_choice, computer_choice){
   if (user_choice === "rock"){
      if (computer_choice === "rock"){
         
         console.log("TIE");
      }else if (computer_choice === "paper"){
         console.log("COMPUTER WINS");
      }else{
         console.log("YOU WIN")
      }
      console.log(`You chose ${user_choice} and computer chose ${computer_choice}`);
   }
   if (user_choice === "paper"){
      if (computer_choice === "rock"){
         console.log("You win");
      }else if (computer_choice ==="paper"){
         console.log("TIE");
      }else{
         console.log("Computer wins!")
      }
      console.log(`You chose ${user_choice} and computer chose ${computer_choice}`);
   }
   if (user_choice === "scissors"){
      if(computer_choice === "scissors"){
         console.log("TIE");
      }else if (computer_choice === "paper"){
         console.log("YOU WIN");
      }else{
         console.log("COMPUTER_WINS")
      }
      console.log(`You chose ${user_choice} and computer chose ${computer_choice}`);
   }
}



let user_choice;
let rock_btn = document.querySelector("#rock").addEventListener("click", () =>{
   game_logic("rock", getComputerChoice());
});
let paper_btn = document.querySelector("#paper");
let scissors_btn = document.querySelector("#scissors")











































