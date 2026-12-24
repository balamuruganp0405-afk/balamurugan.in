/* ==========================================
   0. CANONICAL HOST FALLBACK GUARD (www -> apex)
   ========================================== */
if (typeof window !== 'undefined' && window.location && window.location.hostname === 'www.balamurugan.in') {
  window.location.replace('https://balamurugan.in' + window.location.pathname + window.location.search + window.location.hash);
}

/* ==========================================
   1. PRELOADER (Runs immediately to prevent blocking)
   ========================================== */
(function() {
  const preloader = document.querySelector('.loader-overlay');
  if (preloader) {
    const hideLoader = () => {
      preloader.style.opacity = '0';
      setTimeout(() => {
        preloader.style.display = 'none';
        document.body.classList.add('page-loaded');
      }, 500);
    };

    if (document.readyState === 'interactive' || document.readyState === 'complete') {
      hideLoader();
    } else {
      document.addEventListener('DOMContentLoaded', hideLoader);
    }

    // Fallback: hide loader if loading takes too long
    setTimeout(hideLoader, 2000);
  }
})();

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================
     BLOG ARTICLE SIDEBAR
     ========================================== */
  const blogArticleHeader = document.querySelector('.article-header');
  const blogSidebar = document.querySelector('.sidebar-wrap');

  if (blogArticleHeader && blogSidebar) {
    blogSidebar.innerHTML = `
      <div class="sidebar-widget sidebar-ad-widget">
        <ins class="adsbygoogle"
          style="display:block"
          data-ad-client="ca-pub-3745046282057564"
          data-ad-slot="9995922432"
          data-ad-format="auto"
          data-full-width-responsive="true"></ins>
      </div>
      <div class="sidebar-widget">
        <div class="sidebar-author">
          <img src="Balamurugan.P.png" alt="Balamurugan P, digital marketing consultant and SEO specialist" class="sidebar-author-img" width="120" height="120">
          <h3><a href="about.html">Balamurugan P</a></h3>
          <div class="sidebar-author-role">Digital Marketing Consultant</div>
          <p>Helping businesses grow search visibility, generate qualified leads, and improve website performance.</p>
        </div>
      </div>
      <div class="sidebar-widget sidebar-cta">
        <h4 class="sidebar-widget-title">Free Website Audit</h4>
        <p>Get a free comprehensive SEO &amp; performance audit for your website. Identify tracking issues, speed bottlenecks, and ranking opportunities.</p>
        <a href="contact.html" class="btn btn-primary sidebar-cta-button">Request Your Free Audit</a>
      </div>
      <div class="sidebar-widget">
        <h4 class="sidebar-widget-title">Our Services</h4>
        <ul class="sidebar-services-list">
          <li><a href="seo-services.html">Search Engine Optimization (SEO)</a></li>
          <li><a href="seo-freelancer-chennai.html">SEO Freelancer in Chennai</a></li>
          <li><a href="google-ads-services.html">Google Ads / PPC Management</a></li>
          <li><a href="meta-ads-services.html">Meta Ads Campaigns</a></li>
          <li><a href="web-design-services.html">Website Design &amp; Development</a></li>
          <li><a href="services.html">View All Services</a></li>
        </ul>
      </div>
      <div class="sidebar-widget">
        <h4 class="sidebar-widget-title">Recent Blogs</h4>
        <ol class="sidebar-recent-list">
          <li><a class="sidebar-recent-link" href="seo-competitor-analysis.html"><img class="sidebar-recent-thumb" src="SEO Competitor Analysis.png" alt="" width="68" height="54" loading="lazy" decoding="async"><span>SEO Competitor Analysis in 2027: How to Analyze Competitors and Outrank Them on Google</span></a></li>
          <li><a class="sidebar-recent-link" href="google-search-console-guide.html"><img class="sidebar-recent-thumb" src="blog_google-search-console-guide.jpg" alt="" width="68" height="54" loading="lazy" decoding="async"><span>Google Search Console Guide: How to Improve Website Performance in 2027</span></a></li>
          <li><a class="sidebar-recent-link" href="local-keyword-research.html"><img class="sidebar-recent-thumb" src="blog_local-keyword-research.jpg" alt="" width="68" height="54" loading="lazy" decoding="async"><span>Local Keyword Research in 2027: How to Find Location Based Keywords for SEO</span></a></li>
          <li><a class="sidebar-recent-link" href="website-speed-optimization.html"><img class="sidebar-recent-thumb" src="blog_website-speed-optimization.jpg" alt="" width="68" height="54" loading="lazy" decoding="async"><span>Website Speed Optimization in 2027: How to Improve Page Loading Time</span></a></li>
          <li><a class="sidebar-recent-link" href="google-algorithm-updates.html"><img class="sidebar-recent-thumb" src="blog_google-algorithm-updates.jpg" alt="" width="68" height="54" loading="lazy" decoding="async"><span>Google Algorithm Updates: How They Affect Website Rankings</span></a></li>
          <li><a class="sidebar-recent-link" href="seo-content-writing-guide.html"><img class="sidebar-recent-thumb" src="blog_seo-content-writing-guide.jpg" alt="" width="68" height="54" loading="lazy" decoding="async"><span>SEO Content Writing: How to Create Content That Ranks on Google</span></a></li>
          <li><a class="sidebar-recent-link" href="how-to-build-high-quality-backlinks.html"><img class="sidebar-recent-thumb" src="blog_how-to-build-high-quality-backlinks.jpg" alt="" width="68" height="54" loading="lazy" decoding="async"><span>How to Build High Quality Backlinks for SEO: 15 Effective Strategies for 2027</span></a></li>
          <li><a class="sidebar-recent-link" href="keyword-cannibalization.html"><img class="sidebar-recent-thumb" src="blog_keyword-cannibalization.jpg" alt="" width="68" height="54" loading="lazy" decoding="async"><span>Keyword Cannibalization: How to Identify and Fix SEO Issues in 2027</span></a></li>
          <li><a class="sidebar-recent-link" href="recover-lost-organic-traffic.html"><img class="sidebar-recent-thumb" src="blog_recover-lost-organic-traffic.jpg" alt="" width="68" height="54" loading="lazy" decoding="async"><span>How to Recover Lost Organic Traffic: A Complete SEO Guide for 2027</span></a></li>
          <li><a class="sidebar-recent-link" href="keyword-research-guide.html"><img class="sidebar-recent-thumb" src="Keyword Research Guide for 2027.png" alt="" width="68" height="54" loading="lazy" decoding="async"><span>Keyword Research Guide for 2027: How to Find Profitable SEO Keywords</span></a></li>
        </ol>
      </div>`;

    if (!document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js/adsbygoogle.js"]')) {
      const adsenseScript = document.createElement('script');
      adsenseScript.async = true;
      adsenseScript.setAttribute('crossorigin', 'anonymous');
      adsenseScript.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3745046282057564';
      document.head.appendChild(adsenseScript);
    }

    (window.adsbygoogle = window.adsbygoogle || []).push({});
  }

  /* ==========================================
     2. DARK/LIGHT MODE TOGGLER (Permanently locked to dark mode)
     ========================================== */
  document.documentElement.setAttribute('data-theme', 'dark');

  /* ==========================================
     3. STICKY NAVBAR & ACTIVE NAV LINKS
     ========================================== */
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  // Cache section positions to avoid layout thrashing / forced reflow
  let sectionPositions = [];
  function cacheSectionPositions() {
    sectionPositions = [];
    sections.forEach(current => {
      sectionPositions.push({
        top: current.offsetTop - 120,
        height: current.offsetHeight,
        id: current.getAttribute('id')
      });
    });
  }

  // Calculate positions
  cacheSectionPositions();
  window.addEventListener('resize', cacheSectionPositions);
  window.addEventListener('load', cacheSectionPositions);
  setTimeout(cacheSectionPositions, 1000); // Fallback

  if (navbar) {
    window.addEventListener('scroll', () => {
      // Sticky Class
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }

      // Scroll Active Link highlighter using cached geometry to prevent forced reflow
      let scrollY = window.scrollY || window.pageYOffset;
      sectionPositions.forEach(pos => {
        if (scrollY > pos.top && scrollY <= pos.top + pos.height) {
          navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${pos.id}` || link.getAttribute('href') === `index.html#${pos.id}`) {
              link.classList.add('active');
            }
          });
        }
      });
    }, { passive: true });
  }

  /* ==========================================
     4. MOBILE NAVIGATION DRAWER
     ========================================== */
  const burger = document.querySelector('.burger');
  const navMenu = document.querySelector('.nav-menu');

  if (burger && navMenu) {
    if (!navMenu.id) navMenu.id = 'primary-navigation';
    burger.setAttribute('aria-controls', navMenu.id);
    burger.setAttribute('aria-expanded', 'false');

    // Provide a mobile CTA button inside the drawer when desktop CTA is hidden
    if (document.querySelector('.nav-btn-desktop') && !navMenu.querySelector('.mobile-nav-cta-item')) {
      const ctaLi = document.createElement('li');
      ctaLi.className = 'mobile-nav-cta-item';
      const ctaLink = document.createElement('a');
      ctaLink.href = 'contact.html';
      ctaLink.className = 'btn btn-primary';
      ctaLink.textContent = 'Free Consultation';
      ctaLi.appendChild(ctaLink);
      navMenu.appendChild(ctaLi);
    }

    const setMenuOpen = (open) => {
      navMenu.classList.toggle('open', open);
      burger.classList.toggle('toggle', open);
      document.body.classList.toggle('nav-open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    burger.addEventListener('click', (e) => {
      e.stopPropagation();
      setMenuOpen(!navMenu.classList.contains('open'));
    });

    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => setMenuOpen(false));
    });

    document.addEventListener('click', (e) => {
      if (navMenu.classList.contains('open') && !navMenu.contains(e.target) && !burger.contains(e.target)) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        setMenuOpen(false);
        burger.focus();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 991 && navMenu.classList.contains('open')) {
        setMenuOpen(false);
      }
    });
  }

  /* ==========================================
     5. HERO ANIMATED TYPING EFFECT
     ========================================== */
  const typedSpan = document.querySelector('.typed-text');
  if (typedSpan) {
    const toTypeArray = JSON.parse(typedSpan.getAttribute('data-words') || '[]');
    const typingDelay = 100;
    const erasingDelay = 60;
    const newLetterDelay = 2000;
    let charIndex = 0;
    let arrayIndex = 0;

    function type() {
      if (charIndex < toTypeArray[arrayIndex].length) {
        typedSpan.textContent += toTypeArray[arrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
      } else {
        setTimeout(erase, newLetterDelay);
      }
    }

    function erase() {
      if (charIndex > 0) {
        typedSpan.textContent = toTypeArray[arrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
      } else {
        arrayIndex++;
        if (arrayIndex >= toTypeArray.length) arrayIndex = 0;
        setTimeout(type, typingDelay + 500);
      }
    }

    if (toTypeArray.length) {
      setTimeout(type, 1000);
    }
  }

  /* ==========================================
     6. SCROLL REVEAL ANIMATIONS
     ========================================== */
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  
  if ('IntersectionObserver' in window && reveals.length > 0) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.01,
      rootMargin: "0px 0px -50px 0px"
    });

    reveals.forEach(el => revealObserver.observe(el));
  } else {
    // Fallback if observer not supported
    reveals.forEach(el => el.classList.add('active'));
  }

  /* ==========================================
     7. ANIMATED STATS COUNTERS
     ========================================== */
  const counters = document.querySelectorAll('.counter');
  
  if ('IntersectionObserver' in window && counters.length > 0) {
    let countTriggered = false;

    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countTriggered) {
          countTriggered = true;
          startCounters();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    // Observe the stats section
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
      counterObserver.observe(statsSection);
    }

    function startCounters() {
      counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const duration = 2000; // 2 seconds
        const stepTime = Math.max(Math.floor(duration / target), 15);
        let start = 0;

        const timer = setInterval(() => {
          start += Math.ceil(target / (duration / stepTime));
          if (start >= target) {
            counter.textContent = target;
            clearInterval(timer);
          } else {
            counter.textContent = start;
          }
        }, stepTime);
      });
    }
  } else {
    // Fallback: fill targets immediately
    counters.forEach(counter => {
      counter.textContent = counter.getAttribute('data-target');
    });
  }

  /* ==========================================
     8. ANIMATED SKILL BARS (ABOUT PAGE)
     ========================================== */
  const skillSection = document.querySelector('.skills-grid');
  const skillBars = document.querySelectorAll('.skill-progress-bar');

  if ('IntersectionObserver' in window && skillSection && skillBars.length > 0) {
    const skillObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          skillBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width + '%';
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    skillObserver.observe(skillSection);
  } else if (skillBars.length > 0) {
    // Fallback
    skillBars.forEach(bar => {
      bar.style.width = bar.getAttribute('data-width') + '%';
    });
  }

  /* ==========================================
     9. PORTFOLIO TABS FILTER (HOME PAGE)
     ========================================== */
  function toggleFilterCard(card, show, hideTransform) {
    if (card._filterTimer) {
      clearTimeout(card._filterTimer);
      card._filterTimer = null;
    }
    if (show) {
      card.style.display = 'flex';
      card._filterTimer = setTimeout(() => {
        card.style.opacity = '1';
        card.style.transform = 'translateY(0) scale(1)';
      }, 30);
    } else {
      card.style.opacity = '0';
      card.style.transform = hideTransform;
      card._filterTimer = setTimeout(() => {
        card.style.display = 'none';
      }, 300);
    }
  }

  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  if (filterBtns.length > 0 && portfolioCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        // Remove active class from other buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        portfolioCards.forEach(card => {
          const category = card.getAttribute('data-category');
          toggleFilterCard(card, filter === 'all' || category === filter, 'scale(0.8)');
        });
      });
    });
  }

  /* ==========================================
     10. BLOG SEARCH & FILTER (BLOG PAGE)
     ========================================== */
  const blogSearch = document.getElementById('blog-search');
  const blogFilterBtns = document.querySelectorAll('.blog-filter-btn');
  const blogGrid = document.querySelector('.blogs-brief-grid');
  const blogCards = document.querySelectorAll('.blog-card');

  if (blogCards.length > 0) {
    // Automatically sort blog cards in descending date order (newest first)
    if (blogGrid) {
      const cardArray = Array.from(blogCards);
      cardArray.sort((a, b) => {
        const parseCardDate = (el) => {
          const span = el.querySelector('.blog-meta span');
          if (!span) return 0;
          const text = span.textContent.trim();
          const d = Date.parse(text);
          return isNaN(d) ? 0 : d;
        };
        return parseCardDate(b) - parseCardDate(a);
      });
      cardArray.forEach(card => blogGrid.appendChild(card));
    }

    let currentCategory = 'all';
    let searchQuery = '';

    function filterBlogPosts() {
      const allCards = document.querySelectorAll('.blog-card');
      allCards.forEach(card => {
        const category = card.getAttribute('data-category');
        const title = card.querySelector('h3').textContent.toLowerCase();
        const desc = card.querySelector('p').textContent.toLowerCase();
        const matchesCategory = currentCategory === 'all' || category === currentCategory;
        const matchesSearch = title.includes(searchQuery) || desc.includes(searchQuery);

        toggleFilterCard(card, matchesCategory && matchesSearch, 'translateY(20px) scale(0.95)');
      });
    }

    if (blogSearch) {
      blogSearch.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        filterBlogPosts();
      });
    }

    if (blogFilterBtns.length > 0) {
      blogFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          blogFilterBtns.forEach(b => b.classList.remove('active'));
          btn.classList.add('active');
          currentCategory = btn.getAttribute('data-filter');
          filterBlogPosts();
        });
      });
    }
  }

  /* ==========================================
     10B. CLICKABLE BLOG CARDS (SITE-WIDE)
     ========================================== */
  document.addEventListener('click', (e) => {
    const card = e.target.closest('.blog-card');
    if (!card) return;
    if (e.target.closest('a')) return;
    const link = card.querySelector('a.read-more-link');
    if (link && link.href) {
      window.location.href = link.href;
    }
  });

  /* ==========================================
     11. TESTIMONIAL CAROUSEL
     ========================================== */
  const track = document.querySelector('.testimonial-track');
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.dot');
  
  if (track && slides.length > 0 && dots.length > 0) {
    let slideIndex = 0;
    let autoSlideInterval;

    function updateCarousel() {
      const offset = -slideIndex * 100;
      track.style.transform = `translateX(${offset}%)`;
      
      dots.forEach(dot => dot.classList.remove('active'));
      dots[slideIndex].classList.add('active');
    }

    function startAutoSlide() {
      autoSlideInterval = setInterval(() => {
        slideIndex++;
        if (slideIndex >= slides.length) {
          slideIndex = 0;
        }
        updateCarousel();
      }, 5000);
    }

    function stopAutoSlide() {
      clearInterval(autoSlideInterval);
    }

    dots.forEach((dot, index) => {
      dot.addEventListener('click', () => {
        slideIndex = index;
        updateCarousel();
        stopAutoSlide();
        startAutoSlide();
      });
    });

    // Pause on hover
    const carouselWrapper = document.querySelector('.testimonial-carousel');
    if (carouselWrapper) {
      carouselWrapper.addEventListener('mouseenter', stopAutoSlide);
      carouselWrapper.addEventListener('mouseleave', startAutoSlide);
    }

    startAutoSlide();
  }

  /* ==========================================
     12. FAQ ACCORDION
     ========================================== */
  const faqQuestions = document.querySelectorAll('.faq-question');
  
  if (faqQuestions.length > 0) {
    const closeFaqItem = item => {
      const answer = item.querySelector('.faq-answer');
      const trigger = item.querySelector('.faq-question');
      answer.style.maxHeight = answer.scrollHeight + 'px';
      answer.offsetHeight;
      item.classList.remove('active');
      answer.style.maxHeight = '0px';
      if (trigger) trigger.setAttribute('aria-expanded', 'false');
    };

    faqQuestions.forEach(question => {
      question.addEventListener('click', () => {
        const item = question.parentNode;
        const answer = item.querySelector('.faq-answer');
        const isActive = item.classList.contains('active');

        // Close other accordions
        document.querySelectorAll('.faq-item').forEach(el => {
          if (el !== item && el.classList.contains('active')) {
            closeFaqItem(el);
          }
        });

        // Toggle self
        if (isActive) {
          closeFaqItem(item);
        } else {
          item.classList.add('active');
          question.setAttribute('aria-expanded', 'true');
          answer.style.maxHeight = answer.scrollHeight + 'px';
          answer.addEventListener('transitionend', function expandFaqAnswer(event) {
            if (event.propertyName !== 'max-height') return;
            answer.removeEventListener('transitionend', expandFaqAnswer);
            if (item.classList.contains('active')) {
              answer.style.maxHeight = 'none';
            }
          });
        }
      });
    });

    window.addEventListener('resize', () => {
      document.querySelectorAll('.faq-item.active .faq-answer').forEach(ans => {
        ans.style.maxHeight = 'none';
      });
    });
  }

  /* ==========================================
     13. BACK TO TOP BUTTON
     ========================================== */
  const backToTopBtn = document.getElementById('back-to-top');

  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('show');
      } else {
        backToTopBtn.classList.remove('show');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ==========================================
     14. CONTACT FORM SUBMISSION VIA FORMSUBMIT.CO
     ========================================== */
  const contactForm = document.getElementById('contact-form');
  const formEmailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function normalizeWebsiteUrl(value) {
    const trimmed = value.trim();
    if (!trimmed) return '';
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(trimmed)) return trimmed;
    return 'https://' + trimmed;
  }

  function isValidWebsiteUrl(value) {
    if (!value) return true;
    try {
      const parsed = new URL(value);
      return (parsed.protocol === 'https:' || parsed.protocol === 'http:') && parsed.hostname.includes('.');
    } catch (_) {
      return false;
    }
  }

  function setFormStatus(el, message, type) {
    if (!el) return;
    el.textContent = message;
    el.className = 'form-status ' + (type || '');
    el.style.display = message ? 'block' : 'none';
  }

  if (contactForm) {
    // Use inline JS validation when JS is active while keeping HTML5 attributes as no-JS fallback
    contactForm.setAttribute('novalidate', 'novalidate');

    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const statusEl = document.getElementById('form-status');
    const originalBtnText = submitBtn ? submitBtn.textContent : 'Submit Consultation Request';
    const websiteField = document.getElementById('form-website');

    if (websiteField) {
      websiteField.addEventListener('blur', () => {
        if (websiteField.value.trim()) {
          websiteField.value = normalizeWebsiteUrl(websiteField.value);
        }
      });
    }

    // Reset button state if user returns via browser back/forward cache
    window.addEventListener('pageshow', (event) => {
      if (event.persisted && submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    });

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      setFormStatus(statusEl, '', '');

      const nameInput = document.getElementById('form-name');
      const emailInput = document.getElementById('form-email');
      const serviceInput = document.getElementById('form-service');
      const messageInput = document.getElementById('form-message');
      const honeyInput = contactForm.querySelector('input[name="_honey"]');

      // Silently ignore spam bots that fill the hidden honeypot field
      if (honeyInput && honeyInput.value.trim() !== '') {
        contactForm.reset();
        return;
      }

      const name = nameInput ? nameInput.value.trim() : '';
      const email = emailInput ? emailInput.value.trim() : '';
      const service = serviceInput ? serviceInput.value : '';
      const message = messageInput ? messageInput.value.trim() : '';
      const rawWebsite = websiteField ? websiteField.value.trim() : '';
      const website = rawWebsite ? normalizeWebsiteUrl(rawWebsite) : '';

      if (websiteField && website) {
        websiteField.value = website;
      }

      if (!name) {
        setFormStatus(statusEl, 'Please enter your full name.', 'error');
        if (nameInput) nameInput.focus();
        return;
      }
      if (!email || !formEmailRegex.test(email)) {
        setFormStatus(statusEl, 'Please enter a valid email address.', 'error');
        if (emailInput) emailInput.focus();
        return;
      }
      if (website && !isValidWebsiteUrl(website)) {
        setFormStatus(statusEl, 'Please enter a valid website URL (e.g. yourbrand.com).', 'error');
        if (websiteField) websiteField.focus();
        return;
      }
      if (!service) {
        setFormStatus(statusEl, 'Please select the primary service you need.', 'error');
        if (serviceInput) serviceInput.focus();
        return;
      }
      if (!message) {
        setFormStatus(statusEl, 'Please tell me a bit about your project and goals.', 'error');
        if (messageInput) messageInput.focus();
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending Message...';
      }

      // If running locally via file:// protocol where FormSubmit AJAX is disallowed
      if (window.location.protocol === 'file:') {
        setFormStatus(statusEl, 'Local preview mode: form validated! In live production, this sends directly to balamuruganp0405@gmail.com.', 'success');
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
        return;
      }

      const formData = {
        name: name,
        email: email,
        _replyto: email,
        service: service,
        website: website || 'Not provided',
        message: message,
        _subject: 'New Consultation Request | balamurugan.in',
        _template: 'table',
        _captcha: 'false'
      };

      try {
        const response = await fetch('https://formsubmit.co/ajax/balamuruganp0405@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(formData)
        });

        let data = null;
        try {
          data = await response.json();
        } catch (_) {
          data = null;
        }

        const isSuccess = response.ok && data && (data.success === true || data.success === 'true');
        if (isSuccess) {
          setFormStatus(statusEl, 'Message sent! Redirecting...', 'success');
          contactForm.reset();
          window.location.href = 'thank-you.html';
          return;
        }

        const serverMsg = data && data.message ? String(data.message) : '';
        if (/activat/i.test(serverMsg)) {
          setFormStatus(statusEl, 'Form delivery is pending email activation. Please message on WhatsApp (+91 63741 91927) or email support@balamurugan.in while activation is completed.', 'error');
        } else {
          setFormStatus(statusEl, 'Unable to send your message right now. Please try again, email support@balamurugan.in, or chat on WhatsApp (+91 63741 91927).', 'error');
        }
      } catch (_) {
        setFormStatus(statusEl, 'Network error while sending your message. Please check your connection and try again, or chat on WhatsApp (+91 63741 91927).', 'error');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  }

  /* ==========================================
     15. NEWSLETTER FORM SUBMISSION VIA FORMSUBMIT.CO
     ========================================== */
  // Handles all footer subscribe forms site-wide using standard POST so FormSubmit
  // can run reCAPTCHA and send _autoresponse confirmation emails to the subscriber.
  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    document.querySelectorAll('.newsletter-form button[type="submit"]').forEach(btn => {
      btn.disabled = false;
      btn.textContent = btn.getAttribute('data-original-label') || 'Subscribe';
    });
  });

  document.addEventListener('submit', (e) => {
    const newsletterForm = e.target.closest('.newsletter-form');
    if (!newsletterForm) return;

    const honeyInput = newsletterForm.querySelector('input[name="_honey"]');
    if (honeyInput && honeyInput.value.trim() !== '') {
      e.preventDefault();
      newsletterForm.reset();
      return;
    }

    const emailInput = newsletterForm.querySelector('input[type="email"]');
    const submitBtn = newsletterForm.querySelector('button[type="submit"], button');
    if (submitBtn && !submitBtn.getAttribute('data-original-label')) {
      submitBtn.setAttribute('data-original-label', submitBtn.textContent.trim() || 'Subscribe');
    }

    let statusEl = newsletterForm.querySelector('.newsletter-status');
    if (!statusEl) {
      statusEl = document.createElement('p');
      statusEl.className = 'newsletter-status';
      statusEl.setAttribute('role', 'status');
      statusEl.setAttribute('aria-live', 'polite');
      newsletterForm.appendChild(statusEl);
    }

    const email = emailInput ? emailInput.value.trim() : '';
    if (!email || !formEmailRegex.test(email)) {
      e.preventDefault();
      statusEl.textContent = 'Please enter a valid email address.';
      statusEl.className = 'newsletter-status error';
      if (emailInput) emailInput.focus();
      return;
    }

    if (window.location.protocol === 'file:') {
      e.preventDefault();
      statusEl.textContent = 'Local preview mode: valid email! On the live site, confirmation is sent to ' + email + '.';
      statusEl.className = 'newsletter-status success';
      newsletterForm.reset();
      return;
    }

    // Allow native POST to FormSubmit so both balamuruganp0405@gmail.com and the
    // subscriber (_autoresponse) receive email after FormSubmit's spam check.
    statusEl.textContent = 'Submitting... please complete the quick verification if prompted.';
    statusEl.className = 'newsletter-status success';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }
  });

  /* ==========================================
     15B. THANK-YOU PAGE SUBSCRIPTION VARIANT
     ========================================== */
  const thankYouBox = document.querySelector('.thankyou-box');
  if (thankYouBox && typeof URLSearchParams !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('type') === 'subscribed') {
      document.title = 'Subscribed Successfully | Balamurugan P';
      const heading = thankYouBox.querySelector('h1');
      const intro = thankYouBox.querySelector('p');
      const nextHeading = thankYouBox.querySelector('.next-steps h3');
      const nextList = thankYouBox.querySelector('.next-steps ul');
      if (heading) heading.textContent = 'Subscribed Successfully!';
      if (intro) intro.textContent = 'Thank you for subscribing! A confirmation email has been sent to your inbox from balamurugan.in.';
      if (nextHeading) nextHeading.textContent = 'What You Will Receive';
      if (nextList) {
        nextList.innerHTML = '<li><strong>SEO Guides</strong>: Actionable checklists and technical SEO tips for 2027.</li>' +
          '<li><strong>Paid Ads Insights</strong>: Google Ads and Meta Ads frameworks to improve lead quality.</li>' +
          '<li><strong>Latest Posts</strong>: Updates whenever a new digital marketing guide is published.</li>';
      }
    }
  }


  /* ==========================================
     16. INTERACTIVE TABLE OF CONTENTS (TOC) CONTROLLER
     ========================================== */
  document.querySelectorAll('.toc-container').forEach(function(toc) {
    let header = toc.querySelector('.toc-header');
    let title = toc.querySelector('.toc-title');

    // If not already enhanced with header wrapper in HTML
    if (!header && title) {
      const headerDiv = document.createElement('div');
      headerDiv.className = 'toc-header';

      const leftDiv = document.createElement('div');
      leftDiv.className = 'toc-header-left';

      const iconSpan = document.createElement('span');
      iconSpan.className = 'toc-icon-badge';
      iconSpan.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M3 13h2v-2H3v2zm0 4h2v-2H3v2zm0-8h2V7H3v2zm4 4h14v-2H7v2zm0 4h14v-2H7v2zM7 7v2h14V7H7z"/></svg>';

      const badge = document.createElement('span');
      badge.className = 'toc-badge';
      badge.textContent = 'Quick Navigation';

      const toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'toc-toggle-btn';
      toggleBtn.setAttribute('aria-label', 'Toggle Table of Contents');
      toggleBtn.innerHTML = '<span>Hide</span><svg viewBox="0 0 24 24"><path d="M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6 1.41-1.41z"/></svg>';

      title.parentNode.insertBefore(headerDiv, title);
      leftDiv.appendChild(iconSpan);
      leftDiv.appendChild(title);
      leftDiv.appendChild(badge);
      headerDiv.appendChild(leftDiv);
      headerDiv.appendChild(toggleBtn);

      toggleBtn.addEventListener('click', function() {
        toc.classList.toggle('collapsed');
        const span = toggleBtn.querySelector('span');
        if (span) {
          span.textContent = toc.classList.contains('collapsed') ? 'Show' : 'Hide';
        }
      });
    } else if (header) {
      const toggleBtn = header.querySelector('.toc-toggle-btn');
      if (toggleBtn) {
        toggleBtn.addEventListener('click', function() {
          toc.classList.toggle('collapsed');
          const span = toggleBtn.querySelector('span');
          if (span) {
            span.textContent = toc.classList.contains('collapsed') ? 'Show' : 'Hide';
          }
        });
      }
    }
  });
});