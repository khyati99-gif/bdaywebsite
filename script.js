/* --- NAVIGATION --- */
function startAdventure() {
    window.location.href = "level1.html";
}

/* --- MUSIC CONTROL --- */
let musicPlaying = false;

function toggleMusic() {
    const music = document.getElementById("bg-music");
    if (!musicPlaying) {
        music.play();
        musicPlaying = true;
    } else {
        music.pause();
        musicPlaying = false;
    }
}