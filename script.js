document.addEventListener('DOMContentLoaded', () => {
    // Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start' // Scroll to the top of the element
                });
            }
        });
    });

    // Animate Progress Bars on Scroll
    const skillsSection = document.getElementById('skills');
    const progressBars = document.querySelectorAll('.progress-bar');

    const animateSkills = () => {
        const sectionRect = skillsSection.getBoundingClientRect();
        const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

        // Animate when the top of the section is visible
        if (sectionRect.top <= viewportHeight * 0.75 && sectionRect.bottom >= 0) {
            progressBars.forEach(bar => {
                const progress = bar.style.width; // Ambil nilai dari inline style
                // Set width again to trigger transition if already scrolled past once
                bar.style.width = progress;
            });
            // Hapus event listener jika hanya ingin animasi sekali
            // window.removeEventListener('scroll', animateSkills);
        }
    };

    // Initial check on load
    animateSkills();
    // Add event listener for scroll
    window.addEventListener('scroll', animateSkills);
});