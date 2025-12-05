function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * 300 + 'px';
    heart.style.top = '100px';
    heart.style.animationDelay = Math.random() * 0.5 + 's';
    heart.style.animationDuration = (Math.random() * 2 + 2) + 's';
    document.querySelector('.container').appendChild(heart);
    
    setTimeout(() => {
        heart.remove();
    }, 3000);
}

function openEnvelope() {
    const envelope = document.getElementById('envelope');
    envelope.classList.add('open');
    
    // Create multiple hearts
    for (let i = 0; i < 15; i++) {
        setTimeout(() => {
            createHeart();
        }, i * 100);
    }
}

function closeEnvelope() {
    const envelope = document.getElementById('envelope');
    envelope.classList.remove('open');
}

// Click on envelope to open
document.getElementById('envelope').addEventListener('click', function(e) {
    if (!e.target.closest('button') && !this.classList.contains('open')) {
        openEnvelope();
    }
});