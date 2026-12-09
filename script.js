document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle');
  const mainNav = document.getElementById('main-nav');
  const navLinks = document.querySelectorAll('nav ul li a');

  if (menuToggle && mainNav) {
    menuToggle.addEventListener('click', () => {
      mainNav.classList.toggle('active');
      const isExpanded = mainNav.classList.contains('active');
      menuToggle.setAttribute('aria-expanded', isExpanded);
      menuToggle.textContent = isExpanded ? '✕' : '☰';
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        if (mainNav.classList.contains('active')) {
          mainNav.classList.remove('active');
          menuToggle.setAttribute('aria-expanded', 'false');
          menuToggle.textContent = '☰';
        }
      });
    });
  }

  const filterButtons = document.querySelectorAll('.filter-btn');
  const eventGroups = document.querySelectorAll('.event-group');

  if (filterButtons.length > 0 && eventGroups.length > 0) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filterValue = btn.getAttribute('data-filter');

        eventGroups.forEach(group => {
          const groupCategory = group.getAttribute('data-category');
          if (filterValue === 'all' || groupCategory === filterValue) {
            group.style.display = 'block';
          } else {
            group.style.display = 'none';
          }
        });
      });
    });
  }

  const faqDetails = document.querySelectorAll('#section6 details');

  faqDetails.forEach(targetDetail => {
    targetDetail.addEventListener('toggle', () => {
      if (targetDetail.open) {
        faqDetails.forEach(detail => {
          if (detail !== targetDetail && detail.open) {
            detail.open = false;
          }
        });
      }
    });
  });

  const backToTopBtn = document.getElementById('back-to-top');

  if (backToTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 300) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    });

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  const copyableElements = document.querySelectorAll('.copyable');

  copyableElements.forEach(elem => {
    elem.style.cursor = 'pointer';
    elem.title = '點擊複製';

    elem.addEventListener('click', () => {
      const textToCopy = elem.getAttribute('data-copy') || elem.textContent.trim();

      navigator.clipboard.writeText(textToCopy).then(() => {
        const originalText = elem.textContent;
        elem.textContent = originalText + ' (已複製!)';
        
        setTimeout(() => {
          elem.textContent = originalText;
        }, 2000);
      }).catch(err => {
        console.error('複製失敗: ', err);
      });
    });
  });
});
