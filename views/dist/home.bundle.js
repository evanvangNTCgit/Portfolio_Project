/******/ (() => { // webpackBootstrap
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";

// UNUSED EXPORTS: FunFactComponent

;// ./exports/FunFactFetch.js
// https://publicapi.dev/random-useless-facts-api
const funFactURL = "https://uselessfacts.jsph.pl/random.json";

/**
 * Fetches from the uselessfacts API and returns a fun fact.
 * @returns A fun fact string example: "More bullets were fired in `Starship Troopers` than any other movie ever made."
 */
const getAFunFact = async () => {
  if (navigator.onLine) {
    const reponse = await fetch(funFactURL);

    if (reponse.status === 500) {
      // Fun fact is down provide a hard coded fact.
      return "Evan is a fan of the Milwaukee Bucks!";
    }

    const parsed = await reponse.json();
    return parsed.text;
  } else {
    console.warn("User is offline, cannot fetch a fun fact.");

    return "Evan is a fan of the GreenBay Packers";
  }
};

;// ./components/FunFact/Fun-Fact-Component.js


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

const FunFactComponent = class extends HTMLElement {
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
})();

// After the browser determines app is installable...
// A before install prompt is fired.
let installPrompt = null;
const installButton = document.getElementById('installBanner');
const closeButton = document.getElementById('closeButton');

window.addEventListener("beforeinstallprompt", (event) => {
  console.log('Application supports installation!');

  // Prevents browser from displaying its own UI.
  event.preventDefault();

  // Passing in the event allows us to prompt the user to install the application.
  installPrompt = event;
  installButton.removeAttribute('hidden');
});

// Disable the install banner if user does not wish to download app.
closeButton.addEventListener('click', () => {
  console.log('Close button clicked, hiding banner');
  installButton.classList.add('hidden');
});

const disableInAppInstallPrompt = () => {
  installPrompt = null;
  installButton.setAttribute("hidden", "");
}

// Make this installable.
installButton.addEventListener('click', async () => {
  // Okay it was not installable or user did not get a prompt yet... Just return here;
  if (!installPrompt) {
    console.log('No install prompt available');
    return;
  }

  // Prompt the user for if they want an installation...
  const result = await installPrompt.prompt();
  console.log(`Install prompt was: ${result.outcome}`);
  disableInAppInstallPrompt();
});
// This entry needs to be wrapped in an IIFE because it needs to be in strict mode.
(() => {
"use strict";
// extracted by mini-css-extract-plugin

})();

/******/ })()
;