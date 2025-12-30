// FADE ANİMASYON
const fades = document.querySelectorAll(".fade");

window.addEventListener("scroll", () => {
    fades.forEach(el => {
        const top = el.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            el.classList.add("show");
        }
    });
});

// MÜZİK
const music = document.getElementById("music");
music.src = "music.mp3.mp3"; // ← sen buraya kendi müziğini koy

let playing = false;

function toggleMusic() {
    if (!playing) {
        music.play();
    } else {
        music.pause();
    }
    playing = !playing;
}
