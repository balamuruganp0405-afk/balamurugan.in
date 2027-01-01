/* ==========================================
   0. CANONICAL HOST FALLBACK GUARD (www -> apex)
   ========================================== */
if (typeof window !== 'undefined' && window.location && window.location.hostname === 'www.balamurugan.in') {
  window.location.replace('https://balamurugan.in' + window.location.pathname + window.location.search + window.location.hash);
}

/* ==========================================
   1. PRELOADER (Non-blocking immediate reveal for fast FCP/LCP)
   ========================================== */
(function() {
  const preloader = document.querySelector('.loader-overlay');
  if (preloader) {
    preloader.style.display = 'none';
  }
  if (document.body) {
    document.body.classList.add('page-loaded');
  } else {
    document.addEventListener('DOMContentLoaded', () => document.body.classList.add('page-loaded'));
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
      <div class="sidebar-widget">
        <div class="sidebar-author">
          <img src="Balamurugan.P.webp" alt="Balamurugan P, freelance SEO consultant in Chennai" class="sidebar-author-img" width="120" height="120" loading="lazy" decoding="async">
          <h3><a href="about.html">Balamurugan P</a></h3>
          <div class="sidebar-author-role">Freelance SEO Consultant, Chennai</div>
          <p>Helping businesses grow qualified organic leads with technical SEO, local SEO, and clear Search Console reporting.</p>
        </div>
      </div>
      <div class="sidebar-widget sidebar-cta">
        <p class="sidebar-widget-title">Free SEO Audit</p>
        <p>Get 5 prioritised SEO findings for your website within 2 working days&mdash;yours to keep, no obligation.</p>
        <a href="free-seo-audit.html" class="btn btn-primary sidebar-cta-button">Get Your Free SEO Audit</a>
      </div>
      <div class="sidebar-widget">
        <p class="sidebar-widget-title">Core SEO Services</p>
        <ul class="sidebar-services-list">
          <li><a href="seo-freelancer-chennai.html">SEO Freelancer in Chennai</a></li>
          <li><a href="seo-services.html">SEO Services in Chennai</a></li>
          <li><a href="local-seo-services-chennai.html">Local SEO Services Chennai</a></li>
          <li><a href="technical-seo-audit-service.html">Technical SEO Audit Service</a></li>
          <li><a href="hire-freelance-seo-consultant.html">Hire SEO Consultant India</a></li>
          <li><a href="ecommerce-seo-services.html">Ecommerce SEO Services</a></li>
          <li><a href="white-label-seo-services.html">White-Label SEO for Agencies</a></li>
          <li><a href="aeo-geo-services.html">AEO &amp; GEO Visibility Audit</a></li>
        </ul>
      </div>
      <div class="sidebar-widget">
        <p class="sidebar-widget-title">Recent Guides</p>
        <ol class="sidebar-recent-list">
          <li><a class="sidebar-recent-link" href="internal-linking-strategy.html"><img class="sidebar-recent-thumb" src="blog_internal-linking-strategy.jpg" alt="" width="68" height="54" loading="lazy" decoding="async"><span>Internal Linking Strategy in 2027: 15 Best Practices for SEO</span></a></li>
          <li><a class="sidebar-recent-link" href="canonical-tags-seo.html"><img class="sidebar-recent-thumb" src="blog_canonical-tags-seo.jpg" alt="" width="68" height="54" loading="lazy" decoding="async"><span>Canonical Tags in 2027: How to Fix Duplicate URL Issues</span></a></li>
          <li><a class="sidebar-recent-link" href="robots-txt-file-seo.html"><img class="sidebar-recent-thumb" src="blog_robots-txt-file-seo.jpg" alt="" width="68" height="54" loading="lazy" decoding="async"><span>Robots.txt File for SEO in 2027: Setup, Rules and Common Mistakes</span></a></li>
          <li><a class="sidebar-recent-link" href="xml-sitemap-optimization.html"><img class="sidebar-recent-thumb" src="blog_xml-sitemap-optimization.jpg" alt="" width="68" height="54" loading="lazy" decoding="async"><span>XML Sitemap Optimization in 2027: Complete Guide to Better Indexing</span></a></li>
          <li><a class="sidebar-recent-link" href="seo-competitor-analysis.html"><img class="sidebar-recent-thumb" src="SEO Competitor Analysis.jpg" alt="" width="68" height="54" loading="lazy" decoding="async"><span>SEO Competitor Analysis in 2027: How to Analyze Competitors and Outrank Them on Google</span></a></li>
          <li><a class="sidebar-recent-link" href="google-search-console-guide.html"><img class="sidebar-recent-thumb" src="blog_google-search-console-guide.jpg" alt="" width="68" height="54" loading="lazy" decoding="async"><span>Google Search Console Guide: How to Improve Website Performance in 2027</span></a></li>
        </ol>
      </div>`;
  }

  /* ==========================================
     2. DARK/LIGHT MODE TOGGLER (Permanently locked to dark mode)
     ========================================== */
  document.documentElement.setAttribute('data-theme', 'dark');

  /* ==========================================
     3. STICKY NAVBAR & ACTIVE NAV LINKS (Zero Forced Reflow)
     ========================================== */
  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    }, { passive: true });
  }

  if ('IntersectionObserver' in window && sections.length > 0 && navLinks.length > 0) {
    const activeObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        if (!id) return;
        navLinks.forEach(link => {
          const href = link.getAttribute('href');
          link.classList.toggle('active', href === `#${id}` || href === `/#${id}` || href === `index.html#${id}`);
        });
      });
    }, { rootMargin: '-35% 0px -55% 0px', threshold: 0 });
    sections.forEach(sec => activeObserver.observe(sec));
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
      ctaLink.href = 'free-seo-audit.html';
      ctaLink.className = 'btn btn-primary';
      ctaLink.textContent = 'Free SEO Audit';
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
     5. HERO ANIMATED TYPING EFFECT (Starts with pre-rendered LCP word)
     ========================================== */
  const typedSpan = document.querySelector('.typed-text');
  if (typedSpan) {
    const toTypeArray = JSON.parse(typedSpan.getAttribute('data-words') || '[]');
    const typingDelay = 100;
    const erasingDelay = 60;
    const newLetterDelay = 2000;
    const initialText = typedSpan.textContent.trim();
    const initialIdx = toTypeArray.indexOf(initialText);
    let arrayIndex = initialIdx >= 0 ? initialIdx : 0;
    let charIndex = initialText ? initialText.length : 0;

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
        setTimeout(type, typingDelay + 400);
      }
    }

    if (toTypeArray.length) {
      setTimeout(initialText ? erase : type, 2200);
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
     7. ANIMATED STATS COUNTERS (Keep final HTML value visible; never flash 0)
     ========================================== */
  const counters = document.querySelectorAll('.counter[data-animate="true"]');
  if ('IntersectionObserver' in window && counters.length > 0) {
    let countTriggered = false;
    const counterObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !countTriggered) {
          countTriggered = true;
          counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            if (!target) return;
            const duration = 900;
            const stepTime = 25;
            let start = Math.max(1, Math.floor(target * 0.6));
            const timer = setInterval(() => {
              start += Math.ceil((target - start) * 0.35);
              if (start >= target) {
                counter.textContent = target;
                clearInterval(timer);
              } else {
                counter.textContent = start;
              }
            }, stepTime);
          });
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    const statsSection = document.querySelector('.stats');
    if (statsSection) counterObserver.observe(statsSection);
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
    const loadMoreBtn = document.getElementById('blog-load-more');
    const isPaginatedBlog = !!loadMoreBtn && !!blogGrid;
    const PAGE_SIZE = 12;
    let visibleLimit = PAGE_SIZE;

    function filterBlogPosts() {
      const allCards = Array.from(document.querySelectorAll('.blog-card'));
      let matched = 0;
      allCards.forEach(card => {
        const category = card.getAttribute('data-category');
        const titleEl = card.querySelector('h3');
        const descEl = card.querySelector('p');
        const title = titleEl ? titleEl.textContent.toLowerCase() : '';
        const desc = descEl ? descEl.textContent.toLowerCase() : '';
        const matchesCategory = currentCategory === 'all' || category === currentCategory;
        const matchesSearch = title.includes(searchQuery) || desc.includes(searchQuery);
        const isMatch = matchesCategory && matchesSearch;
        if (isMatch) matched++;

        const overLimit = isPaginatedBlog && currentCategory === 'all' && !searchQuery && matched > visibleLimit;
        card.classList.toggle('is-hidden-page', overLimit);
        toggleFilterCard(card, isMatch && !overLimit, 'translateY(20px) scale(0.95)');
      });

      if (loadMoreBtn) {
        const remaining = matched - visibleLimit;
        const shouldShow = currentCategory === 'all' && !searchQuery && remaining > 0;
        loadMoreBtn.style.display = shouldShow ? 'inline-flex' : 'none';
        if (shouldShow) {
          loadMoreBtn.textContent = `Show More Guides (${remaining} more)`;
        }
      }
    }

    if (loadMoreBtn) {
      filterBlogPosts();
      loadMoreBtn.addEventListener('click', () => {
        visibleLimit += 18;
        filterBlogPosts();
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
    }, { passive: true });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  /* ==========================================
     14. CONTACT & FREE SEO AUDIT FORM SUBMISSION VIA FORMSUBMIT.CO
     ========================================== */
  const leadForms = document.querySelectorAll('#contact-form, #audit-form');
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

  leadForms.forEach((leadForm) => {
    const isAuditForm = leadForm.id === 'audit-form';
    leadForm.setAttribute('novalidate', 'novalidate');

    const submitBtn = leadForm.querySelector('button[type="submit"]');
    const statusEl = leadForm.querySelector('.form-status') || document.getElementById('form-status');
    const originalBtnText = submitBtn ? submitBtn.textContent : 'Submit Request';
    const websiteField = leadForm.querySelector('[name="website"]');

    if (websiteField) {
      websiteField.addEventListener('blur', () => {
        if (websiteField.value.trim()) {
          websiteField.value = normalizeWebsiteUrl(websiteField.value);
        }
      });
    }

    window.addEventListener('pageshow', (event) => {
      if (event.persisted && submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalBtnText;
      }
    });

    leadForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      setFormStatus(statusEl, '', '');

      const nameInput = leadForm.querySelector('[name="name"]');
      const phoneInput = leadForm.querySelector('[name="phone"]');
      const emailInput = leadForm.querySelector('[name="email"]');
      const serviceInput = leadForm.querySelector('[name="service"]');
      const businessInput = leadForm.querySelector('[name="business_type"]');
      const cityInput = leadForm.querySelector('[name="city"]');
      const budgetInput = leadForm.querySelector('[name="budget_range"]');
      const goalInput = leadForm.querySelector('[name="goal"]');
      const messageInput = leadForm.querySelector('[name="message"]');
      const honeyInput = leadForm.querySelector('input[name="_honey"]');

      if (honeyInput && honeyInput.value.trim() !== '') {
        leadForm.reset();
        return;
      }

      const name = nameInput ? nameInput.value.trim() : '';
      const phone = phoneInput ? phoneInput.value.trim() : '';
      const phoneDigits = phone.replace(/\D/g, '');
      const email = emailInput ? emailInput.value.trim() : '';
      const service = serviceInput ? serviceInput.value : '';
      const businessType = businessInput ? businessInput.value.trim() : '';
      const city = cityInput ? cityInput.value.trim() : '';
      const budget = budgetInput ? budgetInput.value : '';
      const goal = goalInput ? goalInput.value.trim() : '';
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
      if (phoneInput && (phoneDigits.length < 7 || phoneDigits.length > 15)) {
        setFormStatus(statusEl, 'Please enter a valid phone or WhatsApp number.', 'error');
        phoneInput.focus();
        return;
      }
      if (!email || !formEmailRegex.test(email)) {
        setFormStatus(statusEl, 'Please enter a valid email address.', 'error');
        if (emailInput) emailInput.focus();
        return;
      }
      if (isAuditForm && !website) {
        setFormStatus(statusEl, 'Please enter the website URL you want audited.', 'error');
        if (websiteField) websiteField.focus();
        return;
      }
      if (website && !isValidWebsiteUrl(website)) {
        setFormStatus(statusEl, 'Please enter a valid website URL (e.g. yourbrand.com).', 'error');
        if (websiteField) websiteField.focus();
        return;
      }
      if (serviceInput && !service) {
        setFormStatus(statusEl, 'Please select the primary service you need.', 'error');
        serviceInput.focus();
        return;
      }
      if (messageInput && !message) {
        setFormStatus(statusEl, 'Please tell me a bit about your project and goals.', 'error');
        messageInput.focus();
        return;
      }
      if (goalInput && !goal && isAuditForm) {
        setFormStatus(statusEl, 'Please share your main SEO goal or challenge.', 'error');
        goalInput.focus();
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending Request...';
      }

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
        phone: phone || 'Not provided',
        email: email,
        _replyto: email,
        website: website || 'Not provided',
        service: service || (isAuditForm ? 'Free SEO Audit' : 'General Enquiry'),
        business_type: businessType || 'Not provided',
        city: city || 'Not provided',
        budget_range: budget || 'Not specified',
        goal: goal || message || 'Not provided',
        message: message || goal || 'Free SEO Audit request',
        _subject: isAuditForm ? 'New Free SEO Audit Request | balamurugan.in' : 'New Consultation Request | balamurugan.in',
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
          setFormStatus(statusEl, 'Request sent! Redirecting...', 'success');
          leadForm.reset();
          window.location.href = isAuditForm ? 'thank-you.html?type=audit' : 'thank-you.html';
          return;
        }

        const serverMsg = data && data.message ? String(data.message) : '';
        if (/activat/i.test(serverMsg)) {
          setFormStatus(statusEl, 'Form delivery is pending email activation. Please message on WhatsApp (+91 63741 91927) or email support@balamurugan.in.', 'error');
        } else {
          setFormStatus(statusEl, 'Unable to send your message right now. Please email support@balamurugan.in or chat on WhatsApp (+91 63741 91927).', 'error');
        }
      } catch (_) {
        setFormStatus(statusEl, 'Network error while sending your request. Please check your connection or chat on WhatsApp (+91 63741 91927).', 'error');
      } finally {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.textContent = originalBtnText;
        }
      }
    });
  });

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
     15B. THANK-YOU PAGE VARIANTS (?type=subscribed | ?type=audit)
     ========================================== */
  const thankYouBox = document.querySelector('.thankyou-box');
  if (thankYouBox && typeof URLSearchParams !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const tyType = params.get('type');
    const heading = thankYouBox.querySelector('h1');
    const intro = thankYouBox.querySelector('p');
    const nextHeading = thankYouBox.querySelector('.next-steps h3');
    const nextList = thankYouBox.querySelector('.next-steps ul');
    if (tyType === 'subscribed') {
      document.title = 'Subscribed Successfully | Balamurugan P';
      if (heading) heading.textContent = 'Subscribed Successfully!';
      if (intro) intro.textContent = 'Thank you for subscribing! A confirmation email has been sent to your inbox from balamurugan.in.';
      if (nextHeading) nextHeading.textContent = 'What You Will Receive';
      if (nextList) {
        nextList.innerHTML = '<li><strong>SEO Guides</strong>: Actionable checklists and technical SEO tips.</li>' +
          '<li><strong>Paid Ads Insights</strong>: Google Ads and Meta Ads frameworks to improve lead quality.</li>' +
          '<li><strong>Latest Posts</strong>: Updates whenever a new digital marketing guide is published.</li>';
      }
    } else if (tyType === 'audit') {
      document.title = 'Free SEO Audit Requested | Balamurugan P';
      if (heading) heading.textContent = 'Free SEO Audit Request Received!';
      if (intro) intro.textContent = 'Thank you. Your website is in the queue for 5 prioritised SEO findings—delivered within 2 working days, yours to keep.';
      if (nextHeading) nextHeading.textContent = 'What Happens Next?';
      if (nextList) {
        nextList.innerHTML = '<li><strong>Manual Review</strong>: I check indexation, technical errors, on-page intent, and local visibility.</li>' +
          '<li><strong>5 Prioritised Findings</strong>: You receive a written summary within 2 working days by email or WhatsApp.</li>' +
          '<li><strong>No Obligation</strong>: Keep and implement the findings with your own team or ask for a tailored quote.</li>';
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

  /* ==========================================
     17. SERVICES HUB CATEGORY FILTER
     ========================================== */
  const svcFilterBtns = document.querySelectorAll('.svc-filter-btn');
  const svcHubCards = document.querySelectorAll('.svc-hub-card[data-svc-cat]');
  if (svcFilterBtns.length > 0 && svcHubCards.length > 0) {
    svcFilterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        svcFilterBtns.forEach((b) => {
          b.classList.remove('active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-pressed', 'true');
        const filter = btn.getAttribute('data-svc-filter') || 'all';
        svcHubCards.forEach((card) => {
          const cats = (card.getAttribute('data-svc-cat') || '').split(/\s+/);
          const show = filter === 'all' || cats.includes(filter);
          card.classList.toggle('is-filtered-out', !show);
        });
      });
    });
  }
});