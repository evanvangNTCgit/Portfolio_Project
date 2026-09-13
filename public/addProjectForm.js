import { sanitize } from './sanitize.js';
import { generateCSRFToken } from './generateCSRFToken.js';
import { notify } from './notify.js';

function userTokenInput() {
  let currentToken = null;

  function setCurrentToken(token) {
    currentToken = token;
  }

  function changeCurrentToken(value) {
    currentToken = value;
  }

  function getTokenComparison() {
    return currentToken;
  }

  return { setCurrentToken, changeCurrentToken, getTokenComparison };
}

const userTokenCurrently = userTokenInput();

document.addEventListener('DOMContentLoaded', () => {
  const storedToken = sessionStorage.getItem('csrfToken');
  const lastTokenDate = sessionStorage.getItem('Date of last Token');

  if (storedToken && lastTokenDate) {
    userTokenCurrently.setCurrentToken(storedToken);
  } else {
    const newToken = generateCSRFToken(lastTokenDate || Date.now());
    sessionStorage.setItem('csrfToken', newToken);
    sessionStorage.setItem('Date of last Token', Date.now());
    userTokenCurrently.setCurrentToken(newToken);
  }
});

let projectInput = {
  title: '',
  desc: '',
  tTags: [],
};

const titleInput = document.getElementById('projecttitle');
const descriptionInput = document.getElementById('message');
const technologyTags = document.querySelectorAll('.technologyTag');
const imageInput = document.getElementById('imageFile');
const submitButton = document.getElementById('submit-buttonPA');
const form = document.getElementById('projectForm');

if (titleInput) {
  titleInput.addEventListener('input', () => {
    projectInput.title = sanitize(titleInput.value);
  });
}

if (descriptionInput) {
  descriptionInput.addEventListener('input', () => {
    projectInput.desc = sanitize(descriptionInput.value);
  });
}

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

function checkFileInput(input) {
  if (!input) return false;
  const fileName = input.toLowerCase();
  return fileName.endsWith('.jpg') || fileName.endsWith('.jpeg') || fileName.endsWith('.png');
}

if (imageInput) {
  imageInput.addEventListener('input', () => {
    const badImgMsg = document.getElementById('badImgMess');
    if (badImgMsg) badImgMsg.classList.add('hiddenP');
    checkFileInput(imageInput.value);
  });
}

function tokenCoolDownCheck(date) {
  date = parseInt(date, 10);
  const fiveMinutes = 300000;
  const currentDate = Date.now();
  const minutesToWait = ((date + fiveMinutes - currentDate) / 60000).toFixed(1);

  if (date + fiveMinutes < currentDate) {
    return [true, minutesToWait];
  }
  return [false, minutesToWait];
}

if (submitButton) {
  submitButton.addEventListener('click', (e) => {
    e.preventDefault();

    let validInput = true;

    if (!checkFileInput(imageInput.value)) {
      document.getElementById('badImgMess')?.classList.remove('hiddenP');
      validInput = false;
    } else {
      document.getElementById('badImgMess')?.classList.add('hiddenP');
    }

    if (projectInput.tTags.length === 0) {
      document.getElementById('badTTagMess')?.classList.remove('hiddenP');
      validInput = false;
    } else {
      document.getElementById('badTTagMess')?.classList.add('hiddenP');
    }

    if (projectInput.desc.length === 0) {
      document.getElementById('badDescMess')?.classList.remove('hiddenP');
      validInput = false;
    } else {
      document.getElementById('badDescMess')?.classList.add('hiddenP');
    }

    if (projectInput.title.length === 0) {
      document.getElementById('badTitleMess')?.classList.remove('hiddenP');
      validInput = false;
    } else {
      document.getElementById('badTitleMess')?.classList.add('hiddenP');
    }

    const lastTokenDate = sessionStorage.getItem('Date of last Token');
    if (tokenCoolDownCheck(lastTokenDate)[0]) {
      const newToken = generateCSRFToken(lastTokenDate);
      sessionStorage.setItem('csrfToken', newToken);
      userTokenCurrently.setCurrentToken(newToken);
      sessionStorage.setItem('Date of last Token', Date.now());
    }

    if (sessionStorage.getItem('csrfToken') === userTokenCurrently.getTokenComparison() && validInput) {
      const projectPayload = JSON.stringify(projectInput);
      localStorage.setItem('userAddedProj', projectPayload);
      fetch('/newProject', {
        method: 'POST',
        body: projectPayload,
      }).then(() => {
        notify('Project has been submitted to Evan Vang!', {
          icon: '/Check_icon.png',
        });
        if (form) form.submit();
      });
    }
  });
}
