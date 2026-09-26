// Imports for the regex functions.
import {
  validateName,
  validateMessage,
  checkLetters,
} from "../../../exports/regularExpressions.js";

/**
 * This is a script meant for the contact form page
 *
 * This will serve as a help for the user.
 * Will not allow some input to help it pass backend POSTs.
 */
// Input elements of the contact form.
const nameInput = document.getElementById("name");
const phoneInput = document.getElementById("phoneNumber");
const messageInput = document.getElementById("message");

let prevNameInput = nameInput.value;
let prevPhoneInput = phoneInput.value;
let prevMessageInput = messageInput.value;

nameInput.addEventListener("input", (event) => {
  if (validateName(nameInput.value) || nameInput.value === "") {
    prevNameInput = nameInput.value;
  } else {
    nameInput.value = prevNameInput;
  }
});

phoneInput.addEventListener("input", (event) => {
  if (!checkLetters(phoneInput.value) || phoneInput.value === "") {
    prevPhoneInput = phoneInput.value;
  } else {
    phoneInput.value = prevPhoneInput;
  }
});

messageInput.addEventListener("input", (event) => {
  if (validateMessage(messageInput.value) || messageInput.value === "") {
    prevMessageInput = messageInput.value;
  } else {
    messageInput.value = prevMessageInput;
  }
});
