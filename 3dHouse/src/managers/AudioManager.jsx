/* eslint-disable react-refresh/only-export-components */
import { useEffect } from 'react';

const audioMap = {
  creak: new Audio('/sounds/doors/Creaking-door-distance.mp3'),
  slam: new Audio('/sounds/doors/loud-door-slam.mp3'),
  alarm: new Audio('/sounds/alarmClock/generic-alarm-clock.mp3'),
  footsteps1: new Audio('/sounds/footsteps/concrete-footsteps-fast.mp3'),
  footsteps2: new Audio('/sounds/footsteps/footsteps-concrete-echo-talking.mp3'),
  footsteps3: new Audio('/sounds/footsteps/footsteps-on-tile-31653.mp3'),
  footsteps4: new Audio('/sounds/footsteps/footsteps-stairs-fast-90220.mp3'),
  footsteps5: new Audio('/sounds/footsteps/indoor-footsteps-6385.mp3'),
  footsteps6: new Audio('/sounds/footsteps/loud-walking-on-carpet-99860.mp3'),
  dontLook: new Audio('/sounds/voices/dont-look-behind-you-(use-run).mp3'),
  wakeUp: new Audio('/sounds/voice/female-voice-whispering-wake-up-66605.mp3'),
  hey: new Audio('/sounds/voice/hey-36263.mp3'),
  humming: new Audio('/sounds/voice/humming-sound-268134.mp3'),
  musicbox: new Audio('/sounds/voice/musicboxhumming-34747.mp3'),
  whispering: new Audio('/sounds/voice/whispering-inaudible.mp3'),
  boyHey: new Audio('/sounds/voice/young-boy-saying-hey-clearly-81561.mp3'),
};

let unlocked = false;

export function playSound(name, options = {}) {
  if (!unlocked) return;
  const sound = audioMap[name];
  if (!sound) return;

  sound.loop = options.loop ?? false;
  sound.volume = options.volume ?? 0.3;
  sound.currentTime = 0;
  sound.play().catch(console.warn);
}

export default function AudioManager() {
  useEffect(() => {
    const unlock = () => {
      unlocked = true;
      window.removeEventListener('click', unlock);
    };

    window.addEventListener('click', unlock);

    return () => {
      Object.values(audioMap).forEach((audio) => audio.pause());
    };
  }, []);

  return null;
}
