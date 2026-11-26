
import { readWordFile } from "./getRandomWordleWord";

let instance;

export class WordleWords {
  #wordsList;
  id; // To show if its the same instance.

  constructor(wordsList) {
    this.#wordsList = wordsList;
    this.id = Math.random();

    console.log(`Returned ${this.id} wordle Object.`);
  }

  static async getInstance() {
    if (!instance) {
      const wordsList = await readWordFile();
      instance = new WordleWords(wordsList);
    }

    return instance;
  }

  get WordsList() {
    return this.#wordsList;
  }

  checkWord(word) {
    for (let i = 0; i < this.WordsList.length; i++) {
      if (this.WordsList[i] === word) {
        return true;
      }
    }

    return false;
  }

  randomWord() {
    const randomInt = Math.floor(Math.random() * this.#wordsList.length);

    return this.#wordsList[randomInt];
  }
}
