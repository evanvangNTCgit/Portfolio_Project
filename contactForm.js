// This is a function for validating phone numbers.
function validatePhoneNumber() {
  const userPhoneInput = document.querySelector('#phoneNumber');
  // This converts it to a string for my regularexpression comparison.
  const userPhoneComparison = userPhoneInput.value;

  // Regular expression used to make sure user put in a valid phone number.
  /* 
    A Regular Expression is a sequence of characters that forms a search pattern.
    RegExp are be used for:

    Text searching
    Text replacing
    Text validation
  */
  const phoneRegex = /^(\+\d{1,2}\s?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}$/gm;

  // If it is not alert the user that it is not a valid phone number.
  if (!phoneRegex.test(userPhoneComparison)) {
    // Just incase the user put in a invalid number after having it valid make it hidden.
    document.getElementById('submit-button').style.visibility = 'hidden';

    // Alerting the user of an invalid number.
    window.alert(
      'PHONE NUMBER DOES NOT WORK. Please put in a different phone number.'
    );
  } else {
    document.getElementById('submit-button').style.visibility = 'visible';
  }
}

window.onload = () => {
  document.getElementById('submit-button').style.visibility = 'hidden';
};

const phoneNumberBox = document.getElementById('phoneNumber');
phoneNumberBox.addEventListener('blur', validatePhoneNumber);
