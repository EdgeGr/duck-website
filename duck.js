const ducks = document.querySelectorAll('.duck');
const duckTargets = [];
const quacks = [
  new Audio('quack1.mp3'),
  new Audio('quack2.mp3')
];
let lastQuack = 0;

// Spawn ducks at random positions
ducks.forEach(duck => {
  duck.style.position = 'absolute';

  const padding = 100; // keeps them away from edges
  const maxX = window.innerWidth - padding;
  const maxY = window.innerHeight - padding;

  const startX = Math.random() * maxX;
  const startY = Math.random() * maxY;

  duck.style.left = startX + 'px';
  duck.style.top = startY + 'px';

  duckTargets.push({ x: startX, y: startY });
});

document.addEventListener('mousemove', (e) => {
  const mouseX = e.clientX;
  const mouseY = e.clientY;

  ducks.forEach((duck, i) => {
    const rect = duck.getBoundingClientRect();
    const duckCenterX = rect.left + rect.width / 2;
    const duckCenterY = rect.top + rect.height / 2;

    const dx = mouseX - duckCenterX;
    const dy = mouseY - duckCenterY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < 120) {
      const angle = Math.atan2(dy, dx);
      const moveX = Math.cos(angle) * -80;
      const moveY = Math.sin(angle) * -80;

      let newX = duck.offsetLeft + moveX;
      let newY = duck.offsetTop + moveY;

      if (Date.now() - lastQuack > 500) {
        quacks[Math.floor(Math.random() * quacks.length)].play();
        lastQuack = Date.now();
      }

      newX = Math.max(0, Math.min(window.innerWidth - rect.width, newX));
      newY = Math.max(0, Math.min(window.innerHeight - rect.height, newY));

      duckTargets[i].x = newX;
      duckTargets[i].y = newY;
    }
  });
});

function animate() {
  ducks.forEach((duck, i) => {
    const currentX = duck.offsetLeft;
    const currentY = duck.offsetTop;
    const targetX = duckTargets[i].x;
    const targetY = duckTargets[i].y;

    const angle = Math.atan2(targetY - currentY, targetX - currentX);
    duck.style.transform = `rotate(${angle * 20 / Math.PI}deg)`;

    duck.style.left = currentX + (targetX - currentX) * 0.1 + 'px';
    duck.style.top  = currentY + (targetY - currentY) * 0.1 + 'px';
  });

  requestAnimationFrame(animate);
}
animate();
