        // Sticky Header Effect
        window.addEventListener('scroll', () => {
            const header = document.getElementById('header');
            if (window.scrollY > 50) {
                header.style.padding = '5px 0';
                header.style.boxShadow = '0 5px 15px rgba(0,0,0,0.1)';
            } else {
                header.style.padding = '0';
                header.style.boxShadow = '0 4px 6px rgba(0,0,0,0.05)';
            }
        });

        // Simple Hero Slider Logic
        let currentSlide = 0;
        const slides = document.querySelectorAll('.slide');
        const slider = document.getElementById('slider');
        const dots = document.querySelectorAll('.dot');
        const content2 = document.getElementById('slide2-content');

        function changeSlide(index) {
            currentSlide = index;
            slider.style.transform = `translateX(-${currentSlide * 100}%)`;
            
            // Update dots
            dots.forEach(dot => dot.classList.remove('active'));
            dots[currentSlide].classList.add('active');

            // Trigger animation on slide 2 content
            if(currentSlide === 1) {
                setTimeout(() => {
                    content2.style.display = 'block';
                    content2.style.animation = 'fadeIn 1s ease forwards';
                }, 300);
            }
        }

        // Auto slide
        setInterval(() => {
            let nextSlide = currentSlide === 0 ? 1 : 0;
            changeSlide(nextSlide);
        }, 6000);