window.onload = () => {
  const canvas = document.createElement('canvas');
  canvas.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;pointer-events:none;z-index:999';
  document.body.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  
  const particles = [];
  
  for (let i = 0; i < 30; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * -canvas.height,
      speed: Math.random() * 2 + 1,
      size: Math.random() * 20 + 15,
      rotation: Math.random() * 360,
      color: ['gold', 'darkblue', 'beige'][Math.floor(Math.random() * 3)]
    });
  }
  
  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation * Math.PI / 180);
      ctx.font = `bold ${p.size}px Arial`;
      ctx.fillStyle = p.color;
      ctx.fillText('20', 0, 0);
      ctx.restore();
      p.y += p.speed;
      p.rotation += 1;
      if (p.y > canvas.height) p.y = -30;
    });
    requestAnimationFrame(animate);
  }
  
  animate();
};