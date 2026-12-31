const button = document.querySelector('button');
button.hidden = false;
button.addEventListener('click', () => {
  const enabled = document.body.classList.toggle('crt');
  button.setAttribute('aria-pressed', String(enabled));
  button.querySelector('span').textContent = enabled ? 'ON' : 'OFF';
});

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
