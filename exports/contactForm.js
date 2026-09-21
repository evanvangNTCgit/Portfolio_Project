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
document.addEventListener('DOMContentLoaded', () => {
  // Okay get the current token if there is one or generate it on page load.
  if (sessionStorage.getItem('csrfToken') !== null) {
    userTokenCurrently.setCurrentToken(
      generateCSRFToken()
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
if (submitBtn && emailBox && phoneNumberBox && nameBox && messageBox) {
  submitBtn.addEventListener('click', (event) => {
    try {
      let isValid = true;

      event.preventDefault();

      if (!validateEmail(emailBox.value)) {
        isValid = false;
        document.getElementById('badEmailMess')?.classList.remove('hiddenP');
      } else {
        document.getElementById('badEmailMess')?.classList.add('hiddenP');
        emailBox.value = sanitize(emailBox.value);
      }

      if (!validatePhoneNumber(phoneNumberBox.value)) {
        isValid = false;
        document.getElementById('badPhoneMess')?.classList.remove('hiddenP');
      } else {
        document.getElementById('badPhoneMess')?.classList.add('hiddenP');
        phoneNumberBox.value = sanitize(phoneNumberBox.value);
      }

      if (!validateName(nameBox.value)) {
        isValid = false;
        document.getElementById('badNameMess')?.classList.remove('hiddenP');
      } else {
        document.getElementById('badNameMess')?.classList.add('hiddenP');
        nameBox.value = sanitize(nameBox.value);
      }

      if (messageBox.value) {
        messageBox.value = sanitize(messageBox.value);
      }

      const form = document.getElementById('contactForm');
      if (!form) {
        throw new Error('Could not find the form element for submission');
      }

      const token = generateCSRFToken();
      sessionStorage.setItem('csrfToken', token);
      userTokenCurrently.setCurrentToken(sessionStorage.getItem('csrfToken'));
      sessionStorage.setItem('Date of last Token', Date.now());

      if (
        sessionStorage.getItem('csrfToken') ===
          userTokenCurrently.getTokenComparison() &&
        isValid
      ) {
        // form.submit();

        fetch("/contact", {
          method: "POST",
          body: JSON.stringify({
            name: nameBox.value,
            email: emailBox.value,
            phone: phoneNumberBox.value,
            message: messageBox.value,
          })
        })

      } else if (
        !sessionStorage.getItem('csrfToken') ===
          userTokenCurrently.getTokenComparison()
      ) {
        window.alert('LOG BACK ON TO YOUR ACCOUNT.');
      }
    } catch (e) {
      console.log(`Error happend trying to submit form: ${e.message}`);
    }
  });
}

