/**
 * DIVYA T. — PORTFOLIO SCRIPT ENGINE
 * Tactile Paper Architecture, Precision Grid & Interactive Motion Engine
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initial State & DOM Element References
  const htmlElement = document.documentElement;
  const nav = document.querySelector('.nav');
  const navLinks = document.querySelectorAll('.nav ul li a');
  const sections = document.querySelectorAll('section, header, footer');
  const progressBar = document.querySelector('.reading-progress-bar');
  const themeToggleBtn = document.getElementById('theme-toggle');
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.querySelector('.nav ul');
  const ambientGlow = document.querySelector('.cursor-ambient-glow');

  // ------------------------------------------------------------------------
  // 2. THEME SWITCHER (Dark Archival Paper <-> Blueprint Cream Paper)
  // ------------------------------------------------------------------------
  const savedTheme = localStorage.getItem('divya_portfolio_theme') || 'dark';
  setTheme(savedTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const currentTheme = htmlElement.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
    });
  }

  function setTheme(theme) {
    htmlElement.setAttribute('data-theme', theme);
    localStorage.setItem('divya_portfolio_theme', theme);

    if (themeToggleBtn) {
      themeToggleBtn.innerHTML =
        theme === 'dark'
          ? '<span>☼</span> Light Paper'
          : '<span>☾</span> Dark Paper';

      themeToggleBtn.setAttribute(
        'aria-label',
        `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} theme`
      );
    }
  }

  // ------------------------------------------------------------------------
  // 3. CURSOR AMBIENT GLOW ON GRID
  // ------------------------------------------------------------------------
  if (ambientGlow) {
    window.addEventListener('mousemove', (e) => {
      ambientGlow.style.left = `${e.clientX}px`;
      ambientGlow.style.top = `${e.clientY}px`;
    });
  }

  // ------------------------------------------------------------------------
  // 3b. 3D TILE BACKGROUND MOUSE PARALLAX
  // ------------------------------------------------------------------------
  const tilePlane = document.querySelector('.tile-bg-plane');

  if (tilePlane) {
    let targetRX = 0;
    let targetRY = 0;

    let currentRX = 0;
    let currentRY = 0;

    const INTENSITY = 5;

    window.addEventListener(
      'mousemove',
      (e) => {
        const nx =
          (e.clientX / window.innerWidth - 0.5) * 2;

        const ny =
          (e.clientY / window.innerHeight - 0.5) * 2;

        targetRY = nx * INTENSITY;
        targetRX = -ny * INTENSITY;
      },
      { passive: true }
    );

    function lerpTile() {
      currentRX +=
        (targetRX - currentRX) * 0.04;

      currentRY +=
        (targetRY - currentRY) * 0.04;

      tilePlane.style.setProperty(
        '--mx',
        `${currentRY.toFixed(3)}deg`
      );

      tilePlane.style.setProperty(
        '--my',
        `${currentRX.toFixed(3)}deg`
      );

      requestAnimationFrame(lerpTile);
    }

    lerpTile();
  }

  // ------------------------------------------------------------------------
  // 4. MOBILE NAVIGATION TOGGLE
  // ------------------------------------------------------------------------
  if (mobileMenuToggle && navMenu) {
    mobileMenuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');

      const isExpanded =
        navMenu.classList.contains('active');

      mobileMenuToggle.setAttribute(
        'aria-expanded',
        isExpanded
      );
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
      });
    });
  }

  // ------------------------------------------------------------------------
  // 5. READING PROGRESS BAR & ACTIVE NAV SCROLL SPY
  // ------------------------------------------------------------------------
  window.addEventListener(
    'scroll',
    () => {
      const scrollTop = window.scrollY;

      const docHeight =
        document.documentElement.scrollHeight -
        window.innerHeight;

      const scrollPercent =
        (scrollTop / docHeight) * 100;

      if (progressBar) {
        progressBar.style.width =
          `${Math.min(scrollPercent, 100)}%`;
      }

      if (nav) {
        nav.classList.toggle(
          'nav--scrolled',
          scrollTop > 10
        );
      }

      let currentSectionId = '';

      sections.forEach((section) => {
        const sectionTop =
          section.offsetTop - 120;

        const sectionHeight =
          section.offsetHeight;

        if (
          scrollTop >= sectionTop &&
          scrollTop <
            sectionTop + sectionHeight
        ) {
          currentSectionId =
            section.getAttribute('id');
        }
      });

      if (
        scrollTop + window.innerHeight >=
        document.documentElement.scrollHeight - 2
      ) {
        const lastSectionWithId =
          Array.from(sections)
            .reverse()
            .find((section) => section.id);

        if (lastSectionWithId) {
          currentSectionId =
            lastSectionWithId.id;
        }
      }

      navLinks.forEach((link) => {
        link.classList.remove('active');

        const href =
          link.getAttribute('href');

        if (
          href &&
          (
            href === `#${currentSectionId}` ||
            (
              currentSectionId === '' &&
              href === '#about'
            )
          )
        ) {
          link.classList.add('active');
        }
      });
    },
    { passive: true }
  );

  // ------------------------------------------------------------------------
  // 6. SCROLL ENTRANCE OBSERVER
  // ------------------------------------------------------------------------
  const revealElements =
    document.querySelectorAll(
      '.reveal-on-scroll'
    );

  const revealObserver =
    new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add(
              'is-visible'
            );
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin:
          '0px 0px -40px 0px'
      }
    );

  revealElements.forEach((el) => {
    revealObserver.observe(el);
  });

  // ------------------------------------------------------------------------
  // 7. PROJECT DETAILS MODAL & DATA STORE
  // ------------------------------------------------------------------------
  const projectDatabase = {

    'urban-ai': {
      number: '01',
      category: 'AI / GEOSPATIAL',
      title: 'Urban Heat Mitigation',

      tagline:
        'Analyzing urban heat patterns & microclimates with satellite data to propose actionable architectural cooling interventions.',

      overview:
        'Urban Heat Mitigation is an AI-powered environmental analytics platform that leverages Google Earth Engine and Python-based machine learning pipelines to detect urban heat island (UHI) intensity across metropolitan zones. The system maps surface temperatures against vegetation index (NDVI), building density, and albedo metrics to provide algorithmic urban cooling recommendations.',

      tech: [
        'Python',
        'Google Earth Engine',
        'Scikit-learn',
        'GeoPandas',
        'Rasterio',
        'FastAPI'
      ],

      status:
        'DEVELOPING · ACTIVE RESEARCH',

      github:
        'https://github.com/dipli2006/UrbanAI'
    },


    'fashion-ai': {
      number: '02',
      category: 'GENAI / FULL-STACK',
      title: 'Fashion AI Chatbot',

      tagline:
        'Intelligent multi-turn AI stylist crafting personalized outfit recommendations based on personal wardrobes and occasion contexts.',

      overview:
        'Fashion AI Chatbot is an intelligent styling assistant that leverages Gemini 3.5 Flash and FastAPI to provide context-aware wardrobe recommendations. Users input available wardrobe items, weather criteria, and personal dress codes, and the AI agent structures complete cohesive ensembles with aesthetic reasoning.',

      tech: [
        'Python',
        'FastAPI',
        'Gemini 3.5 Flash',
        'Pydantic',
        'Uvicorn',
        'HTML5/CSS3'
      ],

      status:
        'DEVELOPED · NOT DEPLOYED',

      github:
        'https://github.com/dipli2006/Fashion_AI_ChatBot'
    },


    'studymate': {
      number: '03',
      category: 'AI / DOCUMENT INTELLIGENCE',
      title: 'StudyMate',

      tagline:
        'Interactive document intelligence assistant that parses PDFs, extracts dense concepts, and generates self-assessment quiz modules.',

      overview:
        'StudyMate enables students and researchers to upload dense academic PDFs and interact with them seamlessly. Built using PyMuPDF and Streamlit, it extracts structured hierarchical text, performs semantic chunking, and produces context-grounded Q&A, concise summaries, and interactive flashcards.',

      tech: [
        'Python',
        'PyMuPDF',
        'Streamlit',
        'NLP',
        'Regex',
        'SentenceTransformers'
      ],

      status:
        'DEVELOPING · IN PROGRESS',

      github:
        'https://github.com/dipli2006/StudyMate'
    },


    'nutrient': {
      number: '04',
      category: 'AI / MACHINE LEARNING',
      title: 'AI Nutrient Recovery System',

      tagline:
        'Machine learning water quality classification and nutrient precipitation method recommender.',

      overview:
        'A predictive environmental engineering solution using Random Forest classifier ensembles to evaluate wastewater composition parameters (pH, conductivity, phosphorus concentration, heavy metal levels) and recommend optimized, cost-effective nutrient recovery protocols (such as Struvite precipitation or membrane distillation).',

      tech: [
        'Python',
        'Random Forest',
        'Scikit-learn',
        'Pandas',
        'NumPy',
        'Matplotlib'
      ],

      status:
        'DEVELOPED · NOT DEPLOYED',

      github:
        'https://github.com/dipli2006/_AI_Nutrition_Recovery_Method_Recommendation__'
    },


    'canteen': {
      number: '05',
      category: 'FULL-STACK',
      title: 'Smart Canteen',

      tagline:
        'Streamlined campus food ordering system with live queue tracking and automated order fulfillment.',

      overview:
        'Smart Canteen is an end-to-end digital ordering portal created for campus dining facilities. It reduces physical peak-hour wait times through live digital menus, SQLite database management for order tickets, session management, and responsive order dispatching.',

      tech: [
        'HTML5',
        'CSS3',
        'JavaScript',
        'SQLite',
        'Node.js/Express'
      ],

      status:
        'DEVELOPED · NOT DEPLOYED',

      github:
        'https://github.com/dipli2006/SMARTCANTEEN'
    }

  };

  const modal =
    document.getElementById(
      'project-modal'
    );

  const modalCloseBtn =
    document.getElementById(
      'project-modal-close'
    );

  const modalCloseBottom =
    document.getElementById(
      'project-modal-close-bottom'
    );

  const modalOverlay =
    document.querySelector(
      '.project-modal-overlay'
    );

  const modalNumber =
    document.getElementById(
      'modal-project-number'
    );

  const modalCategory =
    document.getElementById(
      'modal-project-category'
    );

  const modalTitle =
    document.getElementById(
      'modal-project-title'
    );

  const modalDescription =
    document.getElementById(
      'modal-project-description'
    );

  const modalOverview =
    document.getElementById(
      'modal-project-overview'
    );

  const modalTechContainer =
    document.getElementById(
      'modal-project-tech'
    );

  const modalStatus =
    document.getElementById(
      'modal-project-status'
    );

  const modalGithub =
    document.getElementById(
      'modal-project-github'
    );


  function openProjectModal(projectId) {

    const data =
      projectDatabase[projectId];

    if (!data || !modal) return;

    if (modalNumber) {
      modalNumber.textContent =
        data.number;
    }

    if (modalCategory) {
      modalCategory.textContent =
        data.category;
    }

    if (modalTitle) {
      modalTitle.textContent =
        data.title;
    }

    if (modalDescription) {
      modalDescription.textContent =
        data.tagline;
    }

    if (modalOverview) {
      modalOverview.textContent =
        data.overview;
    }

    if (modalStatus) {
      modalStatus.textContent =
        data.status;
    }

    if (modalGithub) {
      modalGithub.href =
        data.github;
    }


    if (modalTechContainer) {

      modalTechContainer.innerHTML = '';

      data.tech.forEach(
        (techItem) => {

          const badge =
            document.createElement(
              'span'
            );

          badge.textContent =
            techItem;

          modalTechContainer.appendChild(
            badge
          );

        }
      );

    }


    modal.classList.add(
      'active'
    );

    modal.setAttribute(
      'aria-hidden',
      'false'
    );

    document.body.style.overflow =
      'hidden';

  }


  function closeProjectModal() {

    if (!modal) return;

    modal.classList.remove(
      'active'
    );

    modal.setAttribute(
      'aria-hidden',
      'true'
    );

    document.body.style.overflow =
      '';

  }


  document
    .querySelectorAll('[data-project]')
    .forEach((button) => {

      button.addEventListener(
        'click',
        (e) => {

          const projectId =
            e.currentTarget.getAttribute(
              'data-project'
            );

          openProjectModal(
            projectId
          );

        }
      );

    });


  if (modalCloseBtn) {

    modalCloseBtn.addEventListener(
      'click',
      closeProjectModal
    );

  }


  if (modalCloseBottom) {

    modalCloseBottom.addEventListener(
      'click',
      closeProjectModal
    );

  }


  if (modalOverlay) {

    modalOverlay.addEventListener(
      'click',
      closeProjectModal
    );

  }


  // ------------------------------------------------------------------------
  // 8. CONTACT FORM
  // ------------------------------------------------------------------------

  const contactModal =
    document.getElementById(
      'contact-modal'
    );

  const contactModalClose =
    document.getElementById(
      'contact-modal-close'
    );

  const contactModalOverlay =
    document.querySelector(
      '.contact-modal-overlay'
    );

  const emailContactBtn =
    document.getElementById(
      'email-contact-btn'
    );

  const contactForm =
    document.getElementById(
      'contact-form'
    );

  const contactSubmitBtn =
    document.getElementById(
      'contact-submit-btn'
    );

  const contactFormStatus =
    document.getElementById(
      'contact-form-status'
    );


  function openContactModal(e) {

    if (e) {
      e.preventDefault();
    }

    if (!contactModal) return;

    contactModal.classList.add(
      'active'
    );

    contactModal.setAttribute(
      'aria-hidden',
      'false'
    );

    document.body.style.overflow =
      'hidden';


    const firstInput =
      document.getElementById(
        'contact-name'
      );

    if (firstInput) {

      setTimeout(
        () => firstInput.focus(),
        150
      );

    }

  }


  function closeContactModal() {

    if (!contactModal) return;

    contactModal.classList.remove(
      'active'
    );

    contactModal.setAttribute(
      'aria-hidden',
      'true'
    );

    document.body.style.overflow =
      '';

  }


  if (emailContactBtn) {

    emailContactBtn.addEventListener(
      'click',
      openContactModal
    );

  }


  if (contactModalClose) {

    contactModalClose.addEventListener(
      'click',
      closeContactModal
    );

  }


  if (contactModalOverlay) {

    contactModalOverlay.addEventListener(
      'click',
      closeContactModal
    );

  }


  // ------------------------------------------------------------------------
  // 9. CONTACT FORM SUBMISSION
  // ------------------------------------------------------------------------

  if (contactForm) {

    contactForm.addEventListener(
      'submit',
      async (e) => {

        e.preventDefault();


        if (
          !contactSubmitBtn ||
          !contactFormStatus
        ) {
          return;
        }


        const originalButtonHTML =
          contactSubmitBtn.innerHTML;


        contactSubmitBtn.disabled =
          true;


        contactSubmitBtn.innerHTML =
          '<span>Sending...</span><span>↗</span>';


        contactFormStatus.textContent =
          '';


        contactFormStatus.className =
          'contact-form-status';


        try {

          const formData =
            new FormData(
              contactForm
            );

          const response =
            await fetch(
              '/api/contact',
              {
                method: 'POST',

                headers: {
                  Accept: 'application/json',
                  'Content-Type': 'application/json'
                },

                body: JSON.stringify({
                  name: formData.get('name'),
                  email: formData.get('email'),
                  message: formData.get('message'),
                  botcheck: formData.get('botcheck') || ''
                })
              }
            );


          const data =
            await response.json();


          if (
            response.ok &&
            data.success
          ) {

            contactFormStatus.textContent =
              'Message sent successfully. Thank you!';


            contactFormStatus.classList.add(
              'success'
            );


            contactForm.reset();


            setTimeout(
              () => {

                closeContactModal();

                contactFormStatus.textContent =
                  '';

                contactFormStatus.className =
                  'contact-form-status';

              },
              1800
            );


          } else {

            throw new Error(
              data.message ||
              'Unable to send the message.'
            );

          }


        } catch (error) {

          console.error(
            'Contact form error:',
            error
          );


          contactFormStatus.textContent =
            error instanceof Error
              ? error.message
              : 'Unable to send your message right now. Please try again.';


          contactFormStatus.classList.add(
            'error'
          );

        } finally {

          contactSubmitBtn.disabled =
            false;


          contactSubmitBtn.innerHTML =
            originalButtonHTML;

        }

      }
    );

  }


  // ------------------------------------------------------------------------
  // 10. ESCAPE KEY FOR BOTH MODALS
  // ------------------------------------------------------------------------

  window.addEventListener(
    'keydown',
    (e) => {

      if (e.key !== 'Escape') {
        return;
      }


      if (
        modal &&
        modal.classList.contains(
          'active'
        )
      ) {

        closeProjectModal();

      }


      if (
        contactModal &&
        contactModal.classList.contains(
          'active'
        )
      ) {

        closeContactModal();

      }

    }
  );


  // ------------------------------------------------------------------------
  // 11. TACTILE CARD HOVER ELEVATION (3D TILT EFFECT)
  // ------------------------------------------------------------------------

  const tiltCards =
    document.querySelectorAll(
      '.project-card, .card, .about-main, .education-card'
    );


  tiltCards.forEach((card) => {

    card.addEventListener(
      'mousemove',
      (e) => {

        const rect =
          card.getBoundingClientRect();


        const x =
          e.clientX - rect.left;


        const y =
          e.clientY - rect.top;


        const centerX =
          rect.width / 2;


        const centerY =
          rect.height / 2;


        const rotateX =
          ((y - centerY) /
            centerY) *
          -3;


        const rotateY =
          ((x - centerX) /
            centerX) *
          3;


        card.style.transform =
          `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;

      }
    );


    card.addEventListener(
      'mouseleave',
      () => {

        card.style.transform =
          '';

      }
    );

  });

});