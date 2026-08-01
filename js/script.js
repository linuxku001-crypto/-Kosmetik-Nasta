// ============================================
// KOSMETIK NASTA - JavaScript
// ============================================

// 1. Toggle menu hamburger untuk tampilan mobile
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });

    // Tutup menu saat link diklik (mobile)
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
        });
    });
}


// 2. Filter Produk di halaman products.html
const filterButtons = document.querySelectorAll('.filter-btn');
const productCards = document.querySelectorAll('.product-card-full');
const noProducts = document.getElementById('noProducts');

if (filterButtons.length > 0) {
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');
            let visibleCount = 0;

            productCards.forEach(card => {
                const category = card.getAttribute('data-category');

                if (filterValue === 'all' || category === filterValue) {
                    card.classList.remove('hide');
                    visibleCount++;
                } else {
                    card.classList.add('hide');
                }
            });

            if (noProducts) {
                noProducts.style.display = visibleCount === 0 ? 'block' : 'none';
            }
        });
    });
}


// 3. Contact Form Submission
const contactForm = document.getElementById('contactForm');
const successMessage = document.getElementById('successMessage');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulasi pengiriman (di dunia nyata, ini akan kirim ke server)
        console.log('Form submitted:', {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        });

        // Tampilkan pesan sukses
        contactForm.style.display = 'none';
        successMessage.classList.add('show');

        // Reset form setelah 3 detik (opsional)
        setTimeout(() => {
            contactForm.reset();
            contactForm.style.display = 'flex';
            successMessage.classList.remove('show');
        }, 5000);
    });
}


// 4. FAQ Accordion
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Tutup semua FAQ
        faqItems.forEach(faq => faq.classList.remove('active'));
        
        // Buka yang diklik (jika belum aktif)
        if (!isActive) {
            item.classList.add('active');
        }
    });
});


// 5. Smooth scroll untuk link anchor
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth' });
        }
    });
});