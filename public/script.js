import { notify } from './notify.js';

const funFactURL = 'https://uselessfacts.jsph.pl/random.json';
const funFactH2 = document.getElementById('funFactIndex');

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
    .catch(() => {
      if (funFactH2) {
        funFactH2.textContent = 'Evan is a fan of the GreenBay Packers';
      }
    });
} else {
  console.log('User is offline');
  if (funFactH2) {
    funFactH2.textContent = 'Evan is a fan of the GreenBay Packers';
  }
}

const registerServiceWorker = async () => {
  try {
    const isSecureContext = location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1';

    if (!('serviceWorker' in navigator)) {
      console.log('Service Workers are not supported in this browser.');
      return;
    }

    if (!isSecureContext) {
      console.log('Skipping service worker registration because the app is not on a secure origin.');
      return;
    }

    const existingRegistrations = await navigator.serviceWorker.getRegistrations();
    if (existingRegistrations.length > 0) {
      console.log('Service worker already registered.');
      return;
    }

    const registration = await navigator.serviceWorker.register('/service-worker.js');
    console.log('Service Worker registered:', registration);
  } catch (error) {
    console.error('Service Worker registration failed:', error);
  }
};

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
});
