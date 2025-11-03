// This is a function for validating phone numbers.
export const validatePhoneNumber = function (input) {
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

export const validateEmail = function (input) {
  // This is a pattern I check the email through to see if it is valid.
  const emailregEx =
    /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/;

  return emailregEx.test(input);
}

// Checking if the name passes my name regular expression.
export const validateName = function(input) {
  const nameregEx = /^[a-z ,.'-]+$/i;

  return nameregEx.test(input);
}