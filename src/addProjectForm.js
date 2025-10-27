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

    // Check if the file is valid...
    if (!checkFileInput(imageInput.value)) {
      // Ok stop this function something didnt pass...
      return;
    }
    // Check if the user put in a technlogy tag...
    else if (projectInput.tTags <= 0) {
      window.alert('Please choose one or more technlogy tag(s).');

      // Ok stop this function something didnt pass...
      return;
    }
    // Check if the user put in a description.
    else if (projectInput.desc.length <= 0) {
      window.alert('Please put in a description.');

      // Ok stop this function something didnt pass...
      return;
    }
    // Check if the user put in a title.
    else if (projectInput.title.length <= 0) {
      window.alert('Please put in a valid title.');

      // Ok stop this function something didnt pass...
      return;
    }

    // Ok it passed everything lets submit this form.
    const form = document.getElementById('projectForm');

    // Sprint B2:
    // Generating a token when user submits
    // As well as checking for a user cool down of five minutes
    if (!sessionStorage.getItem('Date of last Token')) {
      // The user does not have a token made yet from form submission.
      // Just keep going.
    } else if (!tokenCoolDownCheck(sessionStorage.getItem('Date of last Token'))[0]) {
      // Okay so it have been less than five minutes do not turn in form and notify user.
      submitButon.textContent = `Please wait ${
        tokenCoolDownCheck(sessionStorage.getItem('Date of last Token'))[1]
      } minutes`;

      console.log('Please wait five minutes');
      return;
    }

    const token = generateCSRFToken();
    sessionStorage.setItem('csrfToken', token);
    sessionStorage.setItem('Date of last Token', Date.now());


    if (!form) {
      // Okay lets just reload it if the form could not be found.
      location.reload();
    } else {
      form.submit();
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
