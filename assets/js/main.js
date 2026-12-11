const App = {
  initialize() {
    this.initializeSplashScreen();
    this.initializeSidebar();
    this.initializeSmoothScroll();
    this.initializeScrollAnimations();
    this.initializeCardInteractions();
    this.initializeImageModal();
    this.initializeBottomNavbar();
  },

  initializeSplashScreen() {
    const splashScreen = document.getElementById('splash-screen');
    if (!splashScreen) return;

    window.addEventListener('DOMContentLoaded', () => {
      setTimeout(() => {
        splashScreen.classList.add('hidden');
        setTimeout(() => {
          splashScreen.style.display = 'none';
        }, 800);
      }, 1200);
    });
  },

  initializeSidebar() {
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.querySelector('.main-content');
    const sidebarIndicator = document.getElementById('sidebar-indicator');

    if (!sidebar || !mainContent) return;

    const showSidebar = () => {
      sidebar.classList.add('sidebar--visible');
      mainContent.classList.add('main-content--blurred');
      this.updateSidebarIndicator();
    };

    const hideSidebar = () => {
      sidebar.classList.remove('sidebar--visible');
      mainContent.classList.remove('main-content--blurred');
      this.updateSidebarIndicator();
    };

    sidebar.addEventListener('mouseenter', showSidebar);
    sidebar.addEventListener('mouseleave', hideSidebar);

    document.addEventListener('mousemove', (event) => {
      if (event.clientX <= 40) {
        showSidebar();
      } else if (!sidebar.matches(':hover')) {
        hideSidebar();
      }
    });

    if (sidebarIndicator) {
      this.updateSidebarIndicator = () => {
        const isVisible = sidebar.classList.contains('sidebar--visible') || sidebar.matches(':hover');
        sidebarIndicator.classList.toggle('sidebar-indicator--hidden', isVisible);
      };

      sidebar.addEventListener('mouseenter', this.updateSidebarIndicator);
      sidebar.addEventListener('mouseleave', this.updateSidebarIndicator);
      document.addEventListener('mousemove', this.updateSidebarIndicator);
      this.updateSidebarIndicator();
    }
  },

  initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (event) => {
        const targetId = anchor.getAttribute('href');
        if (targetId === '#') return;

        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          event.preventDefault();
          targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  },

  initializeScrollAnimations() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    if (animatedElements.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-on-scroll--visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(element => {
      observer.observe(element);
    });
  },

  initializeCardInteractions() {
    document.addEventListener('click', (event) => {
      const card = event.target.closest('.card--clickable');
      if (!card) return;

      const index = parseInt(card.dataset.index, 10);
      if (isNaN(index)) return;

      const modalTitle = document.getElementById('infoModalLabel');
      const modalBody = document.getElementById('infoModalBody');

      if (modalTitle && modalBody && window.cardData && window.cardNarasi) {
        modalTitle.textContent = window.cardData[index].title;
        modalBody.textContent = window.cardNarasi[index];
        const modal = bootstrap.Modal.getOrCreateInstance(document.getElementById('infoModal'));
        modal.show();
      }
    });
  },

  initializeImageModal() {
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');

    if (!modal || !modalImage) return;

    const openModal = (source) => {
      modalImage.src = source;
      modal.classList.add('image-modal--visible');
      document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
      modal.classList.remove('image-modal--visible');
      modalImage.src = '';
      document.body.style.overflow = '';
    };

    document.querySelectorAll('.card-img-top').forEach(image => {
      image.style.cursor = 'pointer';
      image.addEventListener('click', () => openModal(image.src));
    });

    modal.addEventListener('click', (event) => {
      if (event.target === modal || event.target.classList.contains('image-modal__close')) {
        closeModal();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modal.classList.contains('image-modal--visible')) {
        closeModal();
      }
    });
  },

  initializeBottomNavbar() {
    const bottomNavbar = document.querySelector('.bottom-navbar');
    if (!bottomNavbar) return;

    let lastScrollY = window.scrollY;

    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        bottomNavbar.style.transform = 'translateX(-50%) translateY(100px)';
        bottomNavbar.style.opacity = '0';
      } else {
        bottomNavbar.style.transform = 'translateX(-50%) translateY(0)';
        bottomNavbar.style.opacity = '1';
      }

      lastScrollY = currentScrollY;
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  App.initialize();
});

function showImageModal(source) {
  const modal = document.getElementById('imageModal');
  const modalImage = document.getElementById('modalImage');
  if (modal && modalImage) {
    modalImage.src = source;
    modal.classList.add('image-modal--visible');
    document.body.style.overflow = 'hidden';
  }
}

function hideImageModal() {
  const modal = document.getElementById('imageModal');
  const modalImage = document.getElementById('modalImage');
  if (modal && modalImage) {
    modal.classList.remove('image-modal--visible');
    modalImage.src = '';
    document.body.style.overflow = '';
  }
}