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

    // Let user know if email is not valid.
    if (!validateEmail(emailBox.value)) {
      window.alert('Email is not valid!');
      return;
    }
    // Let user know if phonenumber is not valid.
    if (!validatePhoneNumber(phoneNumberBox.value)) {
      window.alert('Phone number is not valid!');
      return;
    }
    // Let user know name is not valid.
    if (!validateName(nameBox.value)) {
      window.alert('Name is not valid!');
      return;
    }

    // Sprint B1: Leaving an error message if form could not be found.
    const form = document.getElementById('contactForm');
    if (!form) {
      throw new Error('Could not find the form element for submission');
    } else {
      form.submit();
    }
  } catch (e) {
    console.log(`Error happend trying to submit form: ${e.message}`);
  }
});
