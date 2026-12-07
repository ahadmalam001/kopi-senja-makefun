// The game's rules and state, with no drawing and no browser in it.
// Maya must finish the puzzle chain before the night bus leaves:
//   cat -> brass key -> blue tin (beans) -> kettle (brew) -> serve to Pak Raden.
// Clicking a hotspot out of order answers with a hint, never a dead end.
// An NPC who remembers: Pak Raden's lines change with what Maya has already done.
import { DIALOGUE, HOTSPOTS, PUZZLE_STEPS, STEP_POINTS } from './config.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_END = 'end';

export const EVENT_SERVED = 1;

function hotspotAt(x, y) {
  for (const h of HOTSPOTS) {
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

export function createWorld() {
  const state = {
    screen: SCREEN_TITLE,
    elapsed: 0,
    // Puzzle flags, in chain order.
    hasKey: false,
    hasBeans: false,
    brewed: false,
    served: false,
    stepsDone: 0,
    score: 0,
    // Dialogue currently on screen: { speaker, text } or null.
    dialogue: null,
    // Hotspot id under the mouse, for the hover ring and label.
    hover: null,
    // Steam puffs above the kettle, animated by step().
    steam: [],
    // Last hint shown when a click did nothing new.
    hint: '',
  };

  function say(key) {
    state.dialogue = DIALOGUE[key];
  }

  function completeStep() {
    state.stepsDone += 1;
    state.score = state.stepsDone * STEP_POINTS;
  }

  function reset() {
    state.screen = SCREEN_TITLE;
    state.elapsed = 0;
    state.hasKey = false;
    state.hasBeans = false;
    state.brewed = false;
    state.served = false;
    state.stepsDone = 0;
    state.score = 0;
    state.dialogue = null;
    state.hover = null;
    state.steam = [];
    state.hint = '';
  }

  function start() {
    reset();
    state.screen = SCREEN_PLAY;
    say('intro');
  }

  // One fixed step: steam drifts up, the lamp flickers with elapsed time.
  function step(dt) {
    state.elapsed += dt;
    if (state.brewed && state.steam.length < 14 && Math.random() < dt * 6) {
      state.steam.push({ x: 350 + Math.random() * 30, y: 330, r: 4 + Math.random() * 5, a: 0.7 });
    }
    for (const puff of state.steam) {
      puff.y -= dt * 34;
      puff.a -= dt * 0.45;
    }
    state.steam = state.steam.filter((p) => p.a > 0);
  }

  // Inventory, in the order the strip shows it: key first, beans second.
  function inventory() {
    const items = [];
    if (state.hasKey) items.push({ id: 'key', label: 'Brass Key' });
    if (state.hasBeans) items.push({ id: 'beans', label: 'Coffee Beans' });
    if (state.brewed) items.push({ id: 'cup', label: 'Last Cup' });
    return items;
  }

  // The heart of the game: one click on a hotspot.
  // Returns EVENT_SERVED when the game is won.
  function clickHotspot(id) {
    if (state.screen !== SCREEN_PLAY) return 0;
    if (id === 'cat') {
      if (!state.hasKey) {
        state.hasKey = true;
        completeStep();
        say('cat');
      } else {
        say('cat');
        state.hint = 'The cat is asleep again. It did its job.';
      }
      return 0;
    }
    if (id === 'tin') {
      if (!state.hasKey) {
        say('tinLocked');
        state.hint = 'The blue tin is locked.';
      } else if (!state.hasBeans) {
        state.hasBeans = true;
        completeStep();
        say('tin');
      } else {
        say('tin');
      }
      return 0;
    }
    if (id === 'kettle') {
      if (!state.hasBeans) {
        say('kettleLocked');
        state.hint = 'The kettle needs beans.';
      } else if (!state.brewed) {
        state.brewed = true;
        completeStep();
        say('brew');
      } else {
        say('brew');
      }
      return 0;
    }
    if (id === 'radio') {
      say('radio');
      state.hint = 'The radio only knows old songs and older news.';
      return 0;
    }
    if (id === 'photo') {
      say('photo');
      state.hint = '1978. Nothing in this stall has really changed.';
      return 0;
    }
    return 0;
  }

  // Clicking Pak Raden (behind the counter, right side) serves the cup.
  function clickKeeper(x, y) {
    if (state.screen !== SCREEN_PLAY) return 0;
    if (x >= 1080 && x <= 1240 && y >= 300 && y <= 470) {
      if (!state.brewed) {
        say('intro');
        state.hint = 'Pak Raden waits. “Beans first, Maya.”';
        return 0;
      }
      if (!state.served) {
        state.served = true;
        completeStep();
        say('serve');
        state.screen = SCREEN_END;
        return EVENT_SERVED;
      }
    }
    return 0;
  }

  function click(x, y) {
    const hot = hotspotAt(x, y);
    if (hot) return clickHotspot(hot.id);
    return clickKeeper(x, y);
  }

  function move(x, y) {
    const hot = hotspotAt(x, y);
    state.hover = hot ? hot.id : null;
    if (x >= 1080 && x <= 1240 && y >= 300 && y <= 470) state.hover = 'keeper';
  }

  return { state, reset, start, step, click, clickHotspot, clickKeeper, move, inventory, say };
}
