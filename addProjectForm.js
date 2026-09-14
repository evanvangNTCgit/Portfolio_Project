import { sanitize } from './sanitize.js';
import { generateCSRFToken } from './generateCSRFToken.js';
import { notify, defaultOptions } from './notify.js';
import { createProject } from './exports/projectFactory.js';

function userTokenInput() {
  // Store the current token value for comparison.
  let currentToken = null;

  // Set token explicitly (pass token as param).
  function setCurrentToken(token) {
    currentToken = token;
  }

  // Change token value directly.
  function changeCurrentToken(value) {
    currentToken = value;
  }

  // Get the stored token for comparison.
  function getTokenComparison() {
    return currentToken;
  }

  return { setCurrentToken, changeCurrentToken, getTokenComparison };
}

const userTokenCurrently = userTokenInput();

document.addEventListener('DOMContentLoaded', () => {
  let storedToken = sessionStorage.getItem('csrfToken');
  let lastTokenDate = sessionStorage.getItem('Date of last Token');
  if (storedToken && lastTokenDate && !(storedToken !== 'undefined') && !(lastTokenDate !== 'undefined')) {
    // Token exists, set current token.
    userTokenCurrently.setCurrentToken(storedToken);
  } else {
    // No token yet, generate a new one and set timestamp.
    const newToken = generateCSRFToken();
    sessionStorage.setItem('csrfToken', newToken);
    sessionStorage.setItem('Date of last Token', Date.now());
    userTokenCurrently.setCurrentToken(newToken);
  }

  console.table(sessionStorage);
});

// Elements
const titleInput = document.getElementById('projecttitle');
const descriptionInput = document.getElementById('message');
const technologyTags = document.querySelectorAll('.technologyTag');
const imageInput = document.getElementById('imageFile');
const submitButton = document.getElementById('submit-buttonPA');
const form = document.getElementById('projectForm');

// Users solected technology tags:
let selectedTags = [];

// Toggle technology tags selection
technologyTags.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();

    if (btn.style.backgroundColor === 'green') {
      btn.style.backgroundColor = 'white';
      const index = selectedTags.indexOf(btn.id);
      if (index > -1) selectedTags.splice(index, 1);
    } else {
      btn.style.backgroundColor = 'green';
      if (!selectedTags.includes(btn.id)) {
        selectedTags.push(btn.id);
      }
    }
  });
});

// Check if file is valid image type (case-insensitive)
function checkFileInput(input) {
  if (!input) return false;
  const fileName = input.toLowerCase();
  if (
    fileName.endsWith('.jpg') ||
    fileName.endsWith('.jpeg') ||
    fileName.endsWith('.png')
  ) {
    return true;
  } else {
    // Show inline warning instead of alert (you can adjust this)
    const badImgMsg = document.getElementById('badImgMess');
    if (badImgMsg) badImgMsg.classList.remove('hiddenP');
    return false;
  }
}

imageInput.addEventListener('input', () => {
  // Clear warning message on new input
  const badImgMsg = document.getElementById('badImgMess');
  if (badImgMsg) badImgMsg.classList.add('hiddenP');
  checkFileInput(imageInput.value);
});

// Utility: Check cooldown of 5 minutes for token regeneration
function tokenCoolDownCheck(date) {
  date = parseInt(date, 10);
  const fiveMinutes = 300000; // ms
  const currentDate = Date.now();

  const minutesToWait = ((date + fiveMinutes - currentDate) / 60000).toFixed(1);

  if (date + fiveMinutes < currentDate) {
    return [true, minutesToWait];
  }
  return [false, minutesToWait];
}

// Form submission handler
submitButton.addEventListener('click', (e) => {
  e.preventDefault();

  // Validate inputs and show/hide error messages
  let validInput = true;

  // Image validation
  if (!checkFileInput(imageInput.value)) {
    document.getElementById('badImgMess')?.classList.remove('hiddenP');
    validInput = false;
  } else {
    document.getElementById('badImgMess')?.classList.add('hiddenP');
  }

  // Technology tags validation
  if (selectedTags.length === 0) {
    document.getElementById('badTTagMess')?.classList.remove('hiddenP');
    validInput = false;
  } else {
    document.getElementById('badTTagMess')?.classList.add('hiddenP');
  }

  // Description validation
  if (descriptionInput.value === '') {
    document.getElementById('badDescMess')?.classList.remove('hiddenP');
    validInput = false;
  } else {
    descriptionInput.value = sanitize(descriptionInput.value);
    document.getElementById('badDescMess')?.classList.add('hiddenP');
  }

  // Title validation
  if (titleInput.value === '') {
    document.getElementById('badTitleMess')?.classList.remove('hiddenP');
    validInput = false;
  } else {
    titleInput.value = sanitize(titleInput.value);
    document.getElementById('badTitleMess')?.classList.add('hiddenP');
  }

  // Token cooldown check and possible regeneration
  const lastTokenDate = sessionStorage.getItem('Date of last Token');
  if (tokenCoolDownCheck(lastTokenDate)[0]) {
    const newToken = generateCSRFToken(lastTokenDate);
    sessionStorage.setItem('csrfToken', newToken);
    userTokenCurrently.setCurrentToken(newToken);
    sessionStorage.setItem('Date of last Token', Date.now());
  } else {
    // console.log('Please wait five minutes before submitting again.');
  }

  // Validate CSRF token and submit form if valid
  if (
    sessionStorage.getItem('csrfToken') ===
    userTokenCurrently.getTokenComparison() &&
    validInput
  ) {

    const userProject = JSON.stringify(
      createProject(titleInput.value, descriptionInput.value, selectedTags)
    );

    fetch('/api/newProject', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: userProject,
    })
      .then(async (response) => {
        if (!response.ok) {
          const errorText = await response.text();
          throw new Error(errorText || 'Failed to save project');
        }
        return response.json();
      })
      .then((savedProject) => {
        console.log('Project saved:', savedProject);
        const submissionOptions = {
          icon: 'Check_icon.png',
          data: {
            timestamp: Date.now(),
          },
        };
        return notify('Project has been submitted to Evan Vang!', submissionOptions);
      })
      .then(() => {
        form.submit();
      })
      .catch((error) => {
        console.error('Failed to submit project:', error);
        window.alert('Project could not be submitted. Please try again.');
      });
  } else if (
    sessionStorage.getItem('csrfToken') !==
    userTokenCurrently.getTokenComparison()
  ) {
    window.alert('LOG BACK ON TO YOUR ACCOUNT.');
  }
});