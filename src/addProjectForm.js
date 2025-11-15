import { sanitize } from './sanitize.js';
import { generateCSRFToken } from './generateCSRFToken.js';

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
    sessionStorage.setItem(
      'csrfToken',
      generateCSRFToken(sessionStorage.getItem('Date of last Token'))
    );
    userTokenCurrently.setCurrentToken(sessionStorage.getItem('csrfToken'));
  }
  // sessionStorage.setItem('csrfToken', 32); // Failed token check
  console.table(sessionStorage);
});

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

// TODO
/**
 * Part 3 also improbing my error messaging here
 * now whenever a new project is submitted lets add it to the local storage in JSON.stringify format.
 */
let projectInput = {
  title: '',
  desc: '',
  tTags: [],
};

const submitButon = document.getElementById('submit-buttonPA');
submitButon.addEventListener('click', (e) => {
  try {
    let validInput = true;

    /**
     * id
     * title
     * description
     * TTag
     */

    // Prevent my form from submitting before checking inputs.
    e.preventDefault();

    // Sanitizing input as well in the submission so that it cannot simply be retyped in.
    if (!checkFileInput(imageInput.value)) {
      document.getElementById('badImgMess').classList.remove('hiddenP');
      validInput = false;
    } else {
      document.getElementById('badImgMess').classList.add('hiddenP');
    }
    // Check if the user put in a technlogy tag...
    if (projectInput.tTags <= 0) {
      document.getElementById('badTTagMess').classList.remove('hiddenP');
      validInput = false;
    } else {
      document.getElementById('badTTagMess').classList.add('hiddenP');
    }
    // Check if the user put in a description.
    if (projectInput.desc.length <= 0) {
      document.getElementById('badDescMess').classList.remove('hiddenP');
      validInput = false;
    } else {
      document.getElementById('badDescMess').classList.add('hiddenP');
      projectInput.desc = sanitize(projectInput.desc);
    }
    // Check if the user put in a title.
    if (projectInput.title.length <= 0) {
      document.getElementById('badTitleMess').classList.remove('hiddenP');
      validInput = false;
    } else {
      document.getElementById('badTitleMess').classList.add('hiddenP');
      projectInput.title = sanitize(projectInput.title);
    }

    // Ok it passed everything lets submit this form.
    const form = document.getElementById('projectForm');
    console.log(
      tokenCoolDownCheck(sessionStorage.getItem('Date of last Token'))[0]
    );
    // Generating a token when user submits
    // As well as checking for a user cool down of five minutes
    if (!tokenCoolDownCheck(sessionStorage.getItem('Date of last Token'))[0]) {
      // Okay so it have been less than five minutes do not make a new token for the user.
      console.log('Please wait five minutes');
    } else {
      const token = generateCSRFToken(
        sessionStorage.getItem('Date of last Token')
      );
      sessionStorage.setItem('csrfToken', token);
      // Alright lets also set the closure to this token since current user got a new one as well.
      userTokenCurrently.setCurrentToken(sessionStorage.getItem('csrfToken'));
      sessionStorage.setItem('Date of last Token', Date.now());
    }

    // Here we check if my private field collected at user login is the same as the one currently on page.
    if (
      sessionStorage.getItem('csrfToken') ===
        userTokenCurrently.getTokenComparison() &&
      validInput
    ) {

      localStorage.setItem('userAddedProj', JSON.stringify(projectInput));
      console.table(localStorage);

      form.submit();
    } else if (
      !sessionStorage.getItem('csrfToken') ===
      userTokenCurrently.getTokenComparison()
    ) {
      window.alert('LOG BACK ON TO YOUR ACCOUNT.');
    }
  } catch (e) {
    console.log(`Error happened trying to submit form: ${e.message}`);
  }
});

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
