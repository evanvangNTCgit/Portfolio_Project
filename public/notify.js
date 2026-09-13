export const defaultOptions = {
  body: 'Notification from Evan Vang',
  icon: '/favicon-96x96.png',
};

export const notify = (message, options = {}) => {
  const mergedOptions = { ...defaultOptions, ...options };

  if (!('Notification' in window)) {
    return;
  }

  Notification.requestPermission().then((permission) => {
    if (permission === 'granted') {
      new Notification(message, mergedOptions);
    }
  });
};
