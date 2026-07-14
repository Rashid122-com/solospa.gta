/* ==========================================================================
   SoloSpa Detailing - Vanilla JavaScript Logic
   Performance Optimized (60 FPS focus)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // ------------------------------------------------------------------------
  // 1. Preloader Screen
  // ------------------------------------------------------------------------
  const preloader = document.getElementById('preloader');
  const progressBar = document.querySelector('.preloader-progress');
  const statusText = document.querySelector('.preloader-status');
  
  const loadingStages = [
    { progress: 20, text: 'Calibrating detailing rigs...' },
    { progress: 50, text: 'Deionizing water systems...' },
    { progress: 80, text: 'Loading paint depth sensors...' },
    { progress: 100, text: 'Driven by precision.' }
  ];

  let stageIndex = 0;
  
  const simulateLoading = () => {
    if (stageIndex < loadingStages.length) {
      const stage = loadingStages[stageIndex];
      progressBar.style.width = `${stage.progress}%`;
      statusText.textContent = stage.text;
      
      stageIndex++;
      
      // Delay before next stage
      setTimeout(simulateLoading, stage.progress === 100 ? 600 : 350);
    } else {
      // Fade out preloader
      preloader.classList.add('fade-out');
      document.body.style.overflowY = 'auto'; // Re-enable scroll
    }
  };

  // Temporarily disable scroll while preloader runs
  document.body.style.overflowY = 'hidden';
  simulateLoading();


  // ------------------------------------------------------------------------
  // 2. Custom Cursor (Desktop Only)
  // ------------------------------------------------------------------------
  const cursor = document.getElementById('custom-cursor');
  const cursorDot = document.getElementById('custom-cursor-dot');
  
  // Mouse position coordinates
  let mouseX = 0;
  let mouseY = 0;
  
  // Cursor circle lerped positions
  let cursorX = 0;
  let cursorY = 0;
  
  const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;

  if (!isTouchDevice && cursor && cursorDot) {
    document.addEventListener('mousemove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      
      // Instantly position the center dot
      cursorDot.style.left = `${mouseX}px`;
      cursorDot.style.top = `${mouseY}px`;
    });

    // Lerping loop (smooth lag effect) for the outer circle
    const updateCursor = () => {
      const speed = 0.15; // lerp speed coefficient
      
      cursorX += (mouseX - cursorX) * speed;
      cursorY += (mouseY - cursorY) * speed;
      
      cursor.style.left = `${cursorX}px`;
      cursor.style.top = `${cursorY}px`;
      
      requestAnimationFrame(updateCursor);
    };
    updateCursor();

    // Attach hover animations to links and buttons
    const interactiveElements = document.querySelectorAll('.hover-interactive, a, button, input, select, textarea, [role="button"]');
    
    interactiveElements.forEach((el) => {
      el.addEventListener('mouseenter', () => {
        cursor.classList.add('hovered');
        cursorDot.classList.add('hovered');
      });
      el.addEventListener('mouseleave', () => {
        cursor.classList.remove('hovered');
        cursorDot.classList.remove('hovered');
      });
    });
  }


  // ------------------------------------------------------------------------
  // 3. Navigation Bar Scroll Effects & Mobile Hamburger Menu
  // ------------------------------------------------------------------------
  const navbar = document.getElementById('navbar');
  const btnScrollTop = document.getElementById('btn-scroll-top');
  const scrollProgressBar = document.getElementById('scroll-progress-bar');
  
  window.addEventListener('scroll', () => {
    const scrollY = window.scrollY;
    const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Navbar shrinkage and backdrop blur additions
    if (scrollY > 50) {
      navbar.classList.add('shrunk');
    } else {
      navbar.classList.remove('shrunk');
    }

    // Scroll Progress bar percentage
    if (documentHeight > 0) {
      const percentage = (scrollY / documentHeight) * 100;
      scrollProgressBar.style.width = `${percentage}%`;
    }

    // Back to top floating button visibility
    if (scrollY > 500) {
      btnScrollTop.classList.add('show');
    } else {
      btnScrollTop.classList.remove('show');
    }
  });

  // Back to top action click
  if (btnScrollTop) {
    btnScrollTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // Hamburger Mobile Menu Toggle
  const hamburger = document.getElementById('hamburger-menu');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when links are clicked
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }


  // ------------------------------------------------------------------------
  // 4. Parallax Hero Background Effect
  // ------------------------------------------------------------------------
  const parallaxBg = document.querySelector('.parallax-target');
  
  if (parallaxBg && !isTouchDevice) {
    window.addEventListener('scroll', () => {
      const offset = window.scrollY;
      // Scale and shift image downward for parallax depth
      parallaxBg.style.transform = `translateY(${offset * 0.35}px) scale(${1 + offset * 0.0003})`;
    });
  }


  // ------------------------------------------------------------------------
  // 5. Intersection Observer: Reveal Scroll Animations & Active Nav Highlighting
  // ------------------------------------------------------------------------
  
  // Section Scroll Reveals
  const revealElements = document.querySelectorAll('.scroll-anim');
  
  const revealCallback = (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('reveal');
        // Unobserve after revealing once
        observer.unobserve(entry.target);
      }
    });
  };

  const revealObserver = new IntersectionObserver(revealCallback, {
    root: null,
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach((el) => {
    revealObserver.observe(el);
  });

  // Active Menu Link Highlighting on Scroll
  const sections = document.querySelectorAll('section[id]');
  
  const activeNavObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, {
    root: null,
    threshold: 0.5, // Highlight when half of section is in view
    rootMargin: '-80px 0px -20px 0px'
  });

  sections.forEach((sec) => {
    activeNavObserver.observe(sec);
  });


  // ------------------------------------------------------------------------
  // 6. Intersection Observer: Animated Statistics Counters
  // ------------------------------------------------------------------------
  const counterElements = document.querySelectorAll('.stat-num');
  
  const countUp = (entryVal) => {
    const target = parseInt(entryVal.getAttribute('data-target'), 10);
    const countStep = target / 100;
    let current = 0;
    
    const updateCounter = () => {
      current += countStep;
      if (current >= target) {
        // Complete count
        entryVal.textContent = target + (target === 950 ? '+' : '');
      } else {
        entryVal.textContent = Math.ceil(current);
        requestAnimationFrame(updateCounter);
      }
    };
    
    updateCounter();
  };

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        observer.unobserve(entry.target); // Count once
      }
    });
  }, {
    root: null,
    threshold: 0.5
  });

  counterElements.forEach((counter) => {
    counterObserver.observe(counter);
  });


  // ------------------------------------------------------------------------
  // 7. Interactive Before/After Paint Correction Slider
  // ------------------------------------------------------------------------
  const sliderContainer = document.getElementById('before-after-container');
  const afterImage = document.getElementById('after-image-container');
  const sliderHandle = document.getElementById('slider-handle');

  if (sliderContainer && afterImage && sliderHandle) {
    let isDragging = false;

    const setSliderPosition = (xPos) => {
      const containerRect = sliderContainer.getBoundingClientRect();
      const containerWidth = containerRect.width;
      
      // Calculate cursor position inside container boundaries
      let relativeX = xPos - containerRect.left;
      
      if (relativeX < 0) relativeX = 0;
      if (relativeX > containerWidth) relativeX = containerWidth;
      
      const percentage = (relativeX / containerWidth) * 100;
      
      // Update clip width and handle position
      afterImage.style.width = `${percentage}%`;
      sliderHandle.style.left = `${percentage}%`;
    };

    // Mouse events
    sliderContainer.addEventListener('mousedown', (e) => {
      isDragging = true;
      setSliderPosition(e.clientX);
    });

    window.addEventListener('mouseup', () => {
      isDragging = false;
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      setSliderPosition(e.clientX);
    });

    // Touch events for responsive mobile compatibility
    sliderContainer.addEventListener('touchstart', (e) => {
      isDragging = true;
      setSliderPosition(e.touches[0].clientX);
    });

    window.addEventListener('touchend', () => {
      isDragging = false;
    });

    window.addEventListener('touchmove', (e) => {
      if (!isDragging) return;
      setSliderPosition(e.touches[0].clientX);
    });

    // Handle container resizing to align background JPEGs perfectly
    window.addEventListener('resize', () => {
      const currentHandlePercent = parseFloat(sliderHandle.style.left) || 50;
      const innerImage = afterImage.querySelector('img');
      const beforeImageInner = sliderContainer.querySelector('.before-image img');
      const containerWidth = sliderContainer.getBoundingClientRect().width;
      
      if (innerImage && beforeImageInner) {
        innerImage.style.width = `${containerWidth}px`;
        beforeImageInner.style.width = `${containerWidth}px`;
      }
    });
    
    // Initial size setting
    const initSliderWidth = () => {
      const containerWidth = sliderContainer.getBoundingClientRect().width;
      const innerImage = afterImage.querySelector('img');
      const beforeImageInner = sliderContainer.querySelector('.before-image img');
      if (innerImage && beforeImageInner) {
        innerImage.style.width = `${containerWidth}px`;
        beforeImageInner.style.width = `${containerWidth}px`;
      }
    };
    initSliderWidth();
    // Re-trigger after images load to get correct bounding rectangle widths
    window.addEventListener('load', initSliderWidth);
  }


  // ------------------------------------------------------------------------
  // 8. Luxury Masonry Gallery & Vanilla JS Lightbox
  // ------------------------------------------------------------------------
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  
  let currentGalleryIndex = 0;
  const imageSources = [];

  // Map gallery details
  galleryItems.forEach((item, index) => {
    const src = item.getAttribute('data-src');
    const imgEl = item.querySelector('img');
    const alt = imgEl ? imgEl.getAttribute('alt') : 'SoloSpa Detail Showcase';
    const title = item.querySelector('.gallery-info h4').textContent;
    
    imageSources.push({ src, alt, title });

    item.addEventListener('click', () => {
      currentGalleryIndex = index;
      openLightbox();
    });
  });

  const openLightbox = () => {
    const item = imageSources[currentGalleryIndex];
    if (lightboxImg && lightboxCaption) {
      lightboxImg.setAttribute('src', item.src);
      lightboxImg.setAttribute('alt', item.alt);
      lightboxCaption.textContent = `${item.title} - SoloSpa GTA`;
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden'; // Lock background scroll
    }
  };

  const closeLightbox = () => {
    if (lightbox) {
      lightbox.classList.remove('active');
      document.body.style.overflow = 'auto'; // Re-enable background scroll
    }
  };

  const navigateLightbox = (direction) => {
    currentGalleryIndex += direction;
    
    // Circular navigation bounds
    if (currentGalleryIndex < 0) {
      currentGalleryIndex = imageSources.length - 1;
    } else if (currentGalleryIndex >= imageSources.length) {
      currentGalleryIndex = 0;
    }
    
    // Quick fade effect on image switch
    lightboxImg.style.opacity = '0';
    lightboxImg.style.transform = 'scale(0.95)';
    
    setTimeout(() => {
      const item = imageSources[currentGalleryIndex];
      lightboxImg.setAttribute('src', item.src);
      lightboxImg.setAttribute('alt', item.alt);
      lightboxCaption.textContent = `${item.title} - SoloSpa GTA`;
      lightboxImg.style.opacity = '1';
      lightboxImg.style.transform = 'scale(1)';
    }, 200);
  };

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener('click', () => navigateLightbox(-1));
  if (lightboxNext) lightboxNext.addEventListener('click', () => navigateLightbox(1));
  
  // Close lightbox by clicking empty black backdrop area
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
        closeLightbox();
      }
    });
  }

  // Keyboard accessibility
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('active')) return;
    
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navigateLightbox(-1);
    if (e.key === 'ArrowRight') navigateLightbox(1);
  });


  // ------------------------------------------------------------------------
  // 9. Testimonials Slider Carousel
  // ------------------------------------------------------------------------
  const slider = document.getElementById('testimonial-slider');
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.dot');
  
  let currentSlideIndex = 0;
  let autoSlideInterval;

  const showSlide = (index) => {
    currentSlideIndex = index;
    
    // Move slider container
    slider.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
    
    // Toggle active classes on slides for scales and opacity
    slides.forEach((slide, idx) => {
      slide.classList.remove('active');
      if (idx === currentSlideIndex) slide.classList.add('active');
    });

    // Toggle active dots
    dots.forEach((dot, idx) => {
      dot.classList.remove('active');
      if (idx === currentSlideIndex) dot.classList.add('active');
    });
  };

  const startAutoSlide = () => {
    autoSlideInterval = setInterval(() => {
      let nextIndex = currentSlideIndex + 1;
      if (nextIndex >= slides.length) nextIndex = 0;
      showSlide(nextIndex);
    }, 5500);
  };

  const resetAutoSlide = () => {
    clearInterval(autoSlideInterval);
    startAutoSlide();
  };

  // Dots navigation triggers
  dots.forEach((dot) => {
    dot.addEventListener('click', (e) => {
      const targetIndex = parseInt(e.target.getAttribute('data-slide'), 10);
      showSlide(targetIndex);
      resetAutoSlide();
    });
  });

  if (slider && slides.length > 0) {
    startAutoSlide();
  }


  // ------------------------------------------------------------------------
  // 10. FAQ Accordion (Pure height calculations)
  // ------------------------------------------------------------------------
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach((question) => {
    question.addEventListener('click', () => {
      const item = question.parentElement;
      const answer = item.querySelector('.faq-answer');
      const isActive = item.classList.contains('active');
      
      // Close all other FAQ items for a clean single-accordion look
      document.querySelectorAll('.faq-item').forEach((otherItem) => {
        otherItem.classList.remove('active');
        otherItem.querySelector('.faq-answer').style.maxHeight = '0';
      });

      if (!isActive) {
        item.classList.add('active');
        // Set height dynamically based on content scroll size
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      } else {
        item.classList.remove('active');
        answer.style.maxHeight = '0';
      }
    });
  });


  // ------------------------------------------------------------------------
  // 11. Appointment Booking Form Client-Side Validation & Mock Submit
  // ------------------------------------------------------------------------
  const appointmentForm = document.getElementById('appointment-form');
  const submitBtn = document.getElementById('submit-btn');
  const successMsg = document.getElementById('form-success');

  const validationRules = {
    name: {
      input: document.getElementById('client-name'),
      errorEl: document.getElementById('name-error'),
      validate: (val) => val.trim().length > 1,
      errorMsg: 'Please enter your full name (minimum 2 characters)'
    },
    email: {
      input: document.getElementById('client-email'),
      errorEl: document.getElementById('email-error'),
      validate: (val) => {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(val.trim());
      },
      errorMsg: 'Please enter a valid email address (e.g. name@domain.com)'
    },
    phone: {
      input: document.getElementById('client-phone'),
      errorEl: document.getElementById('phone-error'),
      validate: (val) => {
        // Standard digit cleaner checking length between 7 and 15 numbers
        const cleanVal = val.replace(/\D/g, '');
        return cleanVal.length >= 10;
      },
      errorMsg: 'Please enter a valid phone number (10 digits minimum)'
    },
    vehicle: {
      input: document.getElementById('client-info'),
      errorEl: document.getElementById('vehicle-error'),
      validate: (val) => val.trim().length > 2,
      errorMsg: 'Please specify your vehicle make & model'
    },
    service: {
      input: document.getElementById('service-select'),
      errorEl: document.getElementById('service-error'),
      validate: (val) => val !== '' && val !== null,
      errorMsg: 'Please select a detailing package'
    }
  };

  const validateField = (fieldKey) => {
    const rule = validationRules[fieldKey];
    const val = rule.input.value;
    const isValid = rule.validate(val);
    const formGroup = rule.input.closest('.form-group');

    if (!isValid) {
      formGroup.classList.add('invalid');
      rule.errorEl.textContent = rule.errorMsg;
      return false;
    } else {
      formGroup.classList.remove('invalid');
      return true;
    }
  };

  // Real-time input checking after user focuses out or types
  Object.keys(validationRules).forEach((key) => {
    const rule = validationRules[key];
    
    rule.input.addEventListener('blur', () => validateField(key));
    rule.input.addEventListener('input', () => {
      const formGroup = rule.input.closest('.form-group');
      if (formGroup.classList.contains('invalid')) {
        validateField(key);
      }
    });
  });

  if (appointmentForm) {
    appointmentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      let isFormValid = true;
      
      // Run validation across all fields
      Object.keys(validationRules).forEach((key) => {
        const isValid = validateField(key);
        if (!isValid) isFormValid = false;
      });

      if (isFormValid) {
        // Success feedback animation
        submitBtn.setAttribute('disabled', 'true');
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span>Verifying detailing availability...</span>';
        
        // Simulate database transmission
        setTimeout(() => {
          submitBtn.innerHTML = '<span>Transmitting request...</span>';
          
          setTimeout(() => {
            // Hide form inputs with animation and display success msg
            appointmentForm.reset();
            submitBtn.removeAttribute('disabled');
            submitBtn.innerHTML = originalBtnText;
            
            // Clean up error state borders if any were left
            document.querySelectorAll('.form-group').forEach((g) => {
              g.classList.remove('invalid');
            });
            
            successMsg.style.display = 'flex';
            
            // Scroll to the success message
            successMsg.scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Hide success message after 8 seconds
            setTimeout(() => {
              successMsg.style.display = 'none';
            }, 8000);
            
          }, 1200);
        }, 1200);
      }
    });
  }

});
