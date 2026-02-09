// 1. Confetti Trigger
setTimeout(() => {
    confetti({
        particleCount: 200,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#ff0a54', '#ff477e', '#ff85a1', '#fbb1b1', '#f6e7e7']
    });
}, 2000);

// 2. Floating Hearts Generator
function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    
    // Pick a random cute icon
    const icons = ['❤', '💗', '🌸', '✨', '☁️'];
    heart.innerHTML = icons[Math.floor(Math.random() * icons.length)];
    
    // Random position and size
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 2 + 3 + 's'; // 3-5 seconds
    heart.style.fontSize = Math.random() * 15 + 15 + 'px';
    
    document.body.appendChild(heart);

    // Remove heart after it floats off screen
    setTimeout(() => {
        heart.remove();
    }, 5000);
}

// Create a heart every 400 milliseconds
setInterval(createHeart, 400);

// 3. Static Sparkle Generator
function generateSparkles() {
    for (let i = 0; i < 30; i++) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.style.top = Math.random() * 100 + 'vh';
        sparkle.style.left = Math.random() * 100 + 'vw';
        sparkle.style.animationDelay = Math.random() * 2 + 's';
        document.body.appendChild(sparkle);
    }
}

// Run sparkles immediately
generateSparkles();