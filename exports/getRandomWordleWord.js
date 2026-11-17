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

  return words[randomInt]
};
