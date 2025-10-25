// player
const player = new Tone.Player({
    url: "assets/harp.wav",
    loop: true,
    autostart: true,
}).toDestination();

// pitch shift effect
const pitchShift = new Tone.PitchShift({
    pitch: 2,
}).toDestination();

// filter effect
const filter = new Tone.Filter("G5").toDestination();
player.fan(pitchShift,filter);

// vibrato effect
const vibrato = new Tone.Vibrato({
    frequency: 5,
    depth: 0.1,
}).toDestination();
player.connect(vibrato);

const playButton = document.getElementById("play-button");
playButton.addEventListener("click", () => {
    if (player.state === "started") {
        player.stop();
        playButton.textContent = "play";
    } else {
        player.start();
        playButton.textContent = "stop";
    }
});

// map values based on range
function map(value, inMin, inMax, outMin, outMax) {
    return (value - inMin) * (outMax - outMin) / (inMax - inMin) + outMin;
}

// restrict values
function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}

// html elements
const web = document.getElementById("web");
const spider = document.getElementById("spider");

// mouse events
web.addEventListener("mousemove", (event) => {
    const rect = web.getBoundingClientRect();
    const x = clamp(event.clientX - rect.left, 0, rect.width);
    const y = clamp(event.clientY - rect.top, 0, rect.height);

    // spider position
    spider.style.left = `${x}px`;
    spider.style.top = `${y}px`;

    // pitch shift based on x position
    const pitchValue = map(x, 0, rect.width, -12, 12);
    pitchShift.pitch = pitchValue;

    // filter frequency based on y position
    const filterFreq = map(y, 0, rect.height, 20000, 100);
    filter.frequency.value = filterFreq;

    // vibrato depth and frequency based on x position
    const vibratoDepth = map(x, 0, rect.width, 0, 0.5);
    const vibratoFreq = map(x, 0, rect.width, 0.1, 8);
    vibrato.depth.value = vibratoDepth;
    vibrato.frequency.value = vibratoFreq;

});

// start sound based on mouse click
web.addEventListener("mousedown", () => {
    // restarts sequence
    player.start(); 
});

// stop sound on mouse release
web.addEventListener("mouseup", () => {
    player.stop(); 
});

