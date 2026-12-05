    // Mobile Menu Toggle
    const hamburgerBtn = document.getElementById('hamburgerBtn');
    const mobileDrawer = document.getElementById('mobileDrawer');
    const navbar = document.getElementById('navbar');

    hamburgerBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      hamburgerBtn.classList.toggle('open', isOpen);
      hamburgerBtn.setAttribute('aria-expanded', isOpen);
    });

    // Close mobile drawer when clicking any link
    mobileDrawer.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        hamburgerBtn.classList.remove('open');
        hamburgerBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Scroll Spy for Active Nav Links (Desktop & Mobile)
    const sections = document.querySelectorAll('section[id]');
    const allNavLinks = document.querySelectorAll('.nav-link[data-section]');

    function updateActiveNav() {
      const scrollY = window.scrollY;
      navbar.classList.toggle('scrolled', scrollY > 20);

      let currentSectionId = 'home';
      const offset = 160;

      sections.forEach(section => {
        const top = section.offsetTop - offset;
        const height = section.offsetHeight;
        if (scrollY >= top && scrollY < top + height) {
          currentSectionId = section.getAttribute('id');
        }
      });

      if ((window.innerHeight + scrollY) >= document.body.offsetHeight - 40) {
        currentSectionId = 'contact';
      }

      allNavLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('data-section') === currentSectionId);
      });
    }

    window.addEventListener('scroll', updateActiveNav, { passive: true });
    window.addEventListener('load', updateActiveNav);

    // Demo Form Handler
    document.getElementById('contactForm').addEventListener('submit', function(e) {
      e.preventDefault();
      const fb = document.getElementById('formFeedback');
      fb.style.display = 'block';
    });
  
