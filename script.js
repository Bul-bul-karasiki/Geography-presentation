document.addEventListener('DOMContentLoaded', function() {
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;
    let currentSlide = 0;
    
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const currentSlideElement = document.getElementById('current-slide');
    const totalSlidesElement = document.getElementById('total-slides');
    const indicatorsContainer = document.getElementById('slide-indicators');
    
    // Ініціалізація індикаторів
    for (let i = 0; i < totalSlides; i++) {
        const indicator = document.createElement('div');
        indicator.className = 'indicator';
        if (i === 0) indicator.classList.add('active');
        indicator.dataset.slideIndex = i;
        indicatorsContainer.appendChild(indicator);
    }
    
    const indicators = document.querySelectorAll('.indicator');
    
    // Оновлення індикаторів та кнопок
    function updateControls() {
        currentSlideElement.textContent = currentSlide + 1;
        totalSlidesElement.textContent = totalSlides;
        
        // Оновлення стану кнопок
        prevBtn.disabled = currentSlide === 0;
        nextBtn.disabled = currentSlide === totalSlides - 1;
        
        // Оновлення індикаторів
        indicators.forEach((indicator, index) => {
            if (index === currentSlide) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
    }
    
    // Показ певного слайда
    function showSlide(index) {
        // Перевірка меж
        if (index < 0) index = 0;
        if (index >= totalSlides) index = totalSlides - 1;
        
        // Приховуємо всі слайди
        slides.forEach(slide => {
            slide.classList.remove('active');
        });
        
        // Показуємо поточний слайд
        slides[index].classList.add('active');
        currentSlide = index;
        
        updateControls();
        
        // Прокручуємо контент слайда на початок
        const activeSlideContent = slides[index].querySelector('.slide-content');
        if (activeSlideContent) {
            activeSlideContent.scrollTop = 0;
        }
    }
    
    // Обробники подій для кнопок
    prevBtn.addEventListener('click', () => {
        showSlide(currentSlide - 1);
    });
    
    nextBtn.addEventListener('click', () => {
        showSlide(currentSlide + 1);
    });
    
    // Обробники подій для індикаторів
    indicators.forEach(indicator => {
        indicator.addEventListener('click', () => {
            const slideIndex = parseInt(indicator.dataset.slideIndex);
            showSlide(slideIndex);
        });
    });
    
    // Обробники подій клавіатури
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
            showSlide(currentSlide - 1);
        } else if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') {
            showSlide(currentSlide + 1);
        }
    });
    
    // Swipe для мобільних пристроїв
    let touchStartX = 0;
    let touchEndX = 0;
    
    const slidesContainer = document.querySelector('.slides-container');
    
    slidesContainer.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    
    slidesContainer.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });
    
    function handleSwipe() {
        const swipeThreshold = 30;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Свайп вліво - наступний слайд
                showSlide(currentSlide + 1);
            } else {
                // Свайп вправо - попередній слайд
                showSlide(currentSlide - 1);
            }
        }
    }
    
    // Ініціалізація
    updateControls();
});