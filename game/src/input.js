// Input only: mouse position and clicks, plus keyboard shortcuts.
// Converts window pixels into playfield pixels and hands them to the world.
import { FIELD, HOTSPOTS } from './config.js';

export function createInput(canvas, world) {
  let mouse = { x: 0, y: 0 };

  function toField(event) {
    const rect = canvas.getBoundingClientRect();
    const scaleX = FIELD.width / rect.width;
    const scaleY = FIELD.height / rect.height;
    return {
      x: (event.clientX - rect.left) * scaleX,
      y: (event.clientY - rect.top) * scaleY,
    };
  }

  canvas.addEventListener('mousemove', (event) => {
    mouse = toField(event);
    world.move(mouse.x, mouse.y);
    const hot = HOTSPOTS.find((h) => mouse.x >= h.x && mouse.x <= h.x + h.w && mouse.y >= h.y && mouse.y <= h.y + h.h);
    canvas.style.cursor = hot || (mouse.x >= 1080 && mouse.x <= 1240 && mouse.y >= 300 && mouse.y <= 470) ? 'pointer' : 'default';
  });

  canvas.addEventListener('click', (event) => {
    const point = toField(event);
    if (world.state.screen === 'title') {
      world.start();
      return;
    }
    if (world.state.screen === 'end') {
      world.start();
      return;
    }
    world.click(point.x, point.y);
  });

  window.addEventListener('keydown', (event) => {
    if (world.state.screen === 'title' && (event.key === 'Enter' || event.key === ' ')) {
      world.start();
      return;
    }
    if (world.state.screen === 'end' && (event.key === 'Enter' || event.key === ' ')) {
      world.start();
      return;
    }
    // Keys 1-5 jump straight to a hotspot, for keyboard play.
    const index = Number.parseInt(event.key, 10) - 1;
    if (index >= 0 && index < HOTSPOTS.length) {
      world.clickHotspot(HOTSPOTS[index].id);
    }
  });

  return { mouse };
}
