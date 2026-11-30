import { WordleWords } from "../../../exports/wordleWordsSingleton.js";

// Singleton WordleWords object.
let WordleObj;

// Keep track of row user is currently on.
let row = 0;

// Keep track of curent column user is on.
let column = 0;

// Keep track of chars currently typed in by user
let charsTyped = [];

// Get a random word for the user.
let usersWord;

let userWon = false;
let userLost = false;

// Making an alphabet set of characters
const alphabetSet = new Set();
for (let i = 0; i < 26; i++) {
  alphabetSet.add((i + 10).toString(36));
}

document.addEventListener("DOMContentLoaded", async () => {
  /// Get a word for the user.
  WordleObj = await WordleWords.getInstance();
  usersWord = WordleObj.randomWord();
  console.log("Your word is: ", usersWord);
});

document.addEventListener("keydown", (event) => {
  if (event.repeat || userWon || userLost) return;

  const key = event.key.toLowerCase();

  if (key === "backspace") {
    removeCharFromRow(column, row);
  } else if (key === "enter") {
    guessRow();
  } else {
    addCharToRow(key, column, row);
  }
  // A wait after each function.
  // To reduce columns being out of count.
  const wait = Math.floor(Math.random() * 1000) + 500;
  setTimeout(() => {}, wait);
});

const addCharToRow = (character) => {
  if (!alphabetSet.has(character) || charsTyped.length >= 5) return;

  charsTyped.push(character);

  const rowUserOn = document.querySelector(`#row${row}`);
  const columnUserOn = rowUserOn.children[column];

  columnUserOn.textContent = character.toUpperCase();

  if (column < 5) {
    column++;
  }
};

const removeCharFromRow = () => {
  if (column <= 0) return;

  const rowUserOn = document.querySelector(`#row${row}`);
  const columnUserOn = rowUserOn.children[column - 1];
  columnUserOn.textContent = "?";

  charsTyped.pop();
  column--;
};

const guessRow = async () => {
  const rowUserOn = document.querySelector(`#row${row}`);
  const cols = rowUserOn.children;

  usersWord = usersWord.toLowerCase();
  let userGuess = charsTyped.join("");

  // Check if users word exists...
  let wordExists = await WordleObj.checkWord(userGuess);
  if (!wordExists) {
    window.alert(`${userGuess} is not a valid word.`);
    return;
  }

  if (charsTyped.length < 5) {
    return;
  }

  // Keep track of characters matching.
  const matchedChars = [false, false, false, false, false];

  // Find characters in the correct position.
  for (let i = 0; i < cols.length; i++) {
    const char = cols[i].textContent.toLowerCase();

    if (char === usersWord[i]) {
      cols[i].style.background = "green";
      setKeyboardColor(char, "green");

      matchedChars[i] = true;
    }
  }

  // Find characters that could exist elsewhere in the word.
  for (let i = 0; i < cols.length; i++) {
    const char = cols[i].textContent.toLowerCase();
    /**
     * Get the character count
     * If its more than one, must determine whether to set keyboard color to partially green:
     * Character should go blue if the word contains more than one of this character,
     * And its current position is not in the right spot.
     */
    if (usersWord.CountChar(char) > 1) {
      const charsNotInPosition = properCharPositions(
        char,
        userGuess,
        usersWord,
      );
      // Char is in the proper place but others are not.
      if (charInProperSpot(i, userGuess, usersWord) && charsNotInPosition > 0) {
        // Add one because if only one out of place you get 1/1 = 1
        const percentageShade = (1 / (charsNotInPosition + 1)) * 100;
        cols[i].style.background =
          `linear-gradient(to right, green ${percentageShade}%, #818384 ${percentageShade}%)`;
        setKeyboardColor(
          char,
          `linear-gradient(to right, green ${percentageShade}%, #818384 ${percentageShade}%)`,
        );
      }
      // Char not in proper spot
      if (!charInProperSpot(i, userGuess, usersWord)) {
        // Just set to yellow.
        cols[i].style.background = "yellow";
        setKeyboardColor(char, `yellow`);
      }
      continue;
    }

    // Already correctly positioned.
    if (matchedChars[i]) {
      continue;
    }

    // See if character is simply out of place...
    let charOutOfPlace = usersWord.includes(char);
    if (charOutOfPlace) {
      cols[i].style.background = "yellow";
      setKeyboardColor(char, "yellow");
    } else {
      cols[i].style.background = "red";
      setKeyboardColor(char, "red");
    }
  }

  if (userGuess === usersWord) {
    userWon = true;
    const plyAgainBtn = document.querySelector("#wordlePlayAgain");
    plyAgainBtn.classList.remove("hidden");
  }

  row++;
  column = 0;
  charsTyped = [];

  if (row > 4) {
    userLost = true;
    const plyAgainBtn = document.querySelector("#wordlePlayAgain");
    plyAgainBtn.classList.remove("hidden");
  }
};

const keyboardCharacters = document.getElementsByClassName("keyboardChar");
// Function to help set color of character on keyboard.
const setKeyboardColor = (char, color) => {
  // Get the keyboard character and set the color.
  for (let i = 0; i < keyboardCharacters.length; i++) {
    if (keyboardCharacters[i].textContent.toLowerCase() === char) {
      keyboardCharacters[i].style.background = `${color}`;
    }
  }
};

// Play again button setup.
const playAgainBtn = document.getElementById("wordlePlayAgain");
playAgainBtn.addEventListener("click", () => {
  // Reset row and column counters.
  row = 0;
  column = 0;

  // Get all guesschars.
  const guesschars = document.querySelectorAll(".WordleGuessChar");

  // Reset each char.
  guesschars.forEach((elem) => {
    elem.textContent = "?";
    elem.style.background = "white";
  });

  // Reset chars typed.
  charsTyped = [];

  /// Get a word for the user.
  usersWord = WordleObj.randomWord();
  console.log("Your word is: ", usersWord);

  // Reset user's win/loss status.
  userWon = false;
  userLost = false;

  const keyboardKeys = document.querySelectorAll(".keyboardChar");
  for (let i = 0; i < keyboardKeys.length; i++) {
    keyboardKeys[i].style.background = "#818384";
  }

  // Reset play again button.
  const playAgainBtn = document.querySelector("#wordlePlayAgain");
  playAgainBtn.classList.add("hidden");
});

// Functions to make on screen keyboard playable.
const keyboardKeys = document.querySelectorAll(".keyboardChar");
for (let i = 0; i < keyboardKeys.length; i++) {
  const keyChar = keyboardKeys[i];
  if (alphabetSet.has(keyChar.textContent.toLowerCase())) {
    keyChar.addEventListener("click", () => {
      addCharToRow(keyChar.textContent.toLowerCase());
    });
  } else if (keyChar.textContent.toLowerCase() === "enter") {
    keyChar.addEventListener("click", () => {
      guessRow();
    });
  } else if (keyChar.textContent === "<==") {
    keyChar.addEventListener("click", () => {
      removeCharFromRow();
    });
  }
}

/**
 * Function to check if users guess based on provided char
 * Is all in the correct positions.
 * @param {char} char
 * @param {Array of char OR string} array
 * @param {string} word
 * @returns number of char not in correct position.
 */
const properCharPositions = (char, array, word) => {
  if (array.length !== word.length)
    throw new Error("Improper user guess and/or user word length(s)");

  let count = word.CountChar(char);

  for (let i = 0; i < array.length; i++) {
    if (array[i] === char && word[i] === char) {
      count--;
    }
  }
  return count;
};

/**
 * Checks if word and array have the same character
 * @param {Number} index to check at
 * @param {Array or string} array to check
 * @param {string} word to compare to
 * @returns Boolean if the same char.
 */
const charInProperSpot = (index, array, word) => {
  return array[index] === word[index];
};

/**
 * Function to check if one char is in the proper spot.
 * @param {char} char
 * @param {Array of char OR string} array
 * @param {string} word
 * @returns boolean if char is in the correct position.
 */
const oneCharInProperPlace = (char, array, word) => {
  if (array.length !== word.length)
    throw new Error("Improper user guess and/or user word length(s)");

  for (let i = 0; i < array.length; i++) {
    if (array[i] === char && word[i] === char) {
      return true;
    }
  }

  return false;
};

// This is a string method extension that returns the count of a char in a string.
Object.defineProperties(String.prototype, {
  CountChar: {
    value: function CountChar(char) {
      if (typeof char !== "string") {
        return -1;
      }
      if (char.length !== 1) {
        throw new Error("Please type in a char for CharCount method.");
      }
      const thisAsString = String(this);
      let occurance = 0;
      // Loop through the string and count up the character count.
      for (let i = 0; i < thisAsString.length; i++) {
        if (thisAsString[i] === char) {
          occurance++;
        }
      }

      return occurance;
    },
    writable: true,
    configurable: true,
    enumerable: false,
  },
});
