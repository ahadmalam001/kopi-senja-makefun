// The screenshot scenes behind ?shot=start|play|end|dialogue.
// Each one plays the real rules forward from a fresh world, so every frame is
// what a short game really looks like — never a mock-up. Same seed, same frame.
import { SCREEN_END, SCREEN_PLAY, SCREEN_TITLE } from './world.js';

// Drive the puzzle chain forward by clicking hotspots in order.
function playForward(world, clicks) {
  for (const id of clicks) world.clickHotspot(id);
}

export function stageShot(name, world) {
  world.reset();
  if (name === 'play') {
    world.start();
    playForward(world, ['cat', 'tin']);
    return { screen: SCREEN_PLAY };
  }
  if (name === 'dialogue') {
    world.start();
    playForward(world, ['cat']);
    world.clickHotspot('photo');
    return { screen: SCREEN_PLAY };
  }
  if (name === 'end') {
    world.start();
    playForward(world, ['cat', 'tin', 'kettle']);
    world.clickKeeper(1160, 380);
    return { screen: SCREEN_END };
  }
  // Default: the title screen over the painted stall.
  return { screen: SCREEN_TITLE };
}
