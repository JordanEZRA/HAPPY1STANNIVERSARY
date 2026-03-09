document.addEventListener("DOMContentLoaded", () => {

    // 🌸 Fade-in effect
    document.body.style.opacity = "0";
    document.body.style.transition = "opacity 1.5s ease-in-out";

    setTimeout(() => {
        document.body.style.opacity = "1";
    }, 100);

    // 🎵 Auto play music after first user interaction
    const music = document.getElementById("bgMusic");

    document.addEventListener("click", function () {
        if (music.paused) {
            music.play();
        }
    }, { once: true });

});