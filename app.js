//Theme Toggle
function initTheme() {
  const btn = document.getElementById('theme-toggle');
  if (!btn) return;
  const stored = localStorage.getItem('theme') || 'light';
  if (stored === 'dark') { document.body.classList.add('dark'); btn.textContent = 'Light'; }
  else { btn.textContent = 'Dark'; }
  btn.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    btn.textContent = isDark ? 'Light' : 'Dark';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}
function initHamburger() {
  const ham = document.getElementById('hamburger');
  const links = document.querySelector('.nav-links');
  if (!ham || !links) return;
  ham.addEventListener('click', () => {
    links.classList.toggle('open');
  });
  // Detail - Close menu when a link is clicked
  links.querySelectorAll('.nav-link').forEach(l => {
    l.addEventListener('click', () => links.classList.remove('open'));
  });
}
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initHamburger();
  initSmoothScroll();
  initTimeline();
});

//Form Validation and Submission
function handleSubmit(){
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    if(!name || !email || !message){
        alert('Please fill in all fields.');
        return;
    }
    alert('Thank you,' + name + ' ' + ' for reaching out, your message has been received');
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('message').value = '';
}

//Dynamic Navigation Injection
function loadNav() {
  const currentPage = window.location.pathname.split('/').pop();
  
  const links = [
    { href: 'home.html', label: 'Home' },
    { href: 'AboutMe.html', label: 'About Me' },
    { href: 'Projects.html', label: 'Projects' },
    { href: 'CaseStudy.html', label: 'Case Study' },
    { href: 'ContactInfo.html', label: 'Contact Info' },
  ];

  const navLinks = links.map(link => {
    const isActive = currentPage === link.href ? 'active' : '';
    return `<a class="nav-link ${isActive}" href="/${link.href}">${link.label}</a>`;
  }).join('');

  document.getElementById('nav-placeholder').innerHTML = `
    <header class="top-nav">
      <a href="/home.html" class="logo">AP</a>
      <nav class="nav-links">
        ${navLinks}
        <button class="nav-toggle" id="theme-toggle">Light</button>
      </nav>
      <button class="hamburger" id="hamburger" aria-label="Menu">
        <span></span><span></span><span></span>
      </button>
    </header>
  `;
}

loadNav();

/* Smooth Scroll Feature */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}




//Hidden feature for timeline details
function initTimeline() {
  document.querySelectorAll('.timeline-toggle').forEach(btn => {
    btn.addEventListener('click', function() {
      const item = this.closest('.timeline-item');
      const details = item.querySelector('.timeline-details');
      details.classList.toggle('hidden');
      item.classList.toggle('active');
      this.textContent = details.classList.contains('hidden') ? '+ Details' : '− Details';
    });
  });
}



