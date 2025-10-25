			
const buttonStart = document.getElementById("start-button");
// player
const player = new Tone.Player({
    url: "/plucked-harp-descending-sonata_90bpm_G#_minor.wav",
    loop: true,
    autostart: false,    
    }).toDestination();

function startTone() {
    buttonStart.disabled = "true";
	Tone.start().then(() => { 
        console.log("audio is ready"); 
        buttonStart.style.display = "none";
    }).catch((error) => { 
        console.log("audio not ready"); 
        buttonStart.disabled = "false"; 
    });
}



