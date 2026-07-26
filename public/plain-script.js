document.addEventListener('DOMContentLoaded', () => {
  const TOTAL_FRAMES = 240;
  const FRAME_PREFIX = 'frames/frame';
  const FRAME_SUFFIX = '.jpg';

  const canvas = document.getElementById('silk-canvas');
  const ctx = canvas.getContext('2d');
  const loader = document.getElementById('loader');
  const loaderText = document.getElementById('loader-text');

  const images = [];
  let loadedCount = 0;
  let currentFrame = 0;
  let targetFrame = 0;
  let lastDrawnFrame = -1;

  // Format index to 5-digit string e.g. 0 -> "00000"
  function formatIndex(index) {
    return String(index).padStart(5, '0');
  }

  // Preload frames
  function preloadImages() {
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = `${FRAME_PREFIX}${formatIndex(i)}${FRAME_SUFFIX}`;
      
      img.onload = () => {
        loadedCount++;
        const pct = Math.round((loadedCount / TOTAL_FRAMES) * 100);
        if (loaderText) loaderText.textContent = `Loading ${pct}%`;
        
        if (loadedCount === TOTAL_FRAMES) {
          onLoadComplete();
        }
      };

      img.onerror = () => {
        console.warn(`Failed loading frame ${i}`);
        loadedCount++;
        if (loadedCount === TOTAL_FRAMES) {
          onLoadComplete();
        }
      };

      images.push(img);
    }
  }

  function onLoadComplete() {
    if (loader) loader.classList.add('hidden');
    resizeCanvas();
    updateScrollTarget();
    drawFrame(0);
    startAnimationLoop();
  }

  // Calculate target frame from scroll
  function updateScrollTarget() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (maxScroll <= 0) return;

    const fraction = Math.min(1, Math.max(0, scrollTop / maxScroll));
    targetFrame = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.floor(fraction * TOTAL_FRAMES)));
  }

  window.addEventListener('scroll', updateScrollTarget, { passive: true });

  // Handle canvas sizing and high DPI screens
  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.scale(dpr, dpr);
    lastDrawnFrame = -1; // Force redraw on resize
    drawFrame(Math.round(currentFrame));
  }

  window.addEventListener('resize', resizeCanvas);

  // Draw frame with aspect ratio cover mode
  function drawFrame(frameIndex) {
    const img = images[frameIndex];
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    const imgW = img.naturalWidth;
    const imgH = img.naturalHeight;

    const scale = Math.max(w / imgW, h / imgH);
    const drawW = imgW * scale;
    const drawH = imgH * scale;
    const x = (w - drawW) / 2;
    const y = (h - drawH) / 2;

    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, x, y, drawW, drawH);
    lastDrawnFrame = frameIndex;
  }

  // Animation Loop for Smooth Lerp
  function startAnimationLoop() {
    function animate() {
      // Lerp smoothing factor (0.2 = fast & responsive)
      const diff = targetFrame - currentFrame;
      if (Math.abs(diff) > 0.001) {
        currentFrame += diff * 0.2;
        const frameIndex = Math.min(TOTAL_FRAMES - 1, Math.max(0, Math.round(currentFrame)));
        if (frameIndex !== lastDrawnFrame) {
          drawFrame(frameIndex);
        }
      }
      requestAnimationFrame(animate);
    }
    requestAnimationFrame(animate);
  }

  preloadImages();
});
