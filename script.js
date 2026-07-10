// Menambahkan efek scroll yang halus untuk link navbar
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Form submission handler sederhana
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        alert('Terima kasih! Pesan Anda telah terkirim.');
        this.reset();
    });
}

// === WALKING CHARACTER ===
(function() {
    const wrapper = document.getElementById('walkingChar');
    if (!wrapper) return;

    const char = wrapper.querySelector('.pixel-char');
    let posX = -80;
    let direction = 1; // 1 = kanan, -1 = kiri
    const speed = 1.8;

    function walk() {
        posX += speed * direction;
        wrapper.style.left = posX + 'px';

        // Flip karakter sesuai arah jalan
        if (char) {
            char.style.transform = direction === -1 ? 'scaleX(-1)' : 'scaleX(1)';
        }

        const maxX = window.innerWidth + 20;
        if (posX > maxX) {
            direction = -1;
        } else if (posX < -80) {
            direction = 1;
        }

        requestAnimationFrame(walk);
    }

    walk();
})();