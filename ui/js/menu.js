// Close menu when a menu item is clicked
var menu = document.getElementById('menu');
var closeIcon = document.getElementById('closeIcon');

if (menu && closeIcon) {
    menu.addEventListener('click', function (event) {
        if (event.target instanceof HTMLAnchorElement) {
            closeIcon.checked = false;
        }
    });
}

// Smooth scroll for in-page menu anchor links
document.querySelectorAll('#menu a[href^="#"]').forEach(function (trigger) {
    trigger.addEventListener('click', function (e) {
        var hash = this.getAttribute('href');
        var target = document.querySelector(hash);
        if (!target) return;
        e.preventDefault();
        if (closeIcon) {
            closeIcon.checked = false;
        }
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
});
