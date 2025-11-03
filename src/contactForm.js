import { generateCSRFToken } from "./generateCSRFToken.js";
import { sanitize } from "./sanitize.js";
import { validatePhoneNumber, validateEmail, validateName } from "./validationMethods.js";

/**
 * Sprint B2 Part 2:
 * Okay I can use a closure to make sure that can store users current token in the session along with the input
 * I must protect this with the closure so that nothing else can tamper with users current token
 * And compare it with the session token
 */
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

// So right when the content is loaded get the current value (if there is one) of the user.
document.addEventListener('DOMContentLoaded', () => {
  // Okay get the current token if there is one or generate it on page load.
  if (sessionStorage.getItem('csrfToken') !== null) {
    userTokenCurrently.setCurrentToken(generateCSRFToken());
    sessionStorage.setItem('Date of last Token', Date.now());
  } else {
    userTokenCurrently.setCurrentToken(sessionStorage.getItem('csrfToken'));
  }
  // sessionStorage.setItem('csrfToken', 123); Failed token check
  console.table(sessionStorage);
});

// Sprint B1: Logging to console if these elements cannot be found.
const phoneNumberBox = document.getElementById('phoneNumber');
if (!phoneNumberBox) {
  console.log('Could not find phone number input box');
}
const emailBox = document.getElementById('email');
if (!emailBox) {
  console.log('Could not find email input box');
}
const nameBox = document.getElementById('name');
if (!nameBox) {
  console.log('Could not find name input box');
}
const messageBox = document.getElementById('message');

// This is an event listener that will properly apply some styling to warn the user before submission when they input a value here
phoneNumberBox.addEventListener('input', () => {
  if (!validatePhoneNumber(phoneNumberBox.value)) {
    phoneNumberBox.style.backgroundColor = 'red';
  } else {
    phoneNumberBox.style.backgroundColor = 'aquamarine';
  }
});

// This is an event listener that will properly apply some styling to warn the user before submission when they input a value here
emailBox.addEventListener('input', () => {
  if (!validateEmail(emailBox.value)) {
    emailBox.style.backgroundColor = 'red';
  } else {
    emailBox.style.backgroundColor = 'aquamarine';
  }
});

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
  try {
    event.preventDefault();

    // Sprint B2:
    // Sanitizing User input.
    // Let user know if email is not valid.
    if (!validateEmail(emailBox.value)) {
      window.alert('Email is not valid!');
      return;
    } else {
      // console.log('Sanitized email');
      emailBox.value = sanitize(emailBox.value);
    }
    // Let user know if phonenumber is not valid.
    if (!validatePhoneNumber(phoneNumberBox.value)) {
      window.alert('Phone number is not valid!');
      return;
    } else {
      // console.log('Sanitized phone number');
      phoneNumberBox.value = sanitize(phoneNumberBox.value);
    }
    // Let user know name is not valid.
    if (!validateName(nameBox.value)) {
      window.alert('Name is not valid!');
      return;
    } else {
      // console.log('Sanitized namebox');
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
      // Sprint B2:
      // Generating a token when user submits
      // As well as checking for a user cool down of five minutes
      if (
        !tokenCoolDownCheck(sessionStorage.getItem('Date of last Token'))[0]
      ) {
        // Okay so it have been less than five minutes do not make a new token for the user.
        console.log('Please wait five minutes');
      } else {
        const token = generateCSRFToken();
        sessionStorage.setItem('csrfToken', token);
        // Alright lets also set the closure to this token since current user got a new one as well.
        userTokenCurrently.setCurrentToken(sessionStorage.getItem('csrfToken'));
        sessionStorage.setItem('Date of last Token', Date.now());
      }

      // Sprint B2 Part 2:
      // Here we check if my private field collected at user login is the same as the one currently on page.
      if (
        sessionStorage.getItem('csrfToken') ===
        userTokenCurrently.getTokenComparison()
      ) {
        form.submit();
      } else {
        window.alert('LOG BACK ON TO YOUR ACCOUNT.');
      }
    }
  } catch (e) {
    console.log(`Error happend trying to submit form: ${e.message}`);
  }
});

// SPrint B2 Part 2:
// Adding rate limiting.
function tokenCoolDownCheck(date) {
  date = parseInt(date);
  let fiveMinutes = 300000; // In milliseconds
  let currentDate = Date.now();

  // Here we calculate the minutes user has to wait yet.
  let minutesToWait = (
    (date + fiveMinutes - currentDate) /
    (300000 / 5)
  ).toPrecision(1);

  if (date + fiveMinutes < currentDate) {
    return [true, minutesToWait];
  } else {
    return [false, minutesToWait];
  }
}
