const PHRASES = [
    "Te Amo con todo mi ser 💖", 
    "Eres mi sueño hecho realidad ✨", 
    "Mi corazón es tuyo para siempre ❤️", 
    "Te Amo 🌹",
    "Eres mi niña preciosa ❤️",
    "Eres lo mejor que tengo 🌹",
    "¿Quieres ser mi novia? 💖",
    "Tenemos altas y bajas pero seguimos adelante✨",
];

const scene = document.getElementById('scene');
const heartBtn = document.getElementById('heartBtn');
const musicPlayer = document.getElementById('musicPlayer');
const audioPlayer = document.getElementById('audioPlayer');
const playPauseBtn = document.getElementById('playPauseBtn');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');
const currentTimeEl = document.getElementById('currentTime');
const totalTimeEl = document.getElementById('totalTime');

const playIcon = document.getElementById('playIcon');
const pauseIcon = document.getElementById('pauseIcon');

let isProcessing = false;
let firstClick = true;
let isPlaying = false;

function triggerRelease(e) {
    if (e.type === 'keydown' && e.key !== 'Enter' && e.key !== ' ') {
        return;
    }
    e.preventDefault();

    if (isProcessing) return;
    isProcessing = true;

    if (firstClick) {
        activateMusic();
        firstClick = false;
    }

    releasePhrase();

    setTimeout(() => {
        isProcessing = false;
    }, 300);
}

function activateMusic() {
    musicPlayer.classList.add('active');
    audioPlayer.play()
        .then(() => {
            isPlaying = true;
            showPauseIcon();
        })
        .catch(e => {
            console.log('Error al reproducir audio:', e);
        });
}

function showPlayIcon() {
    playIcon.style.display = 'block';
    pauseIcon.style.display = 'none';
}

function showPauseIcon() {
    playIcon.style.display = 'none';
    pauseIcon.style.display = 'block';
}

function togglePlayPause() {
    if (isPlaying) {
        audioPlayer.pause();
        showPlayIcon();
        isPlaying = false;
    } else {
        audioPlayer.play()
            .then(() => {
                showPauseIcon();
                isPlaying = true;
            })
            .catch(e => {
                console.log('Error al reproducir audio:', e);
            });
    }
}

function updateProgress() {
    if (audioPlayer.duration) {
        const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
        progressFill.style.width = progress + '%';

        currentTimeEl.textContent = formatTime(audioPlayer.currentTime);
        totalTimeEl.textContent = formatTime(audioPlayer.duration);
    }
}

function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return mins + ':' + (secs < 10 ? '0' : '') + secs;
}

function seekAudio(e) {
    const rect = progressBar.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newTime = (clickX / rect.width) * audioPlayer.duration;
    audioPlayer.currentTime = newTime;
}

heartBtn.addEventListener('click', triggerRelease);
heartBtn.addEventListener('keydown', triggerRelease);
playPauseBtn.addEventListener('click', togglePlayPause);
progressBar.addEventListener('click', seekAudio);
audioPlayer.addEventListener('timeupdate', updateProgress);
audioPlayer.addEventListener('loadedmetadata', updateProgress);

function releasePhrase() {
    heartBtn.classList.add('clicked');
    setTimeout(() => heartBtn.classList.remove('clicked'), 700);

    createParticlesBurst(); 
    createPhrase();
}

function createPhrase() {
    const phraseText = PHRASES[Math.floor(Math.random() * PHRASES.length)];
    const el = document.createElement('div');
    el.className = 'phrase shooting';
    el.textContent = phraseText;

    const heartRect = heartBtn.getBoundingClientRect();
    const sceneRect = scene.getBoundingClientRect();
    const startX = heartRect.left + heartRect.width / 2 - sceneRect.left;
    const startY = heartRect.top + heartRect.height / 2 - sceneRect.top;

    el.style.left = startX + 'px';
    el.style.top = startY + 'px';

    const angle = rand(0, 360);
    const shootForce = rand(80, 180);
    const shootX = Math.cos(angle * Math.PI / 180) * shootForce;
    const shootY = Math.sin(angle * Math.PI / 180) * shootForce;

    const finalDriftX = rand(-200, 200);
    const finalDriftY = rand(-200, 200);
    const finalX = shootX + finalDriftX;
    const finalY = shootY + finalDriftY;

    const initialRotation = rand(-15, 15);
    const finalRotation = initialRotation + rand(-30, 30);
    const duration = rand(5, 7);

    el.style.setProperty('--shoot-x', shootX + 'px');
    el.style.setProperty('--shoot-y', shootY + 'px');
    el.style.setProperty('--final-x', finalX + 'px');
    el.style.setProperty('--final-y', finalY + 'px');
    el.style.setProperty('--rotation', initialRotation + 'deg');
    el.style.setProperty('--final-rotation', finalRotation + 'deg');
    el.style.setProperty('--duration', duration + 's');

    scene.appendChild(el);
    el.addEventListener('animationend', () => el.remove(), { once: true });
}

function createParticlesBurst() {
    const heartRect = heartBtn.getBoundingClientRect();
    const sceneRect = scene.getBoundingClientRect();
    const centerX = heartRect.left + heartRect.width / 2 - sceneRect.left;
    const centerY = heartRect.top + heartRect.height / 2 - sceneRect.top;

    const particleCount = rand(10, 15);
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle burst';
        particle.style.left = centerX + 'px';
        particle.style.top = centerY + 'px';

        const angle = Math.random() * 360;
        const distance = rand(50, 90);
        const x = Math.cos(angle * Math.PI / 180) * distance;
        const y = Math.sin(angle * Math.PI / 180) * distance;

        particle.style.setProperty('--particle-x', x + 'px');
        particle.style.setProperty('--particle-y', y + 'px');

        scene.appendChild(particle);
        particle.addEventListener('animationend', () => particle.remove(), { once: true });
    }
}


function createShootingStar() {
    const heartRect = heartBtn.getBoundingClientRect();

    if (heartRect.width === 0) {
        return;
    }

    const star = document.createElement('div');
    star.className = 'shooting-star animate';
    
    const sceneRect = scene.getBoundingClientRect();
    const centerX = heartRect.left + heartRect.width / 2 - sceneRect.left;
    const centerY = heartRect.top + heartRect.height / 2 - sceneRect.top;

    let startX, startY;
    const margin = 100; 

    const side = Math.floor(rand(0, 4)); 

    switch (side) {
        case 0: 
            startX = rand(-margin, window.innerWidth + margin);
            startY = -margin;
            break;
        case 1: 
            startX = window.innerWidth + margin;
            startY = rand(-margin, window.innerHeight + margin);
            break;
        case 2: 
            startX = rand(-margin, window.innerWidth + margin);
            startY = window.innerHeight + margin;
            break;
        case 3: 
            startX = -margin;
            startY = rand(-margin, window.innerHeight + margin);
            break;
    }

    const angleRad = Math.atan2(centerY - startY, centerX - startX);
    const angleDeg = angleRad * 180 / Math.PI;

    const travelDistance = Math.max(window.innerWidth, window.innerHeight) * 1.5; 
    const endX = startX + Math.cos(angleRad) * travelDistance;
    const endY = startY + Math.sin(angleRad) * travelDistance;
    
    star.style.setProperty('--start-x', startX + 'px');
    star.style.setProperty('--start-y', startY + 'px');
    star.style.setProperty('--end-x', endX + 'px');
    star.style.setProperty('--end-y', endY + 'px');
    star.style.setProperty('--star-angle', angleDeg + 'deg');
    star.style.setProperty('--star-duration', rand(4, 8) + 's'); 

    scene.appendChild(star);
    star.addEventListener('animationend', () => star.remove(), { once: true });
}

setInterval(createShootingStar, 1000); 

function rand(min, max) { 
    return Math.random() * (max - min) + min; 
}