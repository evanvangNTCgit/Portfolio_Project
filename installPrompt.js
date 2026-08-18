// After the browser determines app is installable...
// A before install prompt is fired.
let installPrompt = null;
const installButton = document.getElementById('installBanner');
const closeButton = document.getElementById('closeButton');

window.addEventListener("beforeinstallprompt", (event) => {
  console.log('Application supports installation!');

  // Prevents browser from displaying its own UI.
  event.preventDefault();

  // Passing in the event allows us to prompt the user to install the application.
  installPrompt = event;
  installButton.removeAttribute('hidden');
});

// Disable the install banner if user does not wish to download app.
closeButton.addEventListener('click', () => {
  console.log('Close button clicked, hiding banner');
  installButton.classList.add('hidden');
});

const disableInAppInstallPrompt = () => {
  installPrompt = null;
  installButton.setAttribute("hidden", "");
}

// Make this installable.
installButton.addEventListener('click', async () => {
  // Okay it was not installable or user did not get a prompt yet... Just return here;
  if (!installPrompt) {
    console.log('No install prompt available');
    return;
  }

  // Prompt the user for if they want an installation...
  const result = await installPrompt.prompt();
  console.log(`Install prompt was: ${result.outcome}`);
  disableInAppInstallPrompt();
});