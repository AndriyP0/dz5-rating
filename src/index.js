"use strict";
/**  JS Doc
 *
 * @param {number} player1
 * @param {number} player2
 * @returns {number} your new rating
 */
function getRating(player1, player2) {
  if (
    typeof player1 !== "number" ||
    typeof player2 !== "number" ||
    player1 < 0 ||
    player2 < 0
  ) {
    return NaN;
  }

  if (player1 === 0) return player2;
  if (player2 === 0) return player1;

  const difRating = player1 - player2;

  if (difRating >= 0 && difRating <= 2) {
    return player1 + 2;
  }
  if (difRating > 2 && difRating < 20) {
    return player1 + 1;
  }
  if (difRating >= 20) {
    return player1;
  }
  if (player1 < player2) {
    return Number(player1 + (player2 - player1 + 5) / 3).toFixed(1);
  }
}

let result = getRating(5, 10);

if (isNaN(result)) {
  console.log("Invalid input");
} else {
  console.log("New rating:", result);
}
