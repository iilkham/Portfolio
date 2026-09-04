document.addEventListener("DOMContentLoaded", () => {
    
    const burger = document.getElementById("burger");
    const navMenu = document.getElementById("navMenu");
    const navLinks = document.querySelectorAll(".nav-menu a");

    burger.addEventListener("click", () => {
        navMenu.classList.toggle("active");
        burger.classList.toggle("active");
    });

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            burger.classList.remove("active");
        });
    });

    const modal = document.getElementById("imageModal");
    const modalImg = document.getElementById("modalImage");
    const closeModal = document.querySelector(".close-modal");
    const prevBtn = document.querySelector(".modal-prev");
    const nextBtn = document.querySelector(".modal-next");
    const currentSlideEl = document.getElementById("currentSlide");
    const totalSlidesEl = document.getElementById("totalSlides");
    const modalDots = document.getElementById("modalDots");

    let currentImages = [];
    let currentIndex = 0;

    document.querySelectorAll(".demo-btn[data-images]").forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            const imagesString = btn.getAttribute("data-images");
            currentImages = imagesString.split(",").map(img => img.trim());
            currentIndex = 0;
            updateModal();
            modal.classList.add("active");
            document.body.style.overflow = "hidden";
        });
    });

    function updateModal() {
        modalImg.src = currentImages[currentIndex];
        currentSlideEl.textContent = currentIndex + 1;
        totalSlidesEl.textContent = currentImages.length;
        
        modalDots.innerHTML = "";
        currentImages.forEach((_, index) => {
            const dot = document.createElement("div");
            dot.classList.add("dot");
            if (index === currentIndex) dot.classList.add("active");
            dot.addEventListener("click", () => {
                currentIndex = index;
                updateModal();
            });
            modalDots.appendChild(dot);
        });
    }

    function closeModalFunc() {
        modal.classList.remove("active");
        document.body.style.overflow = "auto";
    }

    closeModal.addEventListener("click", closeModalFunc);
    
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModalFunc();
    });

    prevBtn.addEventListener("click", () => {
        currentIndex = (currentIndex === 0) ? currentImages.length - 1 : currentIndex - 1;
        updateModal();
    });

    nextBtn.addEventListener("click", () => {
        currentIndex = (currentIndex === currentImages.length - 1) ? 0 : currentIndex + 1;
        updateModal();
    });

    document.addEventListener("keydown", (e) => {
        if (!modal.classList.contains("active")) return;
        if (e.key === "Escape") closeModalFunc();
        if (e.key === "ArrowLeft") prevBtn.click();
        if (e.key === "ArrowRight") nextBtn.click();
    });

    document.querySelectorAll('.skill-card, .project-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--x', `${x}px`);
            card.style.setProperty('--y', `${y}px`);
        });
    });
});