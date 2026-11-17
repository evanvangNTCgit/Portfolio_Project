import { randomWord } from "../../../exports/getRandomWordleWord.js";

// Keep track of row user is currently on.
let row = 0;

// Keep track of curent column user is on.
let column = 0;

// Keep track of chars currently typed in by user
let charsTyped = [];

// Get a random word for the user.
let usersWord;

// Making an alphabet set of characters
const alphabetSet = new Set();
for (let i = 0; i < 26; i++) {
  alphabetSet.add((i + 10).toString(36));
}

document.addEventListener("DOMContentLoaded", async () => {
  // Get a word for the user.
  randomWord().then((word) => {
    usersWord = word;
    console.log(usersWord);
  })
});

document.addEventListener("keydown", (event) => {
  if (event.repeat) return;

  const key = event.key.toLowerCase();

  if (key === "backspace") {
    removeCharFromRow(column, row);
    console.log(column);
  } else if (key === "enter") {
    guessRow();
  } else {
    addCharToRow(key, column, row);
    console.log(column);
  }
});

const addCharToRow = (character) => {
  if (!alphabetSet.has(character) || charsTyped.length >= 5) return;

  charsTyped.push(character);

  const rowUserOn = document.querySelector(`#row${row}`);
  const columnUserOn = rowUserOn.children[column];

  columnUserOn.textContent = character.toUpperCase();

  if (column < 4) {
    column++;
  }
};

const removeCharFromRow = () => {
  const rowUserOn = document.querySelector(`#row${row}`);
  const columnUserOn = rowUserOn.children[column];

  columnUserOn.textContent = "";

  charsTyped.pop();
  if (column <= 0 || charsTyped.length === 0) return;
  column--;
};

const guessRow = () => {  
  if(charsTyped.length < 5){
    // Make an animation here.
    return;
  }

  // Get the word user is guessing.
  const word = charsTyped.join('');

  if(word !== usersWord){
    window.alert(`Not correct! Your word was ${usersWord}`);
  }
  else {
    window.alert(`Correct! Your word was ${usersWord}`);
  }
};
