
// ===============================
// MOBILE NAVIGATION
// ===============================

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.nav');

if (menuButton && navigation) {

    menuButton.addEventListener('click', () => {

        const isOpen = navigation.classList.toggle('open');

        menuButton.setAttribute('aria-expanded', isOpen);

        menuButton.textContent = isOpen ? '✕' : '☰';

    });

}

// Close menu after clicking navigation link

const navLinks = document.querySelectorAll('.nav a');

navLinks.forEach(link => {

    link.addEventListener('click', () => {

        navigation?.classList.remove('open');

        menuButton?.setAttribute('aria-expanded', 'false');

        if (menuButton) {
            menuButton.textContent = '☰';
        }

    });

});

// Close menu with Escape key

document.addEventListener('keydown', event => {

    if (event.key === 'Escape' && navigation) {

        navigation.classList.remove('open');

        menuButton?.setAttribute('aria-expanded', 'false');

        if (menuButton) {
            menuButton.textContent = '☰';
        }

    }

});


// ===============================
// AUTOMATIC COPYRIGHT YEAR
// ===============================

document.querySelectorAll('.year').forEach(element => {

    element.textContent = new Date().getFullYear();

});


// ===============================
// CONTACT FORM
// ===============================

const contactForm = document.querySelector('#contactForm');

if (contactForm) {

    contactForm.addEventListener('submit', event => {

        event.preventDefault();

        const name = document.querySelector('#name').value.trim();

        const email = document.querySelector('#email').value.trim();

        const userMessage = document.querySelector('#message').value.trim();

        const formMessage = document.querySelector('#formMessage');

        if (!name || !email || !userMessage) {

            formMessage.textContent = 'Please fill in all fields.';

            return;

        }

        formMessage.textContent =
            `Thank you, ${name}! Your form has been validated successfully.`;

        contactForm.reset();

    });

}


// ===============================
// ACTIVE NAVIGATION LINK
// ===============================

const pageSections = document.querySelectorAll('section[id]');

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
