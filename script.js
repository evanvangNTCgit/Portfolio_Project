import { notify, defaultOptions } from './notify.js';

// https://publicapi.dev/random-useless-facts-api
const funFactURL = 'https://uselessfacts.jsph.pl/random.json';
const funFactH2 = document.getElementById('funFactIndex');

// This function will set my H2 that will display the func fact to the page.
const setFunFactText = function (fact) {
  try {
    funFactH2.textContent = fact;
  } catch (e) {
    console.log('Error occured trying to set fun fact.' + e);
  }
};


if (navigator.onLine) {
  fetch(funFactURL)
    .then((response) => response.json())
    .then((response) => setFunFactText(response.text))
    .catch(
      () => (funFactH2.textContent = 'Evan is a fan of the GreenBay Packers') // If an error occurs just do my own hard coded fun fact.
    );
} else {
  console.log('User is offline');
  funFactH2.textContent = 'Evan is a fan of the GreenBay Packers';
}

// Service Worker Registration
const registerServiceWorker = async () => {
  try {
    // Check if service workers are supported
    if ('serviceWorker' in navigator) {
      const registration = await navigator.serviceWorker.register(
        '/service-worker.js'
      );
      console.log('Service Worker registered:', registration);
    }
    // Otherwise notify that service workers not supported in browser.
    else {
      console.log('Service Workers are not supported in this browser.');
    }
  } catch (error) {
    console.error('Service Worker registration failed:', error);
  }
};

// Asking user if we can use notifications...
const askForNotification = () => {
  try {
    if ('Notification' in window) {
      Notification.requestPermission((status) => {
        console.log('Notification permission status:', status);
      });
    } else {
      console.log('Notifications not supported by this browser');
    }
  } catch (e) {
    console.log('Error happened requesting for notification Permission', e);
  }
};

document.addEventListener('DOMContentLoaded', () => {
  registerServiceWorker();
  askForNotification();
  // setTimeout(
  //   notify('Thanks for allowing notifications!', defaultOptions),
  //   2000
  // );
});

// Sprint C3 The installation code.

let installPrompt = null;
// After the browser determines app is installable...
// A before install prompt is fired.
const installButton = document.getElementById('installBanner');
window.addEventListener("beforeinstallprompt", (event) => {
  console.log('Application supports installation!');
  
  // Prevents browser from displaying its own UI.
  event.preventDefault();

  // Passing in the event allows us to prompt the user to install the application.
  installPrompt = event;
  installButton.removeAttribute('hidden');
});

const disableInAppInstallPrompt = () => {
  installPrompt = null;
  installButton.setAttribute("hidden", "");
}
// TODO
// Make this installable.
installButton.addEventListener('click', async () => {
  // Okay it was not installable or user did not get a prompt yet... Just return here;
  if(!installPrompt){
    return;
  }

  // Prompt the user for if they want an installation...
  const result = await installPrompt.prompt();
  console.log(`Install prompt was: ${result.outcome}`);
  disableInAppInstallPrompt();
})

