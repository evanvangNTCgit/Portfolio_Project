const funFactURL = 'https://uselessfacts.jsph.pl/random.json'
const funFactH2 = document.getElementById('funFactIndex');

fetch(funFactURL)
    .then((response) => response.json())
    .then((response) => funFactH2.textContent = response.text)
    ;