// Smooth scrolling for table of contents
document.addEventListener('DOMContentLoaded', function () {
    const tocLinks = document.querySelectorAll('.toc-link');
    const sections = document.querySelectorAll('.section');

    // Handle TOC link clicks
    tocLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);

            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Update active TOC link on scroll
    function updateActiveTocLink() {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;

            if (window.pageYOffset >= sectionTop - 150) {
                current = section.getAttribute('id');
            }
        });

        tocLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    }

    // Throttle scroll events for better performance
    let ticking = false;
    function onScroll() {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateActiveTocLink();
                ticking = false;
            });
            ticking = true;
        }
    }

    window.addEventListener('scroll', onScroll);

    // Initialize active link
    updateActiveTocLink();

    // Add keyboard navigation for TOC
    tocLinks.forEach((link, index) => {
        link.addEventListener('keydown', function (e) {
            if (e.key === 'ArrowDown' && index < tocLinks.length - 1) {
                e.preventDefault();
                tocLinks[index + 1].focus();
            } else if (e.key === 'ArrowUp' && index > 0) {
                e.preventDefault();
                tocLinks[index - 1].focus();
            }
        });
    });
});

// Add loading animation for better UX
window.addEventListener('load', function () {
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.3s ease';

    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Add print styles optimization
if (window.matchMedia) {
    const mediaQuery = window.matchMedia('print');
    mediaQuery.addListener(function (mq) {
        if (mq.matches) {
            // Optimize for printing
            document.body.style.fontSize = '12px';
            document.body.style.lineHeight = '1.4';
        }
    });
}
