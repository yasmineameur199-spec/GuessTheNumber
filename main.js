import { askNumber } from "./askUser.js";
import { generateNum } from "./genereteNumber.js";

function game() {
  let numberToGuess = generateNum();
  let userGuess = askNumber();

  while (userGuess !== numberToGuess) {
    if (userGuess < numberToGuess) {
      console.log("Trop bas");
    } else if (userGuess > numberToGuess) {
      console.log("Trop haut");
    }
    userGuess = askNumber();
  }

  console.log("Bravo ! Tu as trouvé le nombre :", numberToGuess);
}

game();
