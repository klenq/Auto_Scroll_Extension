// Auto Scroll Content Script
console.log('Auto Scroll: Content script loaded');

let isScrolling = false;
let scrollSpeed = 5;
let animationFrameId = null;
let lastTimestamp = 0;
let accumulatedScroll = 0; // Accumulate fractional pixels for slow speeds

// Scroll animation function
function scroll(timestamp) {
  if (!lastTimestamp) {
    lastTimestamp = timestamp;
  }

  const delta = timestamp - lastTimestamp;
  lastTimestamp = timestamp;

  // Calculate scroll amount based on speed
  // Speed ranges from 1-10, we'll map this to pixels per frame
  const scrollAmount = (scrollSpeed / 5) * (delta / 16.67); // Normalized to 60fps

  // Accumulate scroll amount to handle fractional pixels at low speeds
  accumulatedScroll += scrollAmount;

  // Only scroll when we have at least 1 pixel accumulated
  if (accumulatedScroll >= 1) {
    const pixelsToScroll = Math.floor(accumulatedScroll);
    accumulatedScroll -= pixelsToScroll; // Keep the fractional part

    // Scroll the page
    window.scrollBy({
      top: pixelsToScroll,
      behavior: 'auto' // Use 'auto' for smoother custom animation
    });
  }

  // Check if we've reached the bottom
  const scrollHeight = document.documentElement.scrollHeight;
  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
  const clientHeight = document.documentElement.clientHeight;

  if (scrollTop + clientHeight >= scrollHeight - 10) {
    // Reached bottom, stop scrolling
    stopScrolling();
    return;
  }

  // Continue animation if still scrolling
  if (isScrolling) {
    animationFrameId = requestAnimationFrame(scroll);
  }
}

// Start scrolling
function startScrolling(speed) {
  console.log('Auto Scroll: startScrolling called with speed:', speed);

  if (isScrolling) {
    stopScrolling();
  }

  scrollSpeed = speed;
  isScrolling = true;
  lastTimestamp = 0;
  accumulatedScroll = 0; // Reset accumulated scroll
  animationFrameId = requestAnimationFrame(scroll);

  console.log('Auto Scroll: Animation started');

  // Visual feedback
  showNotification('Auto Scroll: ON');
}

// Stop scrolling
function stopScrolling() {
  isScrolling = false;
  lastTimestamp = 0;

  if (animationFrameId) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }

  // Visual feedback
  showNotification('Auto Scroll: OFF');
}

// Show notification
function showNotification(message) {
  // Remove existing notification if any
  const existing = document.getElementById('auto-scroll-notification');
  if (existing) {
    existing.remove();
  }

  // Create notification element
  const notification = document.createElement('div');
  notification.id = 'auto-scroll-notification';
  notification.textContent = message;
  notification.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #1a1a1a;
    color: #ffffff;
    padding: 12px 24px;
    font-family: -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif;
    font-size: 14px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
    z-index: 999999;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    opacity: 0;
    transition: opacity 0.3s ease;
    pointer-events: none;
  `;

  document.body.appendChild(notification);

  // Fade in
  setTimeout(() => {
    notification.style.opacity = '1';
  }, 10);

  // Fade out and remove
  setTimeout(() => {
    notification.style.opacity = '0';
    setTimeout(() => {
      notification.remove();
    }, 300);
  }, 2000);
}

// Click detection to stop scrolling
document.addEventListener('click', (e) => {
  if (isScrolling) {
    // Prevent the click from triggering default actions
    e.preventDefault();
    e.stopPropagation();
    stopScrolling();
  }
}, true); // Use capture phase to intercept before other handlers

// Also stop on escape key
document.addEventListener('keydown', (e) => {
  if (isScrolling && e.key === 'Escape') {
    stopScrolling();
  }
});

// Message listener from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  console.log('Auto Scroll: Message received:', request);

  if (request.action === 'startScroll') {
    startScrolling(request.speed);
    sendResponse({ success: true });
  } else if (request.action === 'stopScroll') {
    stopScrolling();
    sendResponse({ success: true });
  } else if (request.action === 'getStatus') {
    sendResponse({ isScrolling: isScrolling });
  }

  return true; // Keep message channel open for async response
});
