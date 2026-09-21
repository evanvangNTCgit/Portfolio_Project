import { getAFunFact } from "../../exports/FunFactFetch.js";

/**
 * Displays a random fun fact
 * 
 * Receives: Nothing
 * 
 * Sends: Nothing
 * 
 * Template output:
 *  <section id="funFactSection">
      <h1>Refresh for a fun fact</h1>
      <h2 id="funFactIndex">Fun Fact:</h2>
    </section>
 */

export const FunFactComponent = class extends HTMLElement {
    constructor() {
        super();
        this.Render();
    }

    async Render() {
        try {
            const funFactSection = document.createElement('section');
            funFactSection.id = 'funFactSection';

            const h1Header = document.createElement('h1');
            h1Header.textContent = 'Refresh for a new fun fact!';

            // Fetch the fun fact.
            const funFact = await getAFunFact();
            const funFactIndex = document.createElement('h2');
            funFactIndex.textContent = funFact;

            const styling = document.createElement('style');
            styling.textContent = `
        #funFactSection {
  justify-self: center;
  margin: 30px;
}
        `

            funFactSection.append(h1Header);
            funFactSection.append(funFact);

            const shadowRoot = this.attachShadow({mode: 'open'});
            shadowRoot.append(funFactSection);
            shadowRoot.append(styling);
        }
        catch (err) {
            console.error('Error trying to render fun fact component: ', err);
        }
    }
}

customElements.define('fun-fact', FunFactComponent);