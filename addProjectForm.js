import { sanitize } from './sanitize.js';
import { generateCSRFToken } from './generateCSRFToken.js';
import { notify, defaultOptions } from './notify.js';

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

  if (storedToken && lastTokenDate) {
    // Token exists, set current token.
    userTokenCurrently.setCurrentToken(storedToken);
  } else {
    // No token yet, generate a new one and set timestamp.
    const newToken = generateCSRFToken(lastTokenDate || Date.now());
    sessionStorage.setItem('csrfToken', newToken);
    sessionStorage.setItem('Date of last Token', Date.now());
    userTokenCurrently.setCurrentToken(newToken);
  }

  console.table(sessionStorage);
});

// Data model for project input
let projectInput = {
  title: '',
  desc: '',
  tTags: [],
};

// Elements
const titleInput = document.getElementById('projecttitle');
const descriptionInput = document.getElementById('message');
const technologyTags = document.querySelectorAll('.technologyTag');
const imageInput = document.getElementById('imageFile');
const submitButton = document.getElementById('submit-buttonPA');
const form = document.getElementById('projectForm');

// Sanitize and update projectInput on title input
titleInput.addEventListener('input', () => {
  projectInput.title = sanitize(titleInput.value);
  console.log('Title Input sanitized');
});

// Sanitize and update projectInput on description input
descriptionInput.addEventListener('input', () => {
  projectInput.desc = sanitize(descriptionInput.value);
  console.log('Description sanitized');
});

// Toggle technology tags selection
technologyTags.forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();

    if (btn.style.backgroundColor === 'green') {
      btn.style.backgroundColor = 'white';
      const index = projectInput.tTags.indexOf(btn.id);
      if (index > -1) projectInput.tTags.splice(index, 1);
    } else {
      btn.style.backgroundColor = 'green';
      if (!projectInput.tTags.includes(btn.id)) {
        projectInput.tTags.push(btn.id);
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
  if (projectInput.tTags.length === 0) {
    document.getElementById('badTTagMess')?.classList.remove('hiddenP');
    validInput = false;
  } else {
    document.getElementById('badTTagMess')?.classList.add('hiddenP');
  }

  // Description validation
  if (projectInput.desc.length === 0) {
    document.getElementById('badDescMess')?.classList.remove('hiddenP');
    validInput = false;
  } else {
    document.getElementById('badDescMess')?.classList.add('hiddenP');
  }

  // Title validation
  if (projectInput.title.length === 0) {
    document.getElementById('badTitleMess')?.classList.remove('hiddenP');
    validInput = false;
  } else {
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
    let projetInputSet = JSON.stringify(projectInput);
    localStorage.setItem('userAddedProj', projetInputSet);
    fetch('/newProject', {
      method: 'POST',
      body: projetInputSet,
    });
    const submissionOptions = {
      icon: 'Check_icon.png',
      data: {
        timestamp: Date.now(),
      },
    };
    // Sprint C3 Notifying user when the project has been submitted.
    notify('Project has been submitted to Evan Vang!', submissionOptions);
    form.submit();
  } else if (
    sessionStorage.getItem('csrfToken') !==
    userTokenCurrently.getTokenComparison()
  ) {
    window.alert('LOG BACK ON TO YOUR ACCOUNT.');
  }
});
