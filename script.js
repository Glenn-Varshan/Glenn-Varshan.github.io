const canvas = document.querySelector('canvas');
const context = canvas.getContext('2d');
const stars = Array.from({ length: 550 }, () => ({
  x: Math.random(),
  y: Math.random(),
  intensity: Math.random()
}));

function drawStars() {
  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
  context.fillStyle = '#fff4dd';
  for (const star of stars) {
    const x = Math.round(star.x * canvas.width);
    const y = Math.round(star.y * canvas.height);
    const behindText = canvas.width <= 760 ? y > canvas.width * .52 : star.x < .44;
    context.globalAlpha = star.intensity * (behindText ? .19 : .85);
    const size = star.intensity > .92 ? 2 : 1;
    context.fillRect(x, y, size, size);
    if (star.intensity > .985 && !behindText) {
      context.fillRect(x - 4, y, 10, 1);
      context.fillRect(x, y - 4, 1, 10);
    }
  }
}
new ResizeObserver(drawStars).observe(canvas);

const links = document.querySelectorAll('nav a');
const sections = document.querySelectorAll('main section');

function updateNavigation() {
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
  let current = '#top';
  for (const section of sections) {
    if (atBottom || section.getBoundingClientRect().top <= window.innerHeight * 0.3) {
      current = '#' + section.id;
    }
  }
  for (const link of links) {
    if (link.hash === current) {
      link.setAttribute('aria-current', 'location');
    } else {
      link.removeAttribute('aria-current');
    }
  }
}

window.addEventListener('scroll', updateNavigation, { passive: true });
window.addEventListener('resize', updateNavigation);
updateNavigation();

const email = document.querySelector('.email a');
const copyButton = document.querySelector('.email button');
const copyStatus = document.querySelector('.email [role="status"]');
let feedbackTimer;

copyButton.hidden = false;
copyButton.addEventListener('click', async () => {
  clearTimeout(feedbackTimer);
  try {
    await navigator.clipboard.writeText(email.textContent);
    copyStatus.textContent = 'Email copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(email);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = 'Address selected. Use Copy on your device.';
  }
  feedbackTimer = setTimeout(() => {
    copyStatus.textContent = '';
  }, 5000);
});
