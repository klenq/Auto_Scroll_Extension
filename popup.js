// DOM Elements
const speedSlider = document.getElementById('speed-slider');
const speedValue = document.getElementById('speed-value');
const presetButtons = document.querySelectorAll('.preset-btn');
const startBtn = document.getElementById('start-btn');
const stopBtn = document.getElementById('stop-btn');

// State
let currentSpeed = 5;
let isScrolling = false;

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
  // Load saved speed
  const result = await chrome.storage.sync.get(['scrollSpeed']);
  if (result.scrollSpeed) {
    currentSpeed = result.scrollSpeed;
    speedSlider.value = currentSpeed;
    speedValue.textContent = currentSpeed;
  }

  // Check if already scrolling
  const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
  chrome.tabs.sendMessage(tabs[0].id, { action: 'getStatus' }, (response) => {
    if (chrome.runtime.lastError) {
      // Content script not ready yet, ignore
      return;
    }
    if (response && response.isScrolling) {
      updateUIState(true);
    }
  });
});

// Speed slider handler
speedSlider.addEventListener('input', (e) => {
  currentSpeed = parseFloat(e.target.value);
  speedValue.textContent = currentSpeed;
  saveSpeed();
  updateActivePreset();
});

// Preset buttons handler
presetButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    currentSpeed = parseFloat(btn.dataset.speed);
    speedSlider.value = currentSpeed;
    speedValue.textContent = currentSpeed;
    saveSpeed();
    updateActivePreset();
  });
});

// Update active preset button styling
function updateActivePreset() {
  presetButtons.forEach(btn => {
    const presetSpeed = parseFloat(btn.dataset.speed);
    if (presetSpeed === currentSpeed) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}

// Start button handler
startBtn.addEventListener('click', async () => {
  const tabs = await chrome.tabs.query({ active: true, currentWindow: true });

  // Send message to start scrolling
  chrome.tabs.sendMessage(tabs[0].id, {
    action: 'startScroll',
    speed: currentSpeed
  });

  // Close popup immediately after sending the message
  // Small timeout ensures message is sent before closing
  setTimeout(() => {
    window.close();
  }, 100);
});

// Stop button handler
stopBtn.addEventListener('click', async () => {
  const tabs = await chrome.tabs.query({ active: true, currentWindow: true });

  chrome.tabs.sendMessage(tabs[0].id, {
    action: 'stopScroll'
  }, () => {
    if (chrome.runtime.lastError) {
      console.error('Error:', chrome.runtime.lastError);
      return;
    }
    updateUIState(false);
  });
});

// Save speed to storage
async function saveSpeed() {
  await chrome.storage.sync.set({ scrollSpeed: currentSpeed });
}

// Update UI state
function updateUIState(scrolling) {
  isScrolling = scrolling;
  startBtn.disabled = scrolling;
  stopBtn.disabled = !scrolling;
}

// Initialize active preset on load
updateActivePreset();
