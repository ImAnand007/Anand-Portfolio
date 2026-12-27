const startup = document.getElementById('startup');
const statusMessage = document.getElementById('status');
const retry = document.getElementById('retry');

function showStartupError(message) {
  statusMessage.textContent = message;
  retry.hidden = false;
}

if (location.protocol === 'file:') {
  statusMessage.textContent = 'Open the live demo to load the studio in your browser.';
  document.getElementById('open-online').hidden = false;
} else {
  retry.addEventListener('click', () => location.reload());
  const timeout = setTimeout(() => {
    showStartupError('Still waiting for the studio controls. Check your connection to the server.');
  }, 12000);

  startup.addEventListener('studio-started', ({ detail }) => {
    clearTimeout(timeout);
    if (detail) showStartupError(detail);
    else startup.hidden = true;
  }, { once: true });

  import('./modules/light-rig/main.js').catch(error => {
    clearTimeout(timeout);
    console.error('LightRig startup failed', error);
    showStartupError('The studio files could not load. Check your connection and reload the studio.');
  });
}
