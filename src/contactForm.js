// This is a function for validating phone numbers.
function validatePhoneNumber(input) {
  // Regular expression used to make sure user put in a valid phone number.
  /* 
    A Regular Expression is a sequence of characters that forms a search pattern.
    RegExp are be used for:

    Text searching
    Text replacing
    Text validation
  */
  const phoneRegex = /^(\+\d{1,2}\s?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/gm;

  return phoneRegex.test(input);
}

function validateEmail(input) {
  // This is a pattern I check the email through to see if it is valid.
  const emailregEx =
    /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/;

  return emailregEx.test(input);
}

// Checking if the name passes my name regular expression.
function validateName(input) {
  const nameregEx = /^[a-z ,.'-]+$/i;

  return nameregEx.test(input);
}

window.onload = () => {
  // Filler
};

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
    }
    else{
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
    if(messageBox.value){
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
    if (!sessionStorage.getItem('Date of last Token')) {
      // The user does not have a token made yet from form submission.
      // Just keep going.
    } else if (!tokenCoolDownCheck(sessionStorage.getItem('Date of last Token'))[0]) {
      // Okay so it have been less than five minutes do not turn in form and notify user.
      const submitBtn = document.getElementById('submit-button');

      submitBtn.textContent = `Please wait ${
        tokenCoolDownCheck(sessionStorage.getItem('Date of last Token'))[1]
      } minutes`;

      console.log('Please wait five minutes');
      return;
    }

    const token = generateCSRFToken();
    sessionStorage.setItem('csrfToken', token);
    sessionStorage.setItem('Date of last Token', Date.now());


      form.submit();
    }
  } catch (e) {
    console.log(`Error happend trying to submit form: ${e.message}`);
  }
});

// Sprint B2: Portfolio Project Part 2:
// Protection from XSS and input sanitizaton
function sanitize(string) {
  try {
    // Check if a string is passed in...
    let isItAString = typeof string;
    if (isItAString !== 'string') {
      // Okay its not throw an error.
      throw new Error(
        'Parameter passed into sanitize method was not a string.'
      );
    }

    let sqlKeyWords = ['1=1', '1 = 1', 'SELECT', 'FROM', 'WHERE'];
    sqlKeyWords.forEach((i) => {
      if (string.includes(i)) {
        string = string.replace(i, 'BLANK');
        console.log('SUSPICIOUS ACTIVITY USER TRIED TO ACCESS SQL DATABASE', i);
      }
    });

    // Here are the special characters of such we want to change.
    const map = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#x27;',
      '/': '&#x2F;',
    };

    // If a string contains any of them replace it with what we put in the map.
    // If it sees a < and > replace them with &lt, & gt.
    const reg = /[&<>"'/]/gi;
    return string.replace(reg, (match) => map[match]);
  } catch (e) {
    console.log(e);
  }
}

// Sprint B2: Portfolio Project Part 2:
// CSRF token generator
function generateCSRFToken() {
  try {
    // Create an array to hold 32 random bytes
    // 1 byte = 8 bits
    // 8 times 32 = 256 bits
    const array = new Uint8Array(32);
    // Fill the array with cryptographically secure random values
    window.crypto.getRandomValues(array);
    // Convert the array to a hexadecimal string

    let tokenValue = Array.from(array, (b) =>
      b.toString(16).padStart(2, '0')
    ).join('');
    // Validating for if any tokens are duplicated
    for (let i = 0; i < sessionStorage.length; i++) {
      if (sessionStorage[i] === tokenValue) {
        // Lets try again to generate a different token.
        generateCSRFToken();
      }
    }

    return tokenValue;
  } catch (e) {
    console.log(
      `An error happened trying to generate a CSRF token method likely may not be supported in browser ${e.message}`
    );
  }
}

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