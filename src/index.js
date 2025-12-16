"use strict";
/**  JS Doc
 *
 * @param {number} player1
 * @param {number} player2
 * @returns number your new rating
 */
function Rating(player1, player2) {
  if (
    typeof player1 !== "number" ||
    typeof player2 !== "number" ||
    player1 < 0 ||
    player2 < 0
  ) {
    return NaN;
  }

  const difRating = player1 - player2;
  let result;

  if (difRating >= 0 && difRating <= 2) {
    result = player1 + 2;
  } else if (difRating > 2 && difRating < 20) {
    result = player1 + 1;
  } else if (difRating >= 20) {
    result = player1;
  } else if (player1 < player2) {
    result = (player2 - player1 + 5) / 3; //dont anderstand this formula
  } else if (player1 === 0) {
    result = player2;
  } else if (player2 === 0) {
    result = player1;
  } else {
    return NaN;
  }
  return Math.round(result * 10) / 10;
}
console.log("your new rating: " + Rating(9, 10));
