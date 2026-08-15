document.addEventListener('DOMContentLoaded', () => {
    // Typing Animation
    const typingElement = document.querySelector('.typing-text');
    if (typingElement) {
        const phrases = [
            "Paint Production",
            "Professional Painting",
            "Construction & Site Management",
            "Painting Training",
            "Quality Paint Solutions"
        ];
        
        let phraseIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let delay = 100;

        function type() {
            const currentPhrase = phrases[phraseIndex];
            
            if (isDeleting) {
                typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
                charIndex--;
                delay = 50;
            } else {
                typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
                charIndex++;
                delay = 100;
            }

            if (!isDeleting && charIndex === currentPhrase.length) {
                isDeleting = true;
                delay = 2000; // Pause at end of word
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                delay = 500; // Pause before typing new word
            }

            setTimeout(type, delay);
        }

        setTimeout(type, 1000);
    }

    // Hero Background Rotation
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        const bgImages = [
            'assets/hero/hero1.jpg',
            'assets/hero/hero2.jpg',
            'assets/hero/hero3.jpg'
        ];
        let currentBgIndex = 0;

        setInterval(() => {
            currentBgIndex = (currentBgIndex + 1) % bgImages.length;
            heroSection.style.backgroundImage = `linear-gradient(rgba(48, 26, 52, 0.7), rgba(48, 26, 52, 0.7)), url('${bgImages[currentBgIndex]}')`;
        }, 5000); // Change image every 5 seconds
    }

    // Feedback Form Submission (AJAX FormSubmit)
    const feedbackForm = document.getElementById('feedback-form');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formStatus = document.getElementById('form-status');
            const formData = new FormData(feedbackForm);

            formStatus.innerHTML = "<p style='color: #8c808e; font-weight: 600;'>Sending feedback...</p>";

            fetch("https://formsubmit.co/ajax/blisspaintsandcoatings@gmail.com", {
                method: "POST",
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                formStatus.innerHTML = "<p style='color: green; font-weight: 600;'>Thank you! Your feedback has been received.</p>";
                feedbackForm.reset();
                setTimeout(() => { formStatus.innerHTML = ""; }, 5000);
            })
            .catch(error => {
                formStatus.innerHTML = "<p style='color: red; font-weight: 600;'>Oops! There was a problem sending your feedback.</p>";
            });
        });
    }
});
