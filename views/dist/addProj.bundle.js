/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ 464
(__unused_webpack_module, __unused_webpack___webpack_exports__, __webpack_require__) {


// EXTERNAL MODULE: ./exports/generateCSRFToken.js
var generateCSRFToken = __webpack_require__(199);
;// ./exports/notify.js
/**
 * Sends a notification to user
 * Only runs when permission is granted.
 * @param {*} title title of notification
 * @param {*} options further options of the notification. REQUIRED.
 */
async function notify(title, options) {
  // Make sure service worker ready for notification
  navigator.serviceWorker.ready
    // Now we can get the registration and show the title(parameter)
    .then((reg) => {
      reg.showNotification(title, options);
    })
    .catch(err => {
      console.error('Service Worker not ready for notification', err);
    });
}

/**
 * The default options for notification
 * Provides icon and timestamp.
 */
const defaultOptions = {
  icon: '/icons/favicon-96x96.png',
  data: {
    timestamp: Date.now(),
  }
};
;// ./exports/projectClass.js
// Creating a project class for my portfolio items.
// I have a private field for the ID.
const projectClass = class {
  constructor(title, description, technologiesUsed) {
    this.Title = title;
    this.Description = description;
    this.Technologies = technologiesUsed;
  }

  toJSON() {
    return {
      Title: this.Title,
      Description: this.Description,
      Technologies: this.Technologies,
    };
  }
};

const projectSchema = (/* unused pure expression or super */ null && ({
  title: 'Project',
  description: 'A schema for Evans project JSON object to follow.',
  type: 'object',
  properties: {
    id: { type: 'number' },
    title: { type: 'string' },
    description: { type: 'string' },
    technologiesUsed: { type: 'array' },
  },
  required: ['id', 'title', 'description', 'technologiesUsed'],
  additionalProperties: false,
}));
;// ./exports/projectFactory.js


/**
 * A factory function for making a project
 * @param {*} title of the project
 * @param {*} desc of the project
 * @param {*} technologiesUsed technologies used in the project like, C#
 */
const createProject = (title, desc, technologiesUsed) => {
  if (!Array.isArray(technologiesUsed)) {
    console.warn(
      "Attempt to make a project with improper technologies used: ",
      technologiesUsed,
    );
    return;
  } else if (technologiesUsed.length < 1) {
    console.warn(
        'Attempted to make a project with no technology tags.'
    );
    return;
  } else if (technologiesUsed.length > 0) {
    for(let i = 0; i < technologiesUsed.length; i++){
        if(typeof technologiesUsed[i] != 'string'){
            console.error(`Tried to make a project with an invalid technology tag ${technologiesUsed[i]}`)
            return;
        }
    }
  }

  if (!title) {
    console.warn("Attmpted to make a project with no title");
    return;
  }

  if (!desc) {
    console.warn("Attmpted to make a project with no description.");
    return;
  }

  return new projectClass(title, desc, technologiesUsed);
};

;// ./exports/addProjectForm.js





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

document.addEventListener("DOMContentLoaded", () => {
  let storedToken = sessionStorage.getItem("csrfToken");
  let lastTokenDate = sessionStorage.getItem("Date of last Token");
  if (
    storedToken &&
    lastTokenDate &&
    !(storedToken !== "undefined") &&
    !(lastTokenDate !== "undefined")
  ) {
    // Token exists, set current token.
    userTokenCurrently.setCurrentToken(storedToken);
  } else {
    // No token yet, generate a new one and set timestamp.
    const newToken = (0,generateCSRFToken/* generateCSRFToken */.v)();
    sessionStorage.setItem("csrfToken", newToken);
    sessionStorage.setItem("Date of last Token", Date.now());
    userTokenCurrently.setCurrentToken(newToken);
  }

  console.table(sessionStorage);
});

// Elements
const titleInput = document.getElementById("projecttitle");
const descriptionInput = document.getElementById("message");
const technologyTags = document.querySelectorAll(".technologyTag");
const imageInput = document.getElementById("imageFile");
const submitButton = document.getElementById("submit-buttonPA");
const addProjectForm_form = document.getElementById("projectForm");

// Users solected technology tags:
let selectedTags = [];

// Toggle technology tags selection
technologyTags.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();

    if (btn.style.backgroundColor === "green") {
      btn.style.backgroundColor = "white";
      const index = selectedTags.indexOf(btn.id);
      if (index > -1) selectedTags.splice(index, 1);
    } else {
      btn.style.backgroundColor = "green";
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
    fileName.endsWith(".jpg") ||
    fileName.endsWith(".jpeg") ||
    fileName.endsWith(".png")
  ) {
    return true;
  } else {
    // Show inline warning instead of alert (you can adjust this)
    const badImgMsg = document.getElementById("badImgMess");
    if (badImgMsg) badImgMsg.classList.remove("hiddenP");
    return false;
  }
}

imageInput.addEventListener("input", () => {
  // Clear warning message on new input
  const badImgMsg = document.getElementById("badImgMess");
  if (badImgMsg) badImgMsg.classList.add("hiddenP");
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
submitButton.addEventListener("click", async (e) => {
  e.preventDefault();

  // Validate inputs and show/hide error messages
  let validInput = true;

  // // Image validation
  // if (!checkFileInput(imageInput.value)) {
  //   document.getElementById('badImgMess')?.classList.remove('hiddenP');
  //   validInput = false;
  // } else {
  //   document.getElementById('badImgMess')?.classList.add('hiddenP');
  // }

  // // Technology tags validation
  // if (selectedTags.length === 0) {
  //   document.getElementById('badTTagMess')?.classList.remove('hiddenP');
  //   validInput = false;
  // } else {
  //   document.getElementById('badTTagMess')?.classList.add('hiddenP');
  // }

  // // Description validation
  // if (descriptionInput.value === '') {
  //   document.getElementById('badDescMess')?.classList.remove('hiddenP');
  //   validInput = false;
  // } else {
  //   descriptionInput.value = sanitize(descriptionInput.value);
  //   document.getElementById('badDescMess')?.classList.add('hiddenP');
  // }

  // // Title validation
  // if (titleInput.value === '') {
  //   document.getElementById('badTitleMess')?.classList.remove('hiddenP');
  //   validInput = false;
  // } else {
  //   titleInput.value = sanitize(titleInput.value);
  //   document.getElementById('badTitleMess')?.classList.add('hiddenP');
  // }

  // Token cooldown check and possible regeneration
  const lastTokenDate = sessionStorage.getItem("Date of last Token");
  if (tokenCoolDownCheck(lastTokenDate)[0]) {
    const newToken = (0,generateCSRFToken/* generateCSRFToken */.v)(lastTokenDate);
    sessionStorage.setItem("csrfToken", newToken);
    userTokenCurrently.setCurrentToken(newToken);
    sessionStorage.setItem("Date of last Token", Date.now());
  } else {
    // console.log('Please wait five minutes before submitting again.');
  }

  // Validate CSRF token and submit form if valid
  if (
    sessionStorage.getItem("csrfToken") ===
      userTokenCurrently.getTokenComparison() &&
    validInput
  ) {
    const userProject = JSON.stringify(
      createProject(titleInput.value, descriptionInput.value, selectedTags),
    );

    console.log(userProject);

    fetch("/projects/newProject", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: userProject,
    })
      .then(async (response) => {
        if (!response.ok) {
          const errorText = await response.text();
          const errorArray = JSON.parse(errorText);

          console.table(errorArray);
          populateErrors(errorArray);
          throw new Error("Validation Fail");
        }
      })
      .then((savedProject) => {
        console.log("Project saved:", savedProject);
        const submissionOptions = {
          icon: "/icons/Check_icon.png",
          data: {
            timestamp: Date.now(),
          },
        };
        return notify(
          "Project has been submitted to Evan Vang!",
          submissionOptions,
        );
      })
      .then(() => {
        populateMessages("Project has been submitted to Evan Vang!");
        clearFormFields();
      })
      .catch(async (error) => {
        if(error.message === "Validation Fail"){
          return;
        }

        console.log(error);
        window.alert(`Failed to post form: ${error}`);
      });
  } else if (
    sessionStorage.getItem("csrfToken") !==
    userTokenCurrently.getTokenComparison()
  ) {
    window.alert("LOG BACK ON TO YOUR ACCOUNT.");
  }
});

// Function to populate errors message div
function populateErrors(errors) {
  const outerDiv = document.getElementById("errors-message-div");

  // Clear out previous messages;
  while(outerDiv.firstChild){
    outerDiv.removeChild(outerDiv.firstChild);
  }

  const errorsDiv = document.createElement('div');
  outerDiv.append(errorsDiv);
  errorsDiv.classList.add('errors');


  if (errors.length > 0) {
    // Create an unordered list to hold the error messages
    const errorList = document.createElement("ul");
    errorsDiv.appendChild(errorList);

    // Iterate through the error messages and append them to the list
    errors.forEach((error) => {
      const errorItem = document.createElement("li");
      errorItem.textContent = error.msg;
      errorList.appendChild(errorItem);
    });
  }
}

// Function to show message when success POST.
function populateMessages(message){

  const outerDiv = document.getElementById("errors-message-div");
  // Clear out previous messages.
  while(outerDiv.firstChild){
    outerDiv.removeChild(outerDiv.firstChild);
  }

  const messageDiv = document.createElement('div');
  messageDiv.classList.add('messages');
  outerDiv.append(messageDiv);

  const messageP = document.createElement('p');
  messageP.textContent = message;

  messageDiv.append(messageP);
}

// Function to clear form fields
function clearFormFields() {
  const titleInput = document.getElementById("projecttitle");
  const descriptionInput = document.getElementById("message");
  const technologyTags = document.querySelectorAll(".technologyTag");
  const imageInput = document.getElementById("imageFile");

  // Clear input fields
  titleInput.value = "";
  descriptionInput.value = "";
  technologyTags.forEach((tag) => {
    tag.style.backgroundColor = "white";
  });
  imageInput.value = "";

  // Clear warning messages
  document.querySelectorAll(".warningP").forEach((warning) => {
    warning.classList.add("hiddenP");
  });
}

/***/ },

/***/ 199
(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

// CSRF token generator
// Now requires data and will check to see if the data has been five minutes passed the last token generation.
const generateCSRFToken = function () {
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
    return tokenValue;
  } catch (e) {
    console.log(
      `An error happened trying to generate a CSRF token ${e.message}`
    );
  }
}

// SPrint B2 Part 2:
// Adding rate limiting.
const tokenCoolDownCheck = function (date) {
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

/* harmony export */ __webpack_require__.d(__webpack_exports__, [
/* harmony export */   "v", 0, /* binding */ generateCSRFToken
/* harmony export */ ]);


/***/ },

/***/ 450
() {

/* unused harmony export sanitize */
// Protection from XSS and input sanitizaton
const sanitize = function (string) {
  try {
    string = String(string);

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

/***/ }

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	const __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		const cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		const module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	// define getter/value functions for harmony exports
/******/ 	__webpack_require__.d = (exports, definition) => {
/******/ 		if(Array.isArray(definition)) {
/******/ 			var i = 0;
/******/ 			while(i < definition.length) {
/******/ 				var key = definition[i++];
/******/ 				var binding = definition[i++];
/******/ 				var descriptor = binding === 0 ? { enumerable: true, value: definition[i++] } : { enumerable: true, get: binding };
/******/ 				if(!__webpack_require__.o(exports, key)) Object.defineProperty(exports, key, descriptor);
/******/ 			}
/******/ 		} else {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		}
/******/ 	};
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop));
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	__webpack_require__(450);
/******/ 	// This entry module is referenced by other modules so it can't be inlined
/******/ 	__webpack_require__(199);
/******/ 	let __webpack_exports__ = __webpack_require__(464);
/******/ 	
/******/ })()
;