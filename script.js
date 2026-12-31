const canvas = document.querySelector('canvas');
const context = canvas.getContext('2d');
const stars = Array.from({ length: 550 }, () => ({
  x: Math.random(),
  y: Math.random(),
  intensity: Math.random()
}));

// The third coordinate marks the brightest stars in Glenn's initials.
const initials = [
  [[45, 11], [30, 4, true], [12, 10], [4, 29], [14, 47], [33, 50], [46, 39, true], [45, 29], [29, 30]],
  [[59, 6], [68, 27], [81, 51, true], [95, 20], [104, 3, true]]
];

function drawConstellation() {
  const mobile = canvas.width <= 760;
  const scale = mobile ? canvas.width / 500 : Math.min(canvas.width / 1100, 1.5);
  context.save();
  context.translate(canvas.width * (mobile ? .065 : .81),
                    mobile ? canvas.width * .06 : canvas.height * .81);
  context.rotate(-.16);
  context.scale(scale, scale);
  context.globalAlpha = 1;
  context.strokeStyle = 'rgba(255, 187, 127, .65)';
  context.lineWidth = 1 / scale;
  for (const letter of initials) {
    context.beginPath();
    for (const [x, y] of letter) context.lineTo(x, y);
    context.stroke();
  }
  context.shadowColor = '#ff863c';
  context.shadowBlur = 6;
  for (const [x, y, bright] of initials.flat()) {
    context.beginPath();
    context.arc(x, y, bright ? 2.4 : 1.65, 0, Math.PI * 2);
    context.fill();
    if (bright) {
      context.fillRect(x - 5, y - .5, 10, 1);
      context.fillRect(x - .5, y - 6, 1, 12);
    }
  }
  context.restore();
}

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
  drawConstellation();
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
