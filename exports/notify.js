/**
 * Sends a notification to user
 * Only runs when permission is granted.
 * @param {*} title title of notification
 * @param {*} options further options of the notification. REQUIRED.
 */
export async function notify(title, options) {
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
export const defaultOptions = {
  icon: '/icons/favicon-96x96.png',
  data: {
    timestamp: Date.now(),
  }
};