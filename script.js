function openLetter() {
    const envelope = document.getElementById('envelope');
    const modal = document.getElementById('letterModal');

    // 1. Open the envelope flap
    envelope.classList.add('open');

    // 2. Show the separate letter box after a short delay
    setTimeout(() => {
        modal.classList.add('show');
    }, 600);
}

function closeLetter(event) {
    // Prevent clicking through the button to the envelope
    event.stopPropagation();
    
    const envelope = document.getElementById('envelope');
    const modal = document.getElementById('letterModal');

    // 1. Hide the letter box
    modal.classList.remove('show');

    // 2. Close the envelope flap after the box disappears
    setTimeout(() => {
        envelope.classList.remove('open');
    }, 400);
}

// Background Animation
function createFloatingHeart() {
    const bg = document.getElementById('bg');
    if (!bg) return;
    const heart = document.createElement('div');
    heart.className = 'heart-particle';
    const size = Math.random() * 15 + 10;
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = '-50px';
    heart.style.opacity = Math.random() * 0.4 + 0.2;
    bg.appendChild(heart);
    const duration = Math.random() * 3 + 4;
    heart.animate([{ transform: `translateY(0) rotate(0deg)` }, { transform: `translateY(110vh) rotate(${Math.random() * 360}deg)` }], { duration: duration * 1000 });
    setTimeout(() => heart.remove(), duration * 1000);
}
setInterval(createFloatingHeart, 800);