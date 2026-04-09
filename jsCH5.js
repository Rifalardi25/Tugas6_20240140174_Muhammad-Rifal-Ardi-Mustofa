// Pastikan ID pada HTML sesuai dengan variabel di bawah ini
const video = document.getElementById("video");
const audio = document.getElementById("audio");
const gambar = document.getElementById("gambar");

video.addEventListener("click", function() {
    alert("ini video Oasis");
});

audio.addEventListener("click", function() {
    alert("ini Audio Oasis");
});

gambar.addEventListener("click", function() {
    alert("ini gambar Oasis");
});