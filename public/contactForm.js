import { generateCSRFToken } from './generateCSRFToken.js';
import { sanitize } from './sanitize.js';
import {
  validatePhoneNumber,
  validateEmail,
  validateName,
} from './validationMethods.js';

function userTokenInput() {
  let currentToken;

  function setCurrentToken() {
    currentToken = sessionStorage.getItem('csrfToken');
  }

  function changeCurrentToken(value) {
    currentToken = value;
  }

  function getTokenComparison() {
    return currentToken;
  }

  return { setCurrentToken, changeCurrentToken, getTokenComparison };
}

const userTokenCurrently = userTokenInput();

document.addEventListener('DOMContentLoaded', () => {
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
    );
  }, () => {
    console.log('Failed to get client geoLocation');
  });
});

const phoneNumberBox = document.getElementById('phoneNumber');
if (phoneNumberBox) {
  phoneNumberBox.addEventListener('input', () => {
    if (!validatePhoneNumber(phoneNumberBox.value)) {
      phoneNumberBox.style.backgroundColor = 'red';
    } else {
      phoneNumberBox.style.backgroundColor = 'aquamarine';
    }
  });
}

const emailBox = document.getElementById('email');
if (emailBox) {
  emailBox.addEventListener('input', () => {
    if (!validateEmail(emailBox.value)) {
      emailBox.style.backgroundColor = 'red';
    } else {
      emailBox.style.backgroundColor = 'aquamarine';
    }
  });
}

const nameBox = document.getElementById('name');
const messageBox = document.getElementById('message');

if (nameBox) {
  nameBox.addEventListener('input', () => {
    if (!validateName(nameBox.value)) {
      nameBox.style.backgroundColor = 'red';
    } else {
      nameBox.style.backgroundColor = 'aquamarine';
    }
  });
}

const submitBtn = document.getElementById('submit-button');
if (submitBtn) {
  submitBtn.addEventListener('click', (event) => {
    try {
      let isValid = true;
      event.preventDefault();

      if (!validateEmail(emailBox.value)) {
        isValid = false;
        document.getElementById('badEmailMess').classList.remove('hiddenP');
      } else {
        document.getElementById('badEmailMess').classList.add('hiddenP');
        emailBox.value = sanitize(emailBox.value);
      }

      if (!validatePhoneNumber(phoneNumberBox.value)) {
        isValid = false;
        document.getElementById('badPhoneMess').classList.remove('hiddenP');
      } else {
        document.getElementById('badPhoneMess').classList.add('hiddenP');
        phoneNumberBox.value = sanitize(phoneNumberBox.value);
      }

      if (!validateName(nameBox.value)) {
        isValid = false;
        document.getElementById('badNameMess').classList.remove('hiddenP');
      } else {
        document.getElementById('badNameMess').classList.add('hiddenP');
        nameBox.value = sanitize(nameBox.value);
      }

      if (messageBox && messageBox.value) {
        messageBox.value = sanitize(messageBox.value);
      }

      const form = document.getElementById('contactForm');
      if (!form) {
        throw new Error('Could not find the form element for submission');
      }

      const token = generateCSRFToken(sessionStorage.getItem('Date of last Token'));
      sessionStorage.setItem('csrfToken', token);
      userTokenCurrently.setCurrentToken(sessionStorage.getItem('csrfToken'));
      sessionStorage.setItem('Date of last Token', Date.now());

      if (sessionStorage.getItem('csrfToken') === userTokenCurrently.getTokenComparison() && isValid) {
        form.submit();
      } else if (sessionStorage.getItem('csrfToken') !== userTokenCurrently.getTokenComparison()) {
        window.alert('LOG BACK ON TO YOUR ACCOUNT.');
      }
    } catch (e) {
      console.log(`Error happend trying to submit form: ${e.message}`);
    }
  });
}
