import { generateCSRFToken } from './generateCSRFToken.js';
import { sanitize } from './sanitize.js';
import {
  validatePhoneNumber,
  validateEmail,
  validateName,
} from './validationMethods.js';

function userTokenInput() {
  // This will store users current token..
  // When submitting it will be compared to the value stored here.
  // If it does not match the user is not the same user that started this form and is denied submission.
  let currentToken;

  // This will set the token currently on the page here.
  function setCurrentToken() {
    currentToken = sessionStorage.getItem('csrfToken');
  }

  // This will change the current token value.
  // I need this because when user submits they get a new token thus will not match with the one previously set on DomContentLoaded.
  function changeCurrentToken(value) {
    currentToken = value;
  }

  function getTokenComparison() {
    return currentToken;
  }

  return { setCurrentToken, changeCurrentToken, getTokenComparison };
}

// This is what will store users current token.
const userTokenCurrently = userTokenInput();
// TODO
/**
 * Part 3 Geolocation
 * Adding the geoLocation of client to session storage.
 * So that more data is collected from client.
 */
document.addEventListener('DOMContentLoaded', () => {
  // Okay get the current token if there is one or generate it on page load.
  if (sessionStorage.getItem('csrfToken') !== null) {
    userTokenCurrently.setCurrentToken(
      generateCSRFToken(sessionStorage.getItem('Date of last Token'))
    );
    sessionStorage.setItem('Date of last Token', Date.now());
  } else {
    userTokenCurrently.setCurrentToken(sessionStorage.getItem('csrfToken'));
    sessionStorage.setItem('Date of last Token', Date.now());
  }

  window.navigator.geolocation.getCurrentPosition((position) => {
    sessionStorage.setItem(
      'Position of client',
      `Lat: ${position.coords.latitude} Lon: ${position.coords.longitude}`
    ),
      null,
      () => {
        console.log('Failed to get client geoLocation');
      };
  });

  console.table(sessionStorage);
});

// Sprint B1: Logging to console if these elements cannot be found.
const phoneNumberBox = document.getElementById('phoneNumber');
if (!phoneNumberBox) {
  console.log('Could not find phone number input box');
}
// This is an event listener that will properly apply some styling to warn the user before submission when they input a value here
phoneNumberBox.addEventListener('input', () => {
  if (!validatePhoneNumber(phoneNumberBox.value)) {
    phoneNumberBox.style.backgroundColor = 'red';
  } else {
    phoneNumberBox.style.backgroundColor = 'aquamarine';
  }
});

const emailBox = document.getElementById('email');
if (!emailBox) {
  console.log('Could not find email input box');
}
// This is an event listener that will properly apply some styling to warn the user before submission when they input a value here
emailBox.addEventListener('input', () => {
  if (!validateEmail(emailBox.value)) {
    emailBox.style.backgroundColor = 'red';
  } else {
    emailBox.style.backgroundColor = 'aquamarine';
  }
});

const nameBox = document.getElementById('name');
if (!nameBox) {
  console.log('Could not find name input box');
}
const messageBox = document.getElementById('message');
// This is an event listener that will properly apply some styling to warn the user before submission when they input a value here
nameBox.addEventListener('input', () => {
  if (!validateName(nameBox.value)) {
    nameBox.style.backgroundColor = 'red';
  } else {
    nameBox.style.backgroundColor = 'aquamarine';
  }
});

const submitBtn = document.getElementById('submit-button');
submitBtn.addEventListener('click', (event) => {
  /**
   * Part 3 Using better error messages here in the user submission area
   * Instead of window alerting and automatically stopping submission at one fail
   * check multiple and let user know of all invalid input(s)
   */
  try {
    let isValid = true;

    event.preventDefault();
    // Sanitizing User input.
    // Let user know if email is not valid.
    if (!validateEmail(emailBox.value)) {
      isValid = false;
      document.getElementById('badEmailMess').classList.remove('hiddenP');
    } else {
      document.getElementById('badEmailMess').classList.add('hiddenP');
      emailBox.value = sanitize(emailBox.value);
    }
    // Let user know if phonenumber is not valid.
    if (!validatePhoneNumber(phoneNumberBox.value)) {
      isValid = false;
      document.getElementById('badPhoneMess').classList.remove('hiddenP');
    } else {
      document.getElementById('badPhoneMess').classList.add('hiddenP');
      phoneNumberBox.value = sanitize(phoneNumberBox.value);
    }
    // Let user know name is not valid.
    if (!validateName(nameBox.value)) {
      isValid = false;
      document.getElementById('badNameMess').classList.remove('hiddenP');
    } else {
      document.getElementById('badNameMess').classList.add('hiddenP');
      nameBox.value = sanitize(nameBox.value);
    }
    if (messageBox.value) {
      console.log('Sanitized messagebox');
      messageBox.value = sanitize(messageBox.value);
    }

    const form = document.getElementById('contactForm');
    if (!form) {
      throw new Error('Could not find the form element for submission');
    } else {
      // Now the generateCSRF Token method requires a date that will check if its been five minutes past.
      // Generating a token when user submits
      // As well as checking for a user cool down of five minutes
      const token = generateCSRFToken(
        sessionStorage.getItem('Date of last Token')
      );
      sessionStorage.setItem('csrfToken', token);
      // Alright lets also set the closure to this token since current user got a new one as well.
      userTokenCurrently.setCurrentToken(sessionStorage.getItem('csrfToken'));
      sessionStorage.setItem('Date of last Token', Date.now());

      if (
        sessionStorage.getItem('csrfToken') ===
          userTokenCurrently.getTokenComparison() &&
        isValid
      ) {
        form.submit();
        console.table(sessionStorage);
      } else if (!sessionStorage.getItem('csrfToken') ===
          userTokenCurrently.getTokenComparison()) {
        window.alert('LOG BACK ON TO YOUR ACCOUNT.');
      }
    }
  } catch (e) {
    console.log(`Error happend trying to submit form: ${e.message}`);
  }
});
