// https://publicapi.dev/random-useless-facts-api
const funFactURL = 'https://uselessfacts.jsph.pl/random.json';

/**
 * Fetches from the uselessfacts API and returns a fun fact.
 * @returns A fun fact string example: "More bullets were fired in `Starship Troopers` than any other movie ever made."
 */
export const getAFunFact = async () => {
    if (navigator.onLine) {
        const reponse = await fetch(funFactURL);
        const parsed = await reponse.json();
        return parsed.text;
    } else {
        console.warn('User is offline, cannot fetch a fun fact.');
        return 'Evan is a fan of the GreenBay Packers';
    }
}