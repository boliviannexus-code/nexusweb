document.addEventListener('DOMContentLoaded', function () {
    var links = Array.from(document.querySelectorAll('.header_nav .nav-item'));
    var page = location.pathname.split('/').pop() || 'index.html';
    function setActive() {
        var hash = location.hash || '#inicio';
        var selected = links.find(function (link) {
            var href = link.getAttribute('href');
            return href.charAt(0) === '#' ? page === 'index.html' && href === hash : href === page;
        });
        if (!selected && page === 'index.html') {
            selected = links.find(function (link) { return link.getAttribute('href') === '#inicio'; });
        }
        links.forEach(function (link) {
            var active = link === selected;
            link.classList.toggle('current', active);
            if (active) link.setAttribute('aria-current', link.getAttribute('href').charAt(0) === '#' ? 'location' : 'page');
            else link.removeAttribute('aria-current');
        });
    }
    setActive();
    window.addEventListener('hashchange', setActive);
});
