// 1. Stars
const starContainer = document.getElementById('star-container');
for (let i = 0; i < 150; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    star.style.left = Math.random() * 100 + '%';
    star.style.top = Math.random() * 100 + '%';
    const size = (Math.random() * 3) + 'px';
    star.style.width = size; star.style.height = size;
    star.style.setProperty('--duration', (Math.random() * 3 + 2) + 's');
    starContainer.appendChild(star);
}

// 2. Countdown
const targetDate = new Date("Jan 21, 2026 09:00:00").getTime();
setInterval(() => {
    const now = new Date().getTime();
    const diff = targetDate - now;
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);
    document.getElementById("countdown-timer").innerHTML = `${d}d ${h}h ${m}m ${s}s left`;
}, 1000);