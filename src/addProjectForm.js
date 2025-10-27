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
    userTokenCurrently.setCurrentToken(sessionStorage.getItem('csrfToken'));
    sessionStorage.setItem('Date of last Token', Date.now());
  } else {
    sessionStorage.setItem('csrfToken', generateCSRFToken());
    userTokenCurrently.setCurrentToken(sessionStorage.getItem('csrfToken'));
  }
  // sessionStorage.setItem('csrfToken', 32); // Failed token check
  console.table(sessionStorage);
  console.log(userTokenCurrently.getTokenComparison());
});

let projectInput = {
  title: '',
  desc: '',
  tTags: [],
  file: 'nothing',
};

// Sprint B2 Part 2:
// Sanitizing input of all fields in my add project form.
const titleInput = document.getElementById('projecttitle');
// Adding an event listener to put it into my projectInput object for the user.
titleInput.addEventListener('input', () => {
  projectInput.value = sanitize(titleInput.value);
  console.log('Title Input', 'SANITIZED');
  projectInput.title = titleInput.value;
});

const description = document.getElementById('message');
// Adding an event listener to put it into my projectInput object for the user.
description.addEventListener('input', () => {
  projectInput.desc = sanitize(description.value);
  console.log('Description', 'SANITIZED');
  projectInput.desc = description.value;
});

// Lets get all of my technlogy tags.
let technlogyTags = document.querySelectorAll('.technologyTag');
// For each button...
technlogyTags.forEach((btn) => {
  // Sprint B1: Adding a try catch here to log the errors thrown if an error were to occur.
  try {
    // Add an event listener.
    btn.addEventListener('click', (e) => {
      // Prevent it from submitting the form.
      e.preventDefault();
      // Put the button in a variable so I can access the style property.
      const editThisButn = document.getElementById(btn.id);
      // Set it to a green value if in their technology tags and chosen.
      // Otherwise if not in their technlogy tags go back to white.
      if (editThisButn.style.backgroundColor === 'green') {
        editThisButn.style.backgroundColor = 'white';

        try {
          // Ok user wants to remove it... Go through every tag in the technlogy tags and match it to the tag they want to remove.
          projectInput.tTags.forEach((tag) => {
            if (tag === `${editThisButn.id}`) {
              // Found the index of the tag to remove.
              let removeHere = projectInput.tTags.indexOf(tag);

              // Now splice it at the index, the one meaning just remove the one here... 2 and it will remove the next to it and so on.
              projectInput.tTags.splice(removeHere, 1);
            }
          });
        } catch {
          // Spring B1: Catching an error if an error happens after trying to remove a tag.
          throw new Error(
            'An error occured trying to remove desired tag. It was likely removed prematurely. Or failed to be added into the array initially.'
          );
        }
      } else {
        try {
          // Ok user wants to add it let them know by styling it green and pushing it to the technlogy tags.
          editThisButn.style.backgroundColor = 'green';
          projectInput.tTags.push(`${editThisButn.id}`);
        } catch {
          // Sprint B1: Throwing an error if the push to technlogyTags array fails.
          throw new Error(
            'Failed to push tag to project input. Likely failed to initialize the technlogy tag property.'
          );
        }
      }
    });
  } catch (e) {
    console.log(
      `Error happened trying to add event listeners to the technlogy tags: ${e.message}`
    );
  }
});

const imageInput = document.getElementById('imageFile');
// Adding an event listener to to check if the user put a valid image file.
imageInput.addEventListener('input', () => {
  checkFileInput(imageInput.value);
});

function checkFileInput(input) {
  try {
    // We check if the file submitted by the user is a PNG or JPG. Which are image file extensions.
    if (input.includes('JPG') || input.includes('PNG')) {
      projectInput.file = input;
      return true;
    } else {
      // Let the user know the file is not valid.
      window.alert('Warning: This is not a valid image file.');
      return false;
    }
  } catch {
    console.log('An error happened trying to check file input.');
  }
}

const submitButon = document.getElementById('submit-buttonPA');
submitButon.addEventListener('click', (e) => {
  try {
    // Prevent my form from submitting before checking inputs.
    e.preventDefault();

    // Sprint B2 Part 2:
    // Sanitizing input as well in the submission so that it cannot simply be retyped in.
    if (!checkFileInput(imageInput.value)) {
      // Ok stop this function something didnt pass...
      return;
    }
    // Check if the user put in a technlogy tag...
    if (projectInput.tTags <= 0) {
      window.alert('Please choose one or more technlogy tag(s).');

      // Ok stop this function something didnt pass...
      return;
    }
    // Check if the user put in a description.
    if (projectInput.desc.length <= 0) {
      window.alert('Please put in a description.');

      // Ok stop this function something didnt pass...
      return;
    } else {
      projectInput.desc = sanitize(projectInput.desc);
      // console.log('sanitized project input desc', projectInput.desc);
    }
    // Check if the user put in a title.
    if (projectInput.title.length <= 0) {
      window.alert('Please put in a valid title.');

      // Ok stop this function something didnt pass...
      return;
    } else {
      projectInput.title = sanitize(projectInput.title);
      // console.log('sanitized title', projectInput.title);
    }

    // Ok it passed everything lets submit this form.
    const form = document.getElementById('projectForm');
    console.log(
      tokenCoolDownCheck(sessionStorage.getItem('Date of last Token'))[0]
    );
    // Sprint B2:
    // Generating a token when user submits
    // As well as checking for a user cool down of five minutes
    if (!tokenCoolDownCheck(sessionStorage.getItem('Date of last Token'))[0]) {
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
  } catch (e) {
    console.log(`Error happened trying to submit form: ${e.message}`);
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
