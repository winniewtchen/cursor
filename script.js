document.addEventListener('DOMContentLoaded', function() {
    const mainCard = document.getElementById('mainCard');
    let isFlipped = false;

    // Card flipping functionality
    mainCard.addEventListener('click', function() {
        isFlipped = !isFlipped;
        if (isFlipped) {
            mainCard.classList.add('flipped');
        } else {
            mainCard.classList.remove('flipped');
        }
    });

    // Add hover effects for better UX
    mainCard.addEventListener('mouseenter', function() {
        mainCard.style.transform = isFlipped ? 'rotateY(180deg) scale(1.05)' : 'scale(1.05)';
    });

    mainCard.addEventListener('mouseleave', function() {
        mainCard.style.transform = isFlipped ? 'rotateY(180deg)' : 'scale(1)';
    });

    // Navigation dots functionality (for future card switching)
    const navigationDots = document.querySelectorAll('.absolute.left-\\[103px\\], .absolute.left-\\[471px\\]');
    
    navigationDots.forEach((dot, index) => {
        dot.addEventListener('click', function() {
            // Reset card to front
            isFlipped = false;
            mainCard.classList.remove('flipped');
            mainCard.style.transform = 'scale(1)';
            
            // Add visual feedback for navigation
            dot.style.transform = 'scale(0.9)';
            setTimeout(() => {
                dot.style.transform = 'scale(1)';
            }, 150);
            
            console.log(`Navigated to card ${index + 1}`);
        });
    });

    // Plus button functionality
    const plusButtons = document.querySelectorAll('.absolute.left-\\[118px\\], .absolute.left-\\[486px\\]');
    
    plusButtons.forEach((button, index) => {
        button.addEventListener('click', function() {
            // Add visual feedback
            button.style.transform = 'scale(0.9)';
            setTimeout(() => {
                button.style.transform = 'scale(1)';
            }, 150);
            
            console.log(`Plus button ${index + 1} clicked`);
        });
    });

    // Add keyboard support
    document.addEventListener('keydown', function(event) {
        switch(event.key) {
            case ' ':
            case 'Enter':
                event.preventDefault();
                mainCard.click();
                break;
            case 'ArrowLeft':
                event.preventDefault();
                navigationDots[0].click();
                break;
            case 'ArrowRight':
                event.preventDefault();
                navigationDots[1].click();
                break;
        }
    });

    // Add touch support for mobile devices
    let touchStartX = 0;
    let touchEndX = 0;

    mainCard.addEventListener('touchstart', function(event) {
        touchStartX = event.changedTouches[0].screenX;
    });

    mainCard.addEventListener('touchend', function(event) {
        touchEndX = event.changedTouches[0].screenX;
        handleSwipe();
    });

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;
        
        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - flip card
                mainCard.click();
            } else {
                // Swipe right - flip card back
                mainCard.click();
            }
        }
    }

    // Add loading animation
    setTimeout(() => {
        mainCard.style.opacity = '1';
        mainCard.style.transform = 'scale(1)';
    }, 100);
});
