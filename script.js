const openbtn = document.getElementById("clickButton");

const sounds = [
    document.getElementById("sound1"),
    document.getElementById("sound2"),
    document.getElementById("sound3"),
];

let SoundIndex = 1;

function movebutton() {
    const maxX = window.innerWidth - openbtn.offsetWidth;
    const maxY = window.innerHeight - openbtn.offsetHeight;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    openbtn.style.position = "absolute";
    openbtn.style.left = randomX + "px";
    openbtn.style.top = randomY + "px";
}

openbtn.addEventListener("click", function() {
    sounds[SoundIndex].play();
    SoundIndex++;
    if (SoundIndex >= sounds.length) {
        SoundIndex = 0;
    }
    movebutton();

});