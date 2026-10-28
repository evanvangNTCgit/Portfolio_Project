/******/ (() => { // webpackBootstrap
/******/ 	"use strict";

;// ./exports/regularExpressions.js
function validateName(value) {
  // Regular expression to match name (letters, spaces, and hyphens)
  const nameRegex = /^[a-zA-Z\s-]+$/;
  return nameRegex.test(value);
}

function validateEmail(value) {
  // Regular expression to match email address (RFC 5322 compliant)
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(value);
}

function validatePhone(value) {
  // Regular expression to match phone number (US format: XXX-XXX-XXXX)
  const phoneRegex = /^\d{3}-\d{3}-\d{4}$/;
  return phoneRegex.test(value);
}

function validateMessage(value) {
  // Regular expression to match message (allow any characters, but prevent SQL injection)
  const messageRegex = /^[^<>\*\\;]+$/;
  return messageRegex.test(value);
}

function checkLetters(value) {
  // RegEx for checking if any letters are in the string.
  const letterRegex = /[a-zA-Z]+/;
  return letterRegex.test(value);
}
;// ./views/pages/Scripts/contactFormRegEx.js
// Imports for the regex functions.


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

nameInput.addEventListener("blur", (event) => {
  if (validateName(nameInput.value) || nameInput.value === "") {
    prevNameInput = nameInput.value;
  } else {
    nameInput.value = prevNameInput;
  }
});

phoneInput.addEventListener("blur", (event) => {
  if (!checkLetters(phoneInput.value) || phoneInput.value === "") {
    prevPhoneInput = phoneInput.value;
  } else {
    phoneInput.value = prevPhoneInput;
  }
});

messageInput.addEventListener("blur", (event) => {
  if (validateMessage(messageInput.value) || messageInput.value === "") {
    prevMessageInput = messageInput.value;
  } else {
    messageInput.value = prevMessageInput;
  }
});

/******/ })()
;