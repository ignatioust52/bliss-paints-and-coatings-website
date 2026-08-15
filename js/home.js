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

    // Feedback Form Submission (Mock)
    const feedbackForm = document.getElementById('feedback-form');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const formStatus = document.getElementById('form-status');
            formStatus.innerHTML = "<p style='color: green;'>Thank you! Your feedback has been received.</p>";
            feedbackForm.reset();
            setTimeout(() => {
                formStatus.innerHTML = "";
            }, 5000);
        });
    }
});
