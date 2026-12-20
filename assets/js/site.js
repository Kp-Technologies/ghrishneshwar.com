
var mybutton = document.getElementById("myBtn");

window.onscroll = function () { scrollFunction(); };

function scrollFunction() {
    if (!mybutton) return;
    if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
        mybutton.style.display = "block";
    } else {
        mybutton.style.display = "none";
    }
}

function topFunction() {
    document.body.scrollTop = 0;
    document.documentElement.scrollTop = 0;
}

function sidebar_open() {
    var sidebar = document.getElementById("mySidebar");
    var overlay = document.getElementById("myOverlay");
    if (sidebar) sidebar.style.display = "block";
    if (overlay) overlay.style.display = "block";
    var toggle = document.querySelector(".togglerimg");
    if (toggle) {
        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", "Close navigation menu");
    }
}

function sidebar_close() {
    var sidebar = document.getElementById("mySidebar");
    var overlay = document.getElementById("myOverlay");
    if (sidebar) sidebar.style.display = "none";
    if (overlay) overlay.style.display = "none";
    var toggle = document.querySelector(".togglerimg");
    if (toggle) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation menu");
    }
}

let currentIndex = 0;
var currentGallery = [];


function openModal(image, index) {
    var modalElement = document.getElementById('imageModal');
    var modalImage = document.getElementById('modalImage');
    if (!modalElement || !modalImage || !image) return;

    var gallery = image.closest('.gallery-item');
    currentGallery = gallery ? Array.from(gallery.querySelectorAll('img')) : [image];
    currentIndex = Math.max(0, currentGallery.indexOf(image));
    modalImage.src = image.src;
    modalImage.alt = image.alt;

    if (window.bootstrap && window.bootstrap.Modal) {
        window.bootstrap.Modal.getOrCreateInstance(modalElement).show();
    }
}


function navigate(direction) {
    if (!currentGallery.length) return;
    currentIndex += direction;

    if (currentIndex < 0) {
        currentIndex = currentGallery.length - 1;
    } else if (currentIndex >= currentGallery.length) {
        currentIndex = 0;
    }
    var activeImage = currentGallery[currentIndex];
    var modalImage = document.getElementById('modalImage');
    if (!activeImage || !modalImage) return;
    modalImage.src = activeImage.src;
    modalImage.alt = activeImage.alt;
}

document.addEventListener('keydown', function (event) {
    var modalElement = document.getElementById('imageModal');
    if (!modalElement || !modalElement.classList.contains('show')) return;
    if (event.key === 'ArrowLeft') navigate(-1);
    if (event.key === 'ArrowRight') navigate(1);
});

document.addEventListener('DOMContentLoaded', function () {
    var pagePath = window.location.pathname.toLowerCase();
    var isHomePage = pagePath === '/' || pagePath.endsWith('/index.html');
    var header = document.querySelector('header');
    var navList = document.querySelector('.navLinks .navbar-nav');
    var sharedLinks = [
        ['About Temple', 'index.html#about'],
        ['Puja Services', 'index.html#pujas'],
        ['Temple Timings', 'index.html#timetable']
    ];
    var navIcons = {
        home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m3 10 9-7 9 7M5 9v11h14V9M9 20v-6h6v6"/></svg>',
        temple: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9 12 4l9 5M4 10h16M6 10v8m4-8v8m4-8v8m4-8v8M3 20h18"/></svg>',
        puja: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3c-1.6 2.1-2 3.5-.1 5.2C13.7 6.7 14 5.1 12 3ZM4 13h16l-2.2 5H6.2L4 13Zm-1.5 7h19"/></svg>',
        timings: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
        vip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 20v-1a6 6 0 0 1 12 0v1m-1-5a5 5 0 0 1 7 4v1"/></svg>',
        gallery: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="1.5"/><circle cx="8.5" cy="9" r="1.5"/><path d="m4 18 5-5 3 3 3-4 5 6"/></svg>',
        contact: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2c-3.2-1.3-5.7-3.8-7-7l2-2-2-5Z"/></svg>',
        nearby: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
        hotel: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M4 21V5l8-2 8 2v16M2 21h20M8 7h1m6 0h1M8 11h1m6 0h1M8 15h1m6 0h1M11 21v-3h2v3"/></svg>',
        map: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3zM9 3v15m6-12v15"/></svg>'
    };
    var mobileNavItems = [
        ['home', 'home'],
        ['about temple', 'temple'],
        ['puja services', 'puja'],
        ['temple timings', 'timings'],
        ['vip guests', 'vip'],
        ['photo gallery', 'gallery'],
        ['contact us', 'contact'],
        ['nearby places', 'nearby'],
        ['nearby hotels', 'hotel'],
        ['go to map', 'map']
    ];

    function createNavIcon(name, className) {
        var icon = document.createElement('span');
        icon.className = className;
        icon.setAttribute('aria-hidden', 'true');
        icon.innerHTML = navIcons[name];
        return icon;
    }

    if (navList) {
        var linkIndex = 1;
        sharedLinks.forEach(function (item) {
            var target = item[1].split('#')[1];
            var link = navList.querySelector('a[href="' + item[1] + '"], a[href="#' + target + '"]');
            if (!link) {
                var listItem = document.createElement('li');
                listItem.className = 'nav-item';
                link = document.createElement('a');
                link.className = 'nav-link';
                link.href = isHomePage ? '#' + target : item[1];
                link.textContent = item[0];
                listItem.appendChild(link);
                navList.insertBefore(listItem, navList.children[linkIndex] || null);
                linkIndex += 1;
            }
        });
    }

    var sidebar = document.getElementById('mySidebar');
    if (sidebar) {
        sharedLinks.forEach(function (item) {
            var target = item[1].split('#')[1];
            var link = sidebar.querySelector('a[href="' + item[1] + '"], a[href="#' + target + '"]');
            if (!link) {
                link = document.createElement('a');
                link.href = isHomePage ? '#' + target : item[1];
                link.addEventListener('click', sidebar_close);
                var row = document.createElement('div');
                row.className = 'sidebarlink';
                var label = document.createElement('div');
                label.className = 'sblinktxt';
                var text = document.createElement('p');
                text.textContent = item[0];
                label.appendChild(text);
                row.appendChild(label);
                link.appendChild(row);
                var firstSectionLink = sidebar.querySelector('a[href*="#vipguests"]');
                sidebar.insertBefore(link, firstSectionLink || null);
            }
        });

        sidebar.querySelectorAll('a .sidebarlink').forEach(function (row) {
            var label = row.querySelector('.sblinktxt');
            var text = (label ? label.textContent : row.textContent).toLowerCase().replace(/\s+/g, ' ').trim();
            var matchingItem = mobileNavItems.find(function (item) { return text.indexOf(item[0]) !== -1; });
            if (!matchingItem) return;
            var currentIcon = row.querySelector('.sblinkicon');
            if (currentIcon) currentIcon.remove();
            row.insertBefore(createNavIcon(matchingItem[1], 'sblinkicon nav-icon'), row.firstChild);
        });
    }

    var mobileToggle = document.querySelector('.togglerimg');
    if (mobileToggle) {
        mobileToggle.setAttribute('aria-label', 'Open navigation menu');
        mobileToggle.setAttribute('aria-expanded', 'false');
    }

    if (!isHomePage && header && !document.querySelector('.breadcrumbs')) {
        var breadcrumb = document.createElement('nav');
        breadcrumb.className = 'breadcrumbs';
        breadcrumb.setAttribute('aria-label', 'Breadcrumb');
        breadcrumb.innerHTML = '<ol><li><a href="index.html">Home</a></li><li aria-current="page">' +
            document.title.replace(/</g, '&lt;').replace(/>/g, '&gt;') + '</li></ol>';
        header.insertAdjacentElement('afterend', breadcrumb);
        var pageIntro = document.createElement('div');
        pageIntro.className = 'page-intro';
        var pageHeading = document.createElement('h1');
        pageHeading.textContent = document.title;
        pageIntro.appendChild(pageHeading);
        breadcrumb.insertAdjacentElement('afterend', pageIntro);
    }

    document.querySelectorAll('.heading h5').forEach(function (heading) {
        var semanticHeading = document.createElement('h2');
        semanticHeading.className = heading.className;
        semanticHeading.textContent = heading.textContent;
        heading.replaceWith(semanticHeading);
    });

    var vipGallery = document.querySelector('#vipguests .carousel-inner');
    if (vipGallery) {
        vipGallery.classList.add('gallery-item');
        vipGallery.querySelectorAll('img').forEach(function (image) {
            image.setAttribute('role', 'button');
            image.setAttribute('tabindex', '0');
            image.setAttribute('aria-label', 'View photo: ' + image.alt);
            image.addEventListener('click', function () { openModal(image); });
            image.addEventListener('keydown', function (event) {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    openModal(image);
                }
            });
        });
    }

    if (!document.querySelector('.site-footer')) {
        var footer = document.createElement('footer');
        footer.className = 'site-footer';
        footer.innerHTML =
            '<div class="footer-inner">' +
                '<div class="footer-identity"><img src="assets/images/logo.png" alt="" width="58" height="42" loading="lazy">' +
                    '<p class="footer-title">Grishneshwar Jyotirlinga Temple</p><p>घृष्णेश्वर ज्योतिर्लिंग मंदिर<br>Ellora (Verul), Maharashtra</p></div>' +
                '<nav aria-label="Footer navigation"><h2>Explore</h2>' +
                    '<a href="index.html#about">About Temple</a><a href="index.html#pujas">Puja Services</a>' +
                    '<a href="index.html#timetable">Temple Timings</a><a href="index.html#photogallery">Photo Gallery</a>' +
                    '<a href="nearby-places.html">Nearby Places</a><a href="nearby-hotels.html">Nearby Hotels</a></nav>' +
                '<div class="footer-contact"><h2>Contact</h2><p>Sanjay Dadarao Vaidya<br>Priest · Trustee of Grishneshwar Mandir Devasthan Trust</p>' +
                    '<a href="tel:+919422714345">9422714345</a><a href="tel:+919405962552">9405962552</a>' +
                    '<a href="https://goo.gl/maps/UTtsijDsNJFG1Jv78" target="_blank" rel="noopener noreferrer">Temple directions</a></div>' +
            '</div><p class="footer-copyright">© <span class="copyright-year"></span> Grishneshwar Jyotirlinga Temple, Ellora</p>';
        document.body.appendChild(footer);
    }

    var copyrightYear = document.querySelector('#copyrightYear, .copyright-year');
    if (copyrightYear) copyrightYear.textContent = new Date().getFullYear();
});