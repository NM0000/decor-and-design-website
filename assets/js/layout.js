// Shared parts for every page: nav, hero slideshow, brand bar, footer.
// Pages mark where they go with #site-nav, .hero[data-title], #brand-bar, #site-footer.
const LOGO = '<img class="logo" src="assets/img/logo.png" alt="Decor &amp; Design" width="132" height="72">';
const LOGO_WHITE = '<img class="logo" src="assets/img/logo-white.png" alt="Decor &amp; Design" width="132" height="72">';

const NAV = [['index.html', 'Home'], ['about.html', 'About'], ['projects.html', 'Projects'], ['services.html', 'Services'], ['contact.html', 'Contact']];
const SOCIAL = `<a href="${SITE.facebook}" aria-label="Facebook" target="_blank" rel="noopener"><i class="bi bi-facebook"></i></a>
  <a href="${SITE.instagram}" aria-label="Instagram" target="_blank" rel="noopener"><i class="bi bi-instagram"></i></a>`;

const page = location.pathname.split('/').pop() || 'index.html';
const current = page === 'project.html' ? 'projects.html' : page; // a single project highlights PROJECTS

const nav = document.getElementById('site-nav');
if (nav) nav.outerHTML = `<nav class="navbar navbar-expand-lg site-nav sticky-top">
  <div class="container">
    <a class="navbar-brand" href="index.html">${LOGO}</a>
    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button>
    <div class="collapse navbar-collapse" id="mainNav"><ul class="navbar-nav ms-auto">
      ${NAV.map(([href, label]) => `<li class="nav-item"><a class="nav-link${href === current ? ' active' : ''}" ${href === current ? 'aria-current="page"' : ''} href="${href}">${label}</a></li>`).join('')}
    </ul></div>
  </div></nav>`;

const hero = document.querySelector('.hero');
if (hero) {
  const title = hero.dataset.title;
  hero.innerHTML = `<div id="heroCarousel" class="carousel slide carousel-fade" data-bs-ride="carousel" data-bs-interval="5000">
    <div class="carousel-indicators">${SITE.heroImages.map((_, i) => `<button type="button" data-bs-target="#heroCarousel" data-bs-slide-to="${i}" ${i ? '' : 'class="active" aria-current="true"'} aria-label="Slide ${i + 1}"></button>`).join('')}</div>
    <div class="carousel-inner">${SITE.heroImages.map((src, i) => `<div class="carousel-item${i ? '' : ' active'}"><img src="${src}" alt="Project photograph ${i + 1}"></div>`).join('')}</div>
    ${title ? `<h1 class="hero-title">${title}</h1>` : ''}
    <button class="carousel-control-prev" type="button" data-bs-target="#heroCarousel" data-bs-slide="prev"><span class="carousel-control-prev-icon" aria-hidden="true"></span><span class="visually-hidden">Previous</span></button>
    <button class="carousel-control-next" type="button" data-bs-target="#heroCarousel" data-bs-slide="next"><span class="carousel-control-next-icon" aria-hidden="true"></span><span class="visually-hidden">Next</span></button>
  </div>`;
}

const brand = document.getElementById('brand-bar');
if (brand) brand.outerHTML = `<div class="brand-bar"><p class="brand-name">Decor &amp; Design</p><div class="social">${SOCIAL}</div></div>`;

const footer = document.getElementById('site-footer');
if (footer) footer.outerHTML = `<footer class="site-footer"><div class="container"><div class="row g-4 align-items-start">
  <div class="col-md-3"><a href="index.html" class="footer-logo">${LOGO_WHITE}</a></div>
  <div class="col-md-4">
    <h2 class="footer-title">Contact</h2>
    <address>${SITE.address.join(' ')}</address>
    <p><a href="${SITE.phoneHref}">${SITE.phone}</a><br><a href="mailto:${SITE.email}">${SITE.email}</a></p>
    <div class="social">${SOCIAL}</div>
  </div>
  <div class="col-md-5"><iframe class="footer-map" src="${SITE.mapEmbed}" title="Office location on Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
  </div>
  <p class="copyright">© ${new Date().getFullYear()} Decor &amp; Design. All rights reserved.</p>
  <button class="to-top" type="button" aria-label="Back to top" onclick="window.scrollTo({top:0,behavior:'smooth'})"><i class="bi bi-arrow-up"></i></button>
</div></footer>`;
