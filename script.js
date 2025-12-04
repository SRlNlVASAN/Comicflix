document.addEventListener('DOMContentLoaded', () => {
    // Select all slider containers (the rows of comics)
    const sliderContainers = document.querySelectorAll('.slider-container');

    sliderContainers.forEach(container => {
        const wrapper = container.querySelector('.comics-wrapper');
        const leftArrow = container.querySelector('.slider-arrow.left');
        const rightArrow = container.querySelector('.slider-arrow.right');

        // Function to handle the horizontal scroll
        const scrollStep = 300; // Amount to scroll in pixels (adjust as needed)

        leftArrow.addEventListener('click', () => {
            // Scroll wrapper to the left by scrollStep
            wrapper.scrollBy({
                left: -scrollStep,
                behavior: 'smooth'
            });
        });

        rightArrow.addEventListener('click', () => {
            // Scroll wrapper to the right by scrollStep
            wrapper.scrollBy({
                left: scrollStep,
                behavior: 'smooth'
            });
        });

        // Optional: Hide arrows if scroll not possible (for a more refined Netflix feel)
        wrapper.addEventListener('scroll', () => {
            // Check if at the beginning (hide left arrow)
            if (wrapper.scrollLeft === 0) {
                leftArrow.style.opacity = '0';
            } else {
                leftArrow.style.opacity = '1';
            }

            // Check if at the end (hide right arrow)
            // Note: The scrollWidth and clientWidth comparison has tolerance added
            if (wrapper.scrollLeft + wrapper.clientWidth >= wrapper.scrollWidth - 1) {
                rightArrow.style.opacity = '0';
            } else {
                rightArrow.style.opacity = '1';
            }
        });

        // Initial check to hide the left arrow when the page loads
        if (wrapper.scrollLeft === 0) {
            leftArrow.style.opacity = '0';
        }
    });

    // Simple Alert for button clicks (replace with actual comic reader logic later)
    document.querySelectorAll('.overlay-btn, .banner-actions button').forEach(button => {
        button.addEventListener('click', (e) => {
            let action = e.currentTarget.textContent.trim() || e.currentTarget.querySelector('i').className.split('-').pop();
            alert(`You clicked: ${action}. Starting the comic experience! 💥`);
        });
    });

    // Optional: Add header shrinking effect on scroll
    const header = document.querySelector('.main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.padding = '0.5rem 3rem';
            header.style.backgroundColor = 'rgba(0, 0, 0, 0.95)';
        } else {
            header.style.padding = '1rem 3rem';
            header.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
        }
    });
});