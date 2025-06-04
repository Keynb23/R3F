

export function playSound(name, volume = 0.5) {
    const audio = new Audio(`/sounds/${name}.mp3`);
    audio.volume = volume;
    audio.play();
}