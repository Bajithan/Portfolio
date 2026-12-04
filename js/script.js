document.addEventListener('DOMContentLoaded', () => {
  // Active dock link highlighting via IntersectionObserver
  const sections = document.querySelectorAll('section[id], footer[id]');
  const dockLinks = document.querySelectorAll('.dock-link');

  const setActiveDock = (id) => {
    dockLinks.forEach((link) => {
      const isMatch = link.getAttribute('data-nav-section') === id;
      link.classList.toggle('bg-white/20', isMatch);
      link.classList.toggle('text-white', isMatch);
      link.classList.toggle('text-white/85', !isMatch);
    });
  };

  if ('IntersectionObserver' in window && sections.length && dockLinks.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveDock(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
  }

  // Lightbox for Certification and Achievements
  const lightboxTriggers = document.querySelectorAll('[data-lightbox-src]');
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  let lastFocusedElement = null;

  const openModal = (modalEl) => {
    lastFocusedElement = document.activeElement;
    modalEl.classList.remove('hidden');
    modalEl.classList.add('flex');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = (modalEl) => {
    modalEl.classList.add('hidden');
    modalEl.classList.remove('flex');
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
      lastFocusedElement = null;
    }
  };

  const closeLightbox = () => {
    if (!lightboxModal || lightboxModal.classList.contains('hidden')) return;
    closeModal(lightboxModal);
    lightboxImg.removeAttribute('src');
    lightboxImg.setAttribute('alt', '');
    if (lightboxCaption) lightboxCaption.textContent = '';
  };

  if (lightboxModal && lightboxImg && lightboxClose) {
    lightboxTriggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const src = trigger.getAttribute('data-lightbox-src');
        const alt = trigger.getAttribute('data-lightbox-alt') || '';
        lightboxImg.setAttribute('src', src);
        lightboxImg.setAttribute('alt', alt);
        if (lightboxCaption) lightboxCaption.textContent = alt;
        openModal(lightboxModal);
        lightboxClose.focus();
      });
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxModal.addEventListener('click', (event) => {
      if (event.target === lightboxModal) {
        closeLightbox();
      }
    });
  }

  // Project video preview modal (preload="none", muted, playsinline; loads & plays only on open)
  const previewTriggers = document.querySelectorAll('[data-project-preview]');
  const videoModal = document.getElementById('video-modal');
  const videoTitle = document.getElementById('video-modal-title');
  const videoPlayer = document.getElementById('video-modal-player');
  const videoClose = document.getElementById('video-modal-close');

  const closeVideoModal = () => {
    if (!videoModal || videoModal.classList.contains('hidden')) return;
    if (videoPlayer) {
      videoPlayer.pause();
    }
    closeModal(videoModal);
  };

  if (videoModal && videoPlayer && videoClose) {
    previewTriggers.forEach((trigger) => {
      trigger.addEventListener('click', () => {
        const videoSrc = trigger.getAttribute('data-video');
        const posterSrc = trigger.getAttribute('data-poster') || '';
        const titleText = trigger.getAttribute('data-title') || 'Project Demo';

        if (videoTitle) videoTitle.textContent = titleText;
        if (posterSrc) {
          videoPlayer.setAttribute('poster', posterSrc);
        } else {
          videoPlayer.removeAttribute('poster');
        }

        if (videoPlayer.getAttribute('src') !== videoSrc) {
          videoPlayer.setAttribute('src', videoSrc);
          videoPlayer.load();
        }

        openModal(videoModal);
        videoClose.focus();

        const playPromise = videoPlayer.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Playback may be deferred by browser policy; user can press play in controls
          });
        }
      });
    });

    videoClose.addEventListener('click', closeVideoModal);
    videoModal.addEventListener('click', (event) => {
      if (event.target === videoModal) {
        closeVideoModal();
      }
    });
  }

  // Close active modal on Escape
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    closeLightbox();
    closeVideoModal();
  });
});
