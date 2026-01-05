

document.addEventListener('DOMContentLoaded', function () {
    const navLinks = document.querySelectorAll('.nav-link, .dropdown-item, .btn-outline-light, .btn-primary');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            // Add click animation class
            this.classList.add('nav-click-animate');
            setTimeout(() => {
                this.classList.remove('nav-click-animate');
            }, 200);

            // Standard active class management for nav-links
            if (this.classList.contains('nav-link') && !this.classList.contains('dropdown-toggle')) {
                document.querySelectorAll('.nav-link').forEach(n => n.classList.remove('active'));
                this.classList.add('active');
            }
        });
    });
});

