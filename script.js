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

// Form Kontak → Kirim ke WhatsApp
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const nama  = this.querySelector('input[type="text"]').value.trim();
        const email = this.querySelector('input[type="email"]').value.trim();
        const pesan = this.querySelector('textarea').value.trim();

        // Nomor WhatsApp tujuan (tanpa + dan spasi)
        const nomorWA = '6283825290201';

        const teks = `Halo Rizqi! Saya menghubungi Anda melalui portofolio.\n\n*Nama:* ${nama}\n*Email:* ${email}\n\n*Pesan:*\n${pesan}`;

        const urlWA = `https://wa.me/${nomorWA}?text=${encodeURIComponent(teks)}`;

        window.open(urlWA, '_blank');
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