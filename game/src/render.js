// Drawing only: the world's state and the current screen in, pixels out.
// Everything is painted with canvas paths — a dusk sky, a wooden coffee stall,
// Maya, Pak Raden, a sleeping cat, and the inventory strip. No image files.
import { FIELD, FONT, FONT_UI, HOTSPOTS, PALETTE } from './config.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_END = 'end';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function createRenderer(canvas) {
  const ctx = canvas.getContext('2d');
  const view = { scale: 1, x: 0, y: 0 };

  function resize() {
    const ratio = window.devicePixelRatio || 1;
    const w = Math.round(window.innerWidth * ratio);
    const h = Math.round(window.innerHeight * ratio);
    canvas.width = w;
    canvas.height = h;
    view.scale = Math.min(w / FIELD.width, h / FIELD.height);
    view.x = (w - FIELD.width * view.scale) / 2;
    view.y = (h - FIELD.height * view.scale) / 2;
  }

  function text(value, x, y, size, color, align, font) {
    ctx.font = `${size}px ${font || FONT}`;
    ctx.fillStyle = color;
    ctx.textAlign = align || 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(value, x, y);
  }

  function drawSky(state) {
    const g = ctx.createLinearGradient(0, 0, 0, 460);
    g.addColorStop(0, PALETTE.skyTop);
    g.addColorStop(0.55, PALETTE.skyMid);
    g.addColorStop(1, PALETTE.skyLow);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, FIELD.width, 480);
    // Low sun, half-hidden behind the far hills.
    ctx.fillStyle = PALETTE.sun;
    ctx.beginPath();
    ctx.arc(980, 400, 52, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 210, 122, 0.25)';
    ctx.beginPath();
    ctx.arc(980, 400, 84, 0, Math.PI * 2);
    ctx.fill();
    // Stars already out in the violet top.
    ctx.fillStyle = 'rgba(247, 234, 208, 0.85)';
    const stars = [[80, 60], [210, 110], [340, 50], [470, 90], [620, 45], [760, 100], [1120, 70], [1210, 140], [150, 170], [540, 150]];
    for (const [sx, sy] of stars) {
      ctx.beginPath();
      ctx.arc(sx, sy, 2, 0, Math.PI * 2);
      ctx.fill();
    }
    // Two ridges of hills.
    ctx.fillStyle = PALETTE.mountainFar;
    ctx.beginPath();
    ctx.moveTo(0, 430);
    ctx.quadraticCurveTo(220, 330, 480, 420);
    ctx.quadraticCurveTo(760, 500, 1040, 410);
    ctx.quadraticCurveTo(1180, 370, 1280, 420);
    ctx.lineTo(1280, 480);
    ctx.lineTo(0, 480);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = PALETTE.mountainNear;
    ctx.beginPath();
    ctx.moveTo(0, 460);
    ctx.quadraticCurveTo(300, 390, 620, 450);
    ctx.quadraticCurveTo(900, 500, 1280, 440);
    ctx.lineTo(1280, 480);
    ctx.lineTo(0, 480);
    ctx.closePath();
    ctx.fill();
    // Ground.
    ctx.fillStyle = PALETTE.ground;
    ctx.fillRect(0, 480, FIELD.width, 240);
  }

  function drawStall(state) {
    // Back wall of the stall with a striped awning.
    ctx.fillStyle = PALETTE.woodDark;
    ctx.fillRect(180, 120, 920, 360);
    ctx.fillStyle = PALETTE.wood;
    for (let x = 180; x < 1100; x += 46) ctx.fillRect(x, 120, 4, 360);
    // Awning: cream and rust stripes.
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = i % 2 === 0 ? PALETTE.cream : PALETTE.cloth;
      ctx.beginPath();
      ctx.moveTo(160 + i * 80, 100);
      ctx.lineTo(240 + i * 80, 100);
      ctx.lineTo(220 + i * 80, 150);
      ctx.lineTo(180 + i * 80, 150);
      ctx.closePath();
      ctx.fill();
    }
    // Hanging lamp, warm and flickering a little with time.
    const flicker = 0.85 + 0.15 * Math.sin(state.elapsed * 6);
    ctx.strokeStyle = '#1c1218';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(640, 150);
    ctx.lineTo(640, 185);
    ctx.stroke();
    const glow = ctx.createRadialGradient(640, 210, 4, 640, 210, 120);
    glow.addColorStop(0, `rgba(255, 202, 106, ${0.55 * flicker})`);
    glow.addColorStop(1, 'rgba(255, 202, 106, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(520, 90, 240, 240);
    ctx.fillStyle = PALETTE.lampGlow;
    ctx.beginPath();
    ctx.arc(640, 208, 16, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.woodDark;
    ctx.beginPath();
    ctx.moveTo(622, 192);
    ctx.lineTo(658, 192);
    ctx.lineTo(650, 208);
    ctx.lineTo(630, 208);
    ctx.closePath();
    ctx.fill();
    // Counter with a rust-red cloth.
    ctx.fillStyle = PALETTE.counter;
    ctx.fillRect(200, 450, 880, 30);
    ctx.fillStyle = PALETTE.counterTop;
    ctx.fillRect(200, 450, 880, 10);
    ctx.fillStyle = PALETTE.cloth;
    ctx.fillRect(200, 480, 880, 90);
    ctx.fillStyle = PALETTE.clothDark;
    for (let x = 200; x < 1080; x += 44) {
      ctx.beginPath();
      ctx.moveTo(x, 570);
      ctx.lineTo(x + 22, 540);
      ctx.lineTo(x + 44, 570);
      ctx.closePath();
      ctx.fill();
    }
    // String lights across the front.
    ctx.strokeStyle = 'rgba(20,12,24,0.9)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(200, 130);
    ctx.quadraticCurveTo(640, 190, 1080, 130);
    ctx.stroke();
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const lx = 200 + t * 880;
      const ly = 130 + Math.sin(t * Math.PI) * 34;
      ctx.fillStyle = ['#ffd27a', '#ff9a6a', '#8fd6c9'][i % 3];
      ctx.beginPath();
      ctx.arc(lx, ly + 8, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawPhoto() {
    ctx.fillStyle = PALETTE.gold;
    ctx.fillRect(560, 150, 110, 130);
    ctx.fillStyle = '#efe3c2';
    ctx.fillRect(568, 158, 94, 114);
    ctx.fillStyle = '#7a4a72';
    ctx.fillRect(578, 168, 74, 54);
    ctx.fillStyle = PALETTE.sun;
    ctx.beginPath();
    ctx.arc(640, 190, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#3a2a1a';
    ctx.beginPath();
    ctx.arc(600, 208, 7, 0, Math.PI * 2);
    ctx.arc(628, 208, 7, 0, Math.PI * 2);
    ctx.fill();
    text('1978', 615, 262, 15, '#3a2a1a', 'center', FONT_UI);
  }

  function drawKettle(state) {
    // Brass kettle on a small stove, with steam when brewed.
    ctx.fillStyle = '#2c2118';
    ctx.fillRect(300, 440, 130, 12);
    ctx.fillStyle = '#c9973f';
    ctx.beginPath();
    ctx.ellipse(365, 395, 52, 42, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8b95c';
    ctx.beginPath();
    ctx.ellipse(365, 382, 40, 26, 0, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8a6420';
    ctx.fillRect(356, 348, 18, 14);
    ctx.beginPath();
    ctx.arc(365, 346, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8a6420';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(412, 380);
    ctx.quadraticCurveTo(448, 368, 442, 340);
    ctx.stroke();
    for (const puff of state.steam) {
      ctx.fillStyle = `rgba(247, 234, 208, ${Math.max(0, puff.a)})`;
      ctx.beginPath();
      ctx.arc(puff.x, puff.y, puff.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function drawRadio() {
    ctx.fillStyle = '#5a3a22';
    ctx.fillRect(820, 350, 130, 90);
    ctx.fillStyle = '#8a5a30';
    ctx.fillRect(828, 358, 114, 74);
    ctx.fillStyle = '#f7ead0';
    ctx.beginPath();
    ctx.arc(856, 395, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3a2a1a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(856, 395, 20, 0, Math.PI * 2);
    ctx.moveTo(856, 395);
    ctx.lineTo(856 + 12 * Math.cos(-0.8), 395 + 12 * Math.sin(-0.8));
    ctx.stroke();
    ctx.fillStyle = '#3a2a1a';
    ctx.fillRect(900, 372, 34, 8);
    ctx.fillRect(900, 388, 34, 8);
    ctx.fillStyle = PALETTE.gold;
    ctx.beginPath();
    ctx.arc(918, 414, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3a2a1a';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(940, 352);
    ctx.lineTo(968, 300);
    ctx.stroke();
  }

  function drawTin() {
    ctx.fillStyle = '#1f5f7a';
    ctx.fillRect(470, 360, 90, 90);
    ctx.fillStyle = '#2e7f9e';
    ctx.fillRect(470, 360, 90, 18);
    ctx.fillStyle = PALETTE.cream;
    text('KOPI', 515, 410, 22, PALETTE.cream, 'center', FONT_UI);
    ctx.fillStyle = PALETTE.gold;
    ctx.beginPath();
    ctx.arc(515, 432, 7, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawCat() {
    // A ginger cat curled asleep on a stool, tail around its paws.
    ctx.fillStyle = PALETTE.wood;
    ctx.fillRect(1020, 540, 150, 14);
    ctx.fillStyle = PALETTE.woodDark;
    ctx.fillRect(1030, 554, 12, 40);
    ctx.fillRect(1148, 554, 12, 40);
    ctx.fillStyle = '#d98a3d';
    ctx.beginPath();
    ctx.ellipse(1095, 520, 62, 26, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(1052, 505, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(1036, 488);
    ctx.lineTo(1042, 466);
    ctx.lineTo(1054, 484);
    ctx.closePath();
    ctx.moveTo(1060, 484);
    ctx.lineTo(1070, 464);
    ctx.lineTo(1074, 488);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#8a5420';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(1042, 508);
    ctx.lineTo(1062, 508);
    ctx.stroke();
    // Tail curl.
    ctx.strokeStyle = '#d98a3d';
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.arc(1140, 528, 22, -0.6, 2.2);
    ctx.stroke();
  }

  function drawMaya() {
    // Maya, the player character: teal dress, dark hair in a bun, standing left.
    ctx.fillStyle = '#1d2b2e';
    ctx.beginPath();
    ctx.arc(250, 330, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1d2b2e';
    ctx.beginPath();
    ctx.arc(250, 300, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#e8b98a';
    ctx.beginPath();
    ctx.arc(250, 332, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#1d2b2e';
    ctx.beginPath();
    ctx.arc(250, 316, 20, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = PALETTE.teal;
    ctx.beginPath();
    ctx.moveTo(228, 356);
    ctx.lineTo(272, 356);
    ctx.lineTo(288, 470);
    ctx.lineTo(212, 470);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#e8b98a';
    ctx.fillRect(222, 360, 10, 66);
    ctx.fillRect(268, 360, 10, 66);
    ctx.fillStyle = '#3a2a1a';
    ctx.fillRect(214, 470, 72, 10);
  }

  function drawKeeper() {
    // Pak Raden behind the counter: white shirt, sarong, grey moustache, warm smile.
    ctx.fillStyle = '#e8e0cc';
    ctx.beginPath();
    ctx.moveTo(1120, 380);
    ctx.lineTo(1200, 380);
    ctx.lineTo(1215, 470);
    ctx.lineTo(1105, 470);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#7a4a3a';
    ctx.fillRect(1105, 470, 110, 12);
    ctx.fillStyle = '#e8b98a';
    ctx.beginPath();
    ctx.arc(1160, 340, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d8d0c0';
    ctx.beginPath();
    ctx.arc(1160, 322, 24, Math.PI, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#d8d0c0';
    ctx.fillRect(1148, 356, 24, 8);
    ctx.fillStyle = '#241a20';
    ctx.beginPath();
    ctx.arc(1152, 338, 3, 0, Math.PI * 2);
    ctx.arc(1168, 338, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#241a20';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(1160, 352, 8, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }

  function drawHotspotRings(state) {
    const pulse = 0.55 + 0.35 * Math.sin(state.elapsed * 4);
    for (const h of HOTSPOTS) {
      const hovered = state.hover === h.id;
      ctx.strokeStyle = hovered ? PALETTE.gold : `rgba(242, 181, 68, ${pulse})`;
      ctx.lineWidth = hovered ? 4 : 3;
      ctx.setLineDash([10, 6]);
      roundRect(ctx, h.x - 6, h.y - 6, h.w + 12, h.h + 12, 14);
      ctx.stroke();
      ctx.setLineDash([]);
      if (hovered) {
        ctx.fillStyle = 'rgba(20, 12, 24, 0.9)';
        const label = h.label;
        ctx.font = `16px ${FONT_UI}`;
        const w = ctx.measureText(label).width + 24;
        roundRect(ctx, h.x + h.w / 2 - w / 2, h.y - 34, w, 26, 8);
        ctx.fill();
        text(label, h.x + h.w / 2, h.y - 16, 16, PALETTE.cream, 'center', FONT_UI);
      }
    }
    if (state.hover === 'keeper') {
      ctx.strokeStyle = PALETTE.gold;
      ctx.lineWidth = 4;
      ctx.setLineDash([10, 6]);
      roundRect(ctx, 1100, 296, 126, 180, 16);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(20, 12, 24, 0.9)';
      roundRect(ctx, 1096, 262, 134, 26, 8);
      ctx.fill();
      text('Pak Raden', 1163, 280, 16, PALETTE.cream, 'center', FONT_UI);
    }
  }

  function drawDialogue(state) {
    if (!state.dialogue) return;
    ctx.fillStyle = PALETTE.dialogueBg;
    roundRect(ctx, 180, 586, 920, 62, 10);
    ctx.fill();
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 2;
    roundRect(ctx, 180, 586, 920, 62, 10);
    ctx.stroke();
    text(state.dialogue.speaker, 204, 612, 15, PALETTE.gold, 'left', FONT_UI);
    text(state.dialogue.text, 204, 636, 19, PALETTE.cream, 'left', FONT);
  }

  function drawInventory(state, items) {
    ctx.fillStyle = PALETTE.inventoryBg;
    roundRect(ctx, 180, 656, 920, 52, 10);
    ctx.fill();
    text('INVENTORY', 204, 688, 14, PALETTE.gold, 'left', FONT_UI);
    const slots = [
      { x: 320, item: items[0] },
      { x: 445, item: items[1] },
      { x: 570, item: items[2] },
    ];
    for (const slot of slots) {
      ctx.strokeStyle = 'rgba(247, 234, 208, 0.4)';
      ctx.lineWidth = 2;
      roundRect(ctx, slot.x, 664, 112, 36, 6);
      ctx.stroke();
      if (slot.item) {
        if (slot.item.id === 'key') {
          ctx.strokeStyle = PALETTE.gold;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(slot.x + 18, 682, 8, 0, Math.PI * 2);
          ctx.moveTo(slot.x + 26, 682);
          ctx.lineTo(slot.x + 48, 682);
          ctx.moveTo(slot.x + 42, 682);
          ctx.lineTo(slot.x + 42, 690);
          ctx.moveTo(slot.x + 48, 682);
          ctx.lineTo(slot.x + 48, 690);
          ctx.stroke();
          text('Key', slot.x + 56, 688, 14, PALETTE.cream, 'left', FONT_UI);
        } else if (slot.item.id === 'beans') {
          ctx.fillStyle = '#4a2f1d';
          for (let i = 0; i < 3; i++) {
            ctx.beginPath();
            ctx.ellipse(slot.x + 14 + i * 12, 682, 7, 9, 0.3, 0, Math.PI * 2);
            ctx.fill();
          }
          text('Beans', slot.x + 56, 688, 14, PALETTE.cream, 'left', FONT_UI);
        } else if (slot.item.id === 'cup') {
          ctx.fillStyle = PALETTE.cream;
          ctx.fillRect(slot.x + 12, 672, 22, 18);
          ctx.fillStyle = '#4a2f1d';
          ctx.fillRect(slot.x + 14, 674, 18, 6);
          text('Last Cup', slot.x + 56, 688, 14, PALETTE.cream, 'left', FONT_UI);
        }
      }
    }
    text(`Score ${state.score}`, 1010, 688, 15, PALETTE.cream, 'right', FONT_UI);
  }

  function drawScene(state, items) {
    drawSky(state);
    drawStall(state);
    drawPhoto();
    drawTin();
    drawKettle(state);
    drawRadio();
    drawCat();
    drawMaya();
    drawKeeper();
    drawHotspotRings(state);
    drawDialogue(state);
    drawInventory(state, items);
  }

  function drawTitle(state, items) {
    drawSky(state);
    drawStall(state);
    drawPhoto();
    drawTin();
    drawKettle(state);
    drawRadio();
    drawCat();
    drawMaya();
    drawKeeper();
    ctx.fillStyle = 'rgba(20, 12, 24, 0.55)';
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    text('WARUNG SENJA', 640, 300, 84, PALETTE.cream, 'center', FONT);
    text('— The Last Cup —', 640, 350, 30, PALETTE.gold, 'center', FONT);
    text('A point-and-click mystery in one small coffee stall, at dusk.', 640, 400, 22, PALETTE.cream, 'center', FONT);
    text('Click the kettle, the radio, the photo — find the key, brew the cup.', 640, 436, 19, 'rgba(247,234,208,0.85)', 'center', FONT);
    const pulse = 0.6 + 0.4 * Math.sin(state.elapsed * 3);
    ctx.fillStyle = `rgba(242, 181, 68, ${pulse})`;
    roundRect(ctx, 520, 480, 240, 56, 12);
    ctx.fill();
    text('CLICK TO BEGIN', 640, 516, 22, PALETTE.ink, 'center', FONT_UI);
  }

  function drawEnd(state, items) {
    drawScene(state, items);
    ctx.fillStyle = 'rgba(20, 12, 24, 0.72)';
    ctx.fillRect(0, 0, FIELD.width, FIELD.height);
    ctx.fillStyle = 'rgba(20, 12, 24, 0.85)';
    roundRect(ctx, 280, 230, 720, 250, 16);
    ctx.fill();
    ctx.strokeStyle = PALETTE.gold;
    ctx.lineWidth = 2;
    roundRect(ctx, 280, 230, 720, 250, 16);
    ctx.stroke();
    text('The Last Cup is served', 640, 300, 56, PALETTE.cream, 'center', FONT);
    text('Warung Senja stays open — and so does the story.', 640, 352, 24, PALETTE.gold, 'center', FONT);
    text(`Score ${state.score}  ·  4 steps, one stall, one evening`, 640, 400, 20, PALETTE.cream, 'center', FONT_UI);
    text('Click to play again', 640, 452, 18, 'rgba(247,234,208,0.8)', 'center', FONT_UI);
  }

  function draw(state, screen, items) {
    resize();
    ctx.save();
    ctx.setTransform(view.scale, 0, 0, view.scale, view.x, view.y);
    ctx.fillStyle = '#11141b';
    ctx.fillRect(-view.x / view.scale, -view.y / view.scale, FIELD.width + 200, FIELD.height + 200);
    if (screen === SCREEN_TITLE) drawTitle(state, items);
    else if (screen === SCREEN_END) drawEnd(state, items);
    else drawScene(state, items);
    ctx.restore();
  }

  return { draw, resize };
}
