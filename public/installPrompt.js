let installPrompt = null;
const installButton = document.getElementById('installBanner');
const closeButton = document.getElementById('closeButton');

const showInstallBanner = () => {
  if (installButton) {
    installButton.removeAttribute('hidden');
  }
};

const hideInstallBanner = () => {
  if (installButton) {
    installButton.setAttribute('hidden', 'hidden');
    installButton.classList.add('hidden');
  }
};

window.addEventListener('beforeinstallprompt', (event) => {
  console.log('Application supports installation!');
  event.preventDefault();
  installPrompt = event;
  showInstallBanner();
});

window.addEventListener('appinstalled', () => {
  console.log('PWA was installed successfully.');
  installPrompt = null;
  hideInstallBanner();
});

if (closeButton) {
  closeButton.addEventListener('click', () => {
    console.log('Close button clicked, hiding banner');
    hideInstallBanner();
  });
}

const disableInAppInstallPrompt = () => {
  installPrompt = null;
  hideInstallBanner();
};

if (installButton) {
  installButton.addEventListener('click', async () => {
    if (!installPrompt) {
      console.log('No install prompt available');
      return;
    }

    const result = await installPrompt.prompt();
    console.log(`Install prompt was: ${result.outcome}`);
    disableInAppInstallPrompt();
  });
}
