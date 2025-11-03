// Sprint B3 Part Part 3
// Here I use an API to get a fun fact. 

// https://publicapi.dev/random-useless-facts-api
const funFactURL = 'https://uselessfacts.jsph.pl/random.json';
const funFactH2 = document.getElementById('funFactIndex');

// This function will set my H2 that will display the func fact to the page.
const setFunFactText = function (fact){
    try {
    funFactH2.textContent = fact;
    }
    catch (e) {
        console.log('Error occured trying to set fun fact.' + e)
    }
}

fetch(funFactURL)
    .then((response) => response.json())
    .then((response) => setFunFactText(response.text))
    .catch(() => funFactH2.textContent = 'Evan is a fan of the GreenBay Packers');
    // If an error occurs just do my own hard coded fun fact. 
