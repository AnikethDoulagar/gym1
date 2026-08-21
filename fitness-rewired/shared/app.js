// Shared JS for Fitness Rewired

// Navigation toggle
(function () {
  var burger = document.getElementById('burger');
  var links = document.getElementById('nav-links');
  if (burger && links) {
    burger.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    // Close menu when clicking a link (mobile)
    links.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        if (links.classList.contains('open')) {
          links.classList.remove('open');
          burger.classList.remove('open');
          burger.setAttribute('aria-expanded', 'false');
        }
      });
    });
  }
})();

// Scroll reveal
(function () {
  var reveals = document.querySelectorAll('.reveal');
  if (!reveals.length) return;
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }
})();

// Card tilt effect (desktop only, respects reduced motion)
(function () {
  if (!window.matchMedia('(pointer: fine)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var cards = document.querySelectorAll('.card');
  if (!cards.length) return;

  var TILT_RANGE = 10;
  document.body.classList.add('tilt-on');

  cards.forEach(function (card) {
    card.addEventListener('mouseenter', function () {
      card.classList.add('tilting');
    });
    card.addEventListener('mousemove', function (e) {
      var r = card.getBoundingClientRect();
      var px = (e.clientX - r.left) / r.width - 0.5;
      var py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = 'perspective(700px) rotateX(' + (-py * TILT_RANGE).toFixed(2) + 'deg) rotateY(' + (px * TILT_RANGE).toFixed(2) + 'deg) translateY(-8px)';
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
      setTimeout(function () { card.classList.remove('tilting'); }, 300);
    });
  });
})();

// Smooth scroll for anchor links
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var targetId = a.getAttribute('href').slice(1);
      var target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.pushState(null, '', '#' + targetId);
      }
    });
  });
})();

// Program data for WhatsApp funnel / checkout
window.FR_PROGRAMS = {
  foundation: {
    id: 'foundation',
    name: 'Foundation Program',
    price: 5000,
    period: 'month',
    description: 'Perfect for beginners who want to build consistency.',
    features: [
      'Custom workout plan',
      'Structured diet system',
      'Weekly progress tracking',
      'Community access'
    ],
    whatsappMsg: 'I want to join the Foundation Program (₹5,000/month). Please guide me through the next steps.'
  },
  performance: {
    id: 'performance',
    name: 'Performance Program',
    price: 15000,
    period: '3 months',
    description: 'Designed for individuals who want faster transformation.',
    features: [
      'Advanced training system',
      'Fat loss / muscle building nutrition',
      'Breathwork protocols',
      'Progress monitoring'
    ],
    whatsappMsg: 'I want to join the Performance Program (₹15,000/3 months). Please guide me through the next steps.'
  },
  elite: {
    id: 'elite',
    name: 'Elite Transformation',
    price: 50000,
    period: '6 months',
    description: 'The most advanced program for serious individuals.',
    features: [
      'Complete body transformation system',
      'Elite training protocols',
      'Personalized nutrition strategy',
      'Mind-body performance practices'
    ],
    whatsappMsg: 'I want to join the Elite Transformation (₹50,000/6 months). Please guide me through the next steps.'
  }
};

// WhatsApp funnel helper
function openWhatsApp(message) {
  var phone = '91XXXXXXXXXX'; // Replace with actual WhatsApp number
  var url = 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message);
  window.open(url, '_blank');
}

// Checkout redirect helper
function goToCheckout(programId) {
  var program = window.FR_PROGRAMS[programId];
  if (program) {
    // Store selected program in sessionStorage for checkout page
    sessionStorage.setItem('fr_selected_program', programId);
    window.location.href = 'checkout.html';
  }
}

// Expose for inline use
window.FR = {
  openWhatsApp: openWhatsApp,
  goToCheckout: goToCheckout,
  programs: window.FR_PROGRAMS
};

// Hero Image Stack 3D
(function () {
  var stack = document.getElementById('heroImageStack');
  if (!stack) return;
  
  var images = stack.querySelectorAll('.stack-image-3d');
  var dots = stack.parentElement.querySelectorAll('.stack-dot-3d');
  var currentIndex = 0;
  var imageCount = images.length;
  var autoPlayInterval = null;
  var isAnimating = false;
  
  function showImage(index) {
    if (isAnimating || index === currentIndex) return;
    isAnimating = true;
    
    var prevIndex = currentIndex;
    currentIndex = index;
    
    images.forEach(function(img, i) {
      img.style.transition = 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.4s ease, filter 0.4s ease';
      
      if (i === index) {
        img.style.transform = 'translateZ(0) rotateX(0deg) rotateY(0deg) scale(1)';
        img.style.opacity = '1';
        img.style.filter = 'grayscale(0)';
        img.style.zIndex = '5';
      } else if (i < index) {
        var depth = (index - i) * 60;
        var yOffset = (index - i) * 20;
        var rotation = (index - i) * 5;
        img.style.transform = 'translateZ(-' + depth + 'px) translateY(' + yOffset + 'px) rotateX(' + rotation + 'deg) rotateY(-' + rotation + 'deg) scale(' + (1 - (index - i) * 0.08) + ')';
        img.style.opacity = '0.6';
        img.style.filter = 'grayscale(0.3)';
        img.style.zIndex = 5 - (index - i);
      } else {
        var depth = (i - index) * 60;
        var yOffset = (i - index) * 20;
        var rotation = (i - index) * 5;
        img.style.transform = 'translateZ(-' + depth + 'px) translateY(' + yOffset + 'px) rotateX(' + rotation + 'deg) rotateY(-' + rotation + 'deg) scale(' + (1 - (i - index) * 0.08) + ')';
        img.style.opacity = '0.6';
        img.style.filter = 'grayscale(0.3)';
        img.style.zIndex = 5 - (i - index);
      }
    });
    
    dots.forEach(function(dot, i) {
      if (i === index) {
        dot.style.background = 'var(--accent)';
        dot.style.transform = 'scale(1.3)';
        dot.style.boxShadow = '0 0 20px var(--accent)';
      } else {
        dot.style.background = 'var(--line)';
        dot.style.transform = 'scale(1)';
        dot.style.boxShadow = 'none';
      }
    });
    
    setTimeout(function() {
      isAnimating = false;
    }, 600);
  }
  
  function nextImage() {
    var next = (currentIndex + 1) % images.length;
    showImage(next);
  }
  
  function startAutoPlay() {
    stopAutoPlay();
    autoPlayInterval = setInterval(nextImage, 5000);
  }
  
  function stopAutoPlay() {
    if (autoPlayInterval) {
      clearInterval(autoPlayInterval);
      autoPlayInterval = null;
    }
  }
  
  dots.forEach(function(dot, index) {
    dot.addEventListener('click', function() {
      stopAutoPlay();
      showImage(index);
      startAutoPlay();
    });
  });
  
  var stackEl = document.getElementById('heroImageStack');
  if (stackEl) {
    stackEl.addEventListener('mouseenter', stopAutoPlay);
    stackEl.addEventListener('mouseleave', startAutoPlay);
  }
  
  // Parallax mouse move effect
  if (window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var stackContainer = document.getElementById('heroImageStack');
    if (stackContainer) {
      stackContainer.addEventListener('mousemove', function(e) {
        var r = stackContainer.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        
        images.forEach(function(img, i) {
          if (i === currentIndex) {
            var depth = (images.length - i) * 20;
            var rotateX = -py * 8;
            var rotateY = px * 8;
            var translateZ = depth;
            img.style.transform = 'perspective(1000px) rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg) translateZ(' + translateZ + 'px) scale(1)';
          }
        });
      });
      
      stackContainer.addEventListener('mouseleave', function() {
        images.forEach(function(img, i) {
          if (i === currentIndex) {
            img.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0) scale(1)';
          }
        });
      });
    }
  }
  
  startAutoPlay();
})();

// 3D Hero Carousel
(function () {
  var carousel = document.getElementById('heroCarousel');
  if (!carousel) return;
  
  var slides = carousel.querySelectorAll('.carousel-slide-3d');
  var dots = carousel.parentElement.querySelectorAll('.carousel-dot-3d');
  var currentIndex = 0;
  var slideCount = slides.length;
  var autoPlayInterval = null;
  var isAnimating = false;
  
  function showSlide(index) {
    if (isAnimating || index === currentIndex) return;
    isAnimating = true;
    
    var prevIndex = currentIndex;
    currentIndex = index;
    
    slides.forEach(function(slide, i) {
      slide.style.transition = 'opacity 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
      
      if (i === index) {
        slide.style.opacity = '1';
        slide.style.transform = 'translateZ(0) rotateY(0deg) scale(1)';
        slide.style.zIndex = '10';
      } else if (i === prevIndex) {
        slide.style.opacity = '0';
        slide.style.transform = 'translateZ(-200px) rotateY(-15deg) scale(0.9)';
        slide.style.zIndex = '5';
      } else if (i < index) {
        slide.style.opacity = '0';
        slide.style.transform = 'translateZ(-200px) rotateY(-15deg) scale(0.9)';
        slide.style.zIndex = '5';
      } else {
        slide.style.opacity = '0';
        slide.style.transform = 'translateZ(-200px) rotateY(15deg) scale(0.9)';
        slide.style.zIndex = '5';
      }
    });
    
    dots.forEach(function(dot, i) {
      if (i === index) {
        dot.style.background = 'var(--accent)';
        dot.style.transform = 'scale(1.2)';
      } else {
        dot.style.background = 'var(--line)';
        dot.style.transform = 'scale(1)';
      }
    });
    
    setTimeout(function() {
      isAnimating = false;
    }, 600);
  }
  
  function nextSlide() {
    var next = (currentIndex + 1) % slideCount;
    showSlide(next);
  }
  
  function startAutoPlay() {
    stopAutoPlay();
    autoPlayInterval = setInterval(nextSlide, 5000);
  }
  
  function stopAutoPlay() {
    if (autoPlayInterval) {
      clearInterval(autoPlayInterval);
      autoPlayInterval = null;
    }
  }
  
  dots.forEach(function(dot, index) {
    dot.addEventListener('click', function() {
      stopAutoPlay();
      showSlide(index);
      startAutoPlay();
    });
  });
  
  var carouselContainer = document.getElementById('heroCarousel');
  if (carouselContainer) {
    carouselContainer.addEventListener('mouseenter', stopAutoPlay);
    carouselContainer.addEventListener('mouseleave', startAutoPlay);
  }
  
  startAutoPlay();
  
  // Parallax mouse move effect on slides
  if (window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var carouselEl = document.getElementById('heroCarousel');
    if (carouselEl) {
      carouselEl.addEventListener('mousemove', function(e) {
        var r = carouselEl.getBoundingClientRect();
        var px = (e.clientX - r.left) / r.width - 0.5;
        var py = (e.clientY - r.top) / r.height - 0.5;
        
        slides.forEach(function(slide, i) {
          if (slide.style.opacity === '1') {
            var depth = (slideCount - i) * 20;
            var rotateX = -py * 5;
            var rotateY = px * 5;
            var translateZ = depth;
            slide.style.transform = 'perspective(1000px) rotateX(' + rotateX.toFixed(2) + 'deg) rotateY(' + rotateY.toFixed(2) + 'deg) translateZ(' + translateZ + 'px) scale(1)';
          }
        });
      });
      
      carouselEl.addEventListener('mouseleave', function() {
        slides.forEach(function(slide, i) {
          if (slide.style.opacity === '1') {
            slide.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0) scale(1)';
          }
        });
      });
    }
  }
})();