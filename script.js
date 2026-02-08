const navSlide = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    burger.addEventListener('click', (e) => {
        // Prevent redirection when clicking burger
        e.stopPropagation();

        // Toggle Nav
        nav.classList.toggle('nav-active');

        // Animate Links
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });

        // Burger Animation
        burger.classList.toggle('toggle');
    });
}

navSlide();

// Redirect to Instagram on any click
document.body.addEventListener('click', (e) => {
    // Optional: Allow navigation links to work if needed, but user said "hamma joyini bossa" (anywhere pressed).
    // I will exclude the burger menu/nav if they want to use it, but "hamma joyini" implies a simple landing page behavior.
    // Let's redirect unless it's the burger menu which I handled above with stopPropagation.
    window.location.href = "https://www.instagram.com/theplovuz?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";
});
