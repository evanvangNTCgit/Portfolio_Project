import { notify } from './notify.js';

const funFactURL = 'https://uselessfacts.jsph.pl/random.json';
const funFactH2 = document.getElementById('funFactIndex');
const fallbackFacts = [
  'Evan is a fan of the Green Bay Packers.',
  'Evan enjoys building practical apps and improving his workflow.',
  'Evan likes learning new tools and turning rough ideas into usable projects.',
  'Evan likes solving real problems with clean, readable code.',
];

const getRandomFallbackFact = () => {
  const index = Math.floor(Math.random() * fallbackFacts.length);
  return fallbackFacts[index];
};

const setFunFactText = function (fact) {
  try {
    if (!funFactH2) {
      return;
    }

    funFactH2.textContent = fact || getRandomFallbackFact();
  } catch (e) {
    console.log('Error occured trying to set fun fact.' + e);
  }
};

const loadFunFact = async () => {
  try {
    const response = await fetch(funFactURL, { cache: 'no-store' });

    if (!response.ok) {
      throw new Error(`Fun fact API responded with status ${response.status}`);
    }

    const data = await response.json();
    const factText = typeof data?.text === 'string' ? data.text : null;

    if (!factText) {
      throw new Error('Fun fact payload did not include text.');
    }

    setFunFactText(factText);
  } catch (error) {
    console.warn('Unable to load fun fact from API:', error);
    setFunFactText(getRandomFallbackFact());
  }
};

if (navigator.onLine) {
  loadFunFact();
} else {
  console.log('User is offline');
  setFunFactText(getRandomFallbackFact());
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
