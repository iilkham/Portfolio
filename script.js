const burger = document.getElementById('burger');
const navMenu = document.getElementById('navMenu');

burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        burger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-card, .project-card, .contact-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-menu a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = 'var(--accent)';
        }
    });
});

const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const closeModal = document.querySelector('.close-modal');
const prevBtn = document.querySelector('.modal-prev');
const nextBtn = document.querySelector('.modal-next');
const currentSlideEl = document.getElementById('currentSlide');
const totalSlidesEl = document.getElementById('totalSlides');
const dotsContainer = document.getElementById('modalDots');
const demoButtons = document.querySelectorAll('.demo-btn');

let currentImages = [];
let currentIndex = 0;

function openModal(images) {
    currentImages = images;
    currentIndex = 0;
    updateModal();
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function updateModal() {
    modalImage.src = currentImages[currentIndex];
    currentSlideEl.textContent = currentIndex + 1;
    totalSlidesEl.textContent = currentImages.length;

    dotsContainer.innerHTML = '';
    currentImages.forEach((_, i) => {
        const dot = document.createElement('button');
        dot.className = 'modal-dot' + (i === currentIndex ? ' active' : '');
        dot.addEventListener('click', () => {
            currentIndex = i;
            updateModal();
        });
        dotsContainer.appendChild(dot);
    });

    prevBtn.style.display = currentImages.length > 1 ? 'flex' : 'none';
    nextBtn.style.display = currentImages.length > 1 ? 'flex' : 'none';
}

function closeModal_fn() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function showNext() {
    currentIndex = (currentIndex + 1) % currentImages.length;
    updateModal();
}

function showPrev() {
    currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
    updateModal();
}

// 👇 ИСПРАВЛЕННЫЙ БЛОК 👇
demoButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const imagesAttr = btn.getAttribute('data-images');
        
        // Блокируем переход по ссылке ТОЛЬКО если это кнопка с галереей
        if (imagesAttr) {
            e.preventDefault();
            const images = imagesAttr.split(',').map(s => s.trim()).filter(s => s);
            if (images.length > 0) {
                openModal(images);
            }
        }
        // Если data-images нет, e.preventDefault() не вызывается, 
        // и браузер спокойно переходит по ссылке из href
    });
});

closeModal.addEventListener('click', closeModal_fn);
prevBtn.addEventListener('click', showPrev);
nextBtn.addEventListener('click', showNext);

modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal_fn();
});

document.addEventListener('keydown', (e) => {
    if (modal.style.display !== 'block') return;
    if (e.key === 'Escape') closeModal_fn();
    if (e.key === 'ArrowRight') showNext();
    if (e.key === 'ArrowLeft') showPrev();
});