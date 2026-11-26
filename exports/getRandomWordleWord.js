/**
 * Gets a random 5 letter word from the 5wordVang.txt file.
 * @returns a random 5 character word.
 */
export const randomWord = async () => {
  // To read the .txt file in browser you run a fetch.
  const response = await fetch("/5WordsVang.txt");
  const stuff = await response.text();
  const words = stuff.split(/\r?\n/);

  const randomInt = Math.floor(Math.random() * 15921);

  return words[randomInt];
};

/**
 * Checks if a 5 letter word is in the 5WordVang.txt file.
 * @param {string} word to check if it exists in 5Word.txt
 * @returns {boolean} if in the .txt file.
 */
export const checkWord = async (word) => {
  // To read the .txt file in browser you run a fetch.
  const response = await fetch("/5WordsVang.txt");
  const stuff = await response.text();
  const words = stuff.split(/\r?\n/);

  for (let i = 0; i < words.length; i++) {
    if (words[i] === word) {
      return true;
    }
  }
  return false;
};

export const readWordFile = async () => {
  // Parse the provided .txt file of Wordle words.
  const response = await fetch("/5WordsVang.txt");
  const stuff = await response.text();
  const words = stuff.split(/\r?\n/);

  return words;
};
