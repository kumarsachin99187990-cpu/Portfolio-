
// Mobile navigation menu
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
        navigation.classList.toggle('open');
    });
}

// Automatically update copyright year
document.querySelectorAll('.year').forEach(el => {
    el.textContent = new Date().getFullYear();
});

// Contact form functionality
const contactForm = document.querySelector('#contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = document.querySelector('#name').value.trim();
        const message = document.querySelector('#formMessage');

        message.textContent =
        `Thank you, ${name}! This demo form is working, but it is not connected to email.`;

        contactForm.reset();
    });
}

// Active navigation link
const pageSections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav a');

if ('IntersectionObserver' in window) {

    const sectionObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                navLinks.forEach(link => {

                    link.classList.toggle(
                        'active',
                        link.getAttribute('href') === '#' + entry.target.id
                    );

                });

            }

        });

    }, {
        rootMargin: '-25% 0px -60% 0px'
    });

    pageSections.forEach(section => {
        sectionObserver.observe(section);
    });
}

// Close mobile menu after clicking a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navigation.classList.remove('open');
    });
});
