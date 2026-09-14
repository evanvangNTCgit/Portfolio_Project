// Web Components
import { FunFactComponent } from "../components/FunFact/Fun-Fact-Component.js";
customElements.define('fun-fact', FunFactComponent);

// Service Worker Registration
const registerServiceWorker = async () => {
  try {
    // Check if service workers are supported
    if ('serviceWorker' in navigator) {
      const registration = await navigator.serviceWorker.register(
        '/exports/service-worker.js'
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
});