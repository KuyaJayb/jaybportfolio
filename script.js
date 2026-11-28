document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Active Navigation Highlight
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.navlinks a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage) {
      link.classList.add('active');
    }
  });

  // 3. Designs Gallery, Category Filter, Pagination & Lightbox (runs only on designs.html)
  const galleryGrid = document.getElementById('gallery-grid');
  if (galleryGrid) {
    const designs = [
      { title: 'CHINGGO Chess Social Pubmat', category: 'Pubmat', src: 'designs/1.png' },
      { title: 'CHINGGO Chess Social Pubmat', category: 'Pubmat', src: 'designs/2.png' },
      { title: 'Elite Newsfeed Logo', category: 'Pubmat', src: 'designs/Elite Newsfeed Logo.png' },
      { title: 'Profile Portrait', category: 'Pubmat', src: 'designs/pic.png' },
      { title: 'Event Banner', category: 'Tarpaulin', src: 'designs/504106776_1013900770929951_8130484112566600891_n.png' },
      { title: 'Event Tarpaulin Display', category: 'Tarpaulin', src: 'designs/3.jpg' },
      { title: 'Graduation', category: 'Tarpaulin', src: 'designs/tarp.jpg' },
      { title: 'Event Tarpaulin Display', category: 'Tarpaulin', src: 'designs/4.jpg' },
      { title: 'Event Tarpaulin Display', category: 'Tarpaulin', src: 'designs/5.jpg' },
      { title: 'Event Tarpaulin Display', category: 'Tarpaulin', src: 'designs/6.jpg' },
      { title: 'Event Tarpaulin Display', category: 'Tarpaulin', src: 'designs/7.jpg' },
      { title: 'Event Tarpaulin Display', category: 'Tarpaulin', src: 'designs/8.jpg' },
      { title: 'Event Tarpaulin Display', category: 'Tarpaulin', src: 'designs/9.jpg' },
      { title: 'Event Tarpaulin Display', category: 'Tarpaulin', src: 'designs/10.jpg' },
      { title: 'Event Tarpaulin Display', category: 'Tarpaulin', src: 'designs/11.jpg' },
      { title: 'Event Tarpaulin Display', category: 'Tarpaulin', src: 'designs/12.jpg' },
      { title: 'Event Tarpaulin Display', category: 'Tarpaulin', src: 'designs/13.jpg' },
      { title: 'Event Tarpaulin Display', category: 'Tarpaulin', src: 'designs/14.jpg' },
      { title: 'Event Tarpaulin Display', category: 'Tarpaulin', src: 'designs/16.jpg' },
      { title: 'Event Backdrop Design', category: 'Tarpaulin', src: 'designs/backdrop.png' },
      { title: 'Diocese of Daet Tarpaulin', category: 'Tarpaulin', src: 'designs/daet copy.png' },
      { title: 'Diocese of Legazpi Tarpaulin', category: 'Tarpaulin', src: 'designs/legazbi copy.png' },
      { title: 'Diocese of Libmanan Tarpaulin', category: 'Tarpaulin', src: 'designs/libmanan2 copy.png' },
      { title: 'Diocese of Masbate Tarpaulin', category: 'Tarpaulin', src: 'designs/masbate copy.png' },
      { title: 'Diocese of Sorsogon Tarpaulin', category: 'Tarpaulin', src: 'designs/sorsogon.png' },
      { title: 'Diocese of Virac Tarpaulin', category: 'Tarpaulin', src: 'designs/VIRAC copy.png' }
    ];

    const itemsPerPage = 9;
    let activeCategory = 'All';
    let currentPageNum = 1;

    const paginationEl = document.getElementById('pagination');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCap = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');

    function getFilteredDesigns() {
      if (activeCategory === 'All') return designs;
      return designs.filter(item => item.category === activeCategory);
    }

    function openLightbox(src, title) {
      lightboxImg.src = src;
      lightboxImg.alt = title;
      lightboxCap.textContent = title;
      lightbox.classList.add('open');
    }

    function closeLightbox() {
      lightbox.classList.remove('open');
      lightboxImg.src = '';
    }

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightbox) {
      lightbox.addEventListener('click', e => {
        if (e.target === lightbox) closeLightbox();
      });
    }
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && lightbox && lightbox.classList.contains('open')) {
        closeLightbox();
      }
    });

    function renderGallery() {
      const filtered = getFilteredDesigns();
      const totalPages = Math.max(1, Math.ceil(filtered.length / itemsPerPage));
      if (currentPageNum > totalPages) currentPageNum = totalPages;

      const start = (currentPageNum - 1) * itemsPerPage;
      const visibleItems = filtered.slice(start, start + itemsPerPage);

      galleryGrid.innerHTML = visibleItems.map(item => `
        <article class="design-card" data-src="${item.src}" data-title="${item.title}">
          <div class="design-thumb">
            <img src="${item.src}" alt="${item.title}" loading="lazy"
              onerror="this.style.display='none'; this.parentNode.innerHTML='<span style=&quot;font-size:.82rem;color:#6e665f;padding:12px;text-align:center;&quot;>${item.title}<br>(${item.src})</span>';">
          </div>
          <div class="design-meta">
            <div class="design-cat">${item.category}</div>
            <div class="design-title">${item.title}</div>
          </div>
        </article>
      `).join('');

      galleryGrid.querySelectorAll('.design-card').forEach(card => {
        card.addEventListener('click', () => {
          openLightbox(card.dataset.src, card.dataset.title);
        });
      });

      renderPagination(totalPages);
    }

    function renderPagination(totalPages) {
      if (!paginationEl) return;
      if (totalPages <= 1) {
        paginationEl.innerHTML = '';
        return;
      }

      let html = `<button class="page-btn" ${currentPageNum === 1 ? 'disabled' : ''} data-page="${currentPageNum - 1}">Prev</button>`;
      for (let i = 1; i <= totalPages; i++) {
        html += `<button class="page-btn ${i === currentPageNum ? 'active' : ''}" data-page="${i}">${i}</button>`;
      }
      html += `<button class="page-btn" ${currentPageNum === totalPages ? 'disabled' : ''} data-page="${currentPageNum + 1}">Next</button>`;

      paginationEl.innerHTML = html;
      paginationEl.querySelectorAll('.page-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          if (!btn.disabled) {
            currentPageNum = Number(btn.dataset.page);
            renderGallery();
          }
        });
      });
    }

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = btn.dataset.filter;
        currentPageNum = 1;
        renderGallery();
      });
    });

    renderGallery();
  }

  // 4. Automatic Background Email Delivery via FormSubmit (runs only on contact.html)
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    const submitBtn = document.getElementById('submit-btn');
    const statusEl = document.getElementById('form-status');

    contactForm.addEventListener('submit', async e => {
      e.preventDefault();
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
      statusEl.textContent = '';

      try {
        const formData = new FormData(contactForm);
        const response = await fetch(contactForm.action, {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' }
        });

        if (response.ok) {
          statusEl.style.color = '#2e6f40';
          statusEl.textContent = 'Message sent! Thank you for reaching out.';
          contactForm.reset();
        } else {
          throw new Error('Submission failed');
        }
      } catch (err) {
        statusEl.style.color = '#a33b2e';
        statusEl.textContent = 'Could not send automatically. Please email jaybonieodiamar@gmail.com directly.';
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
      }
    });
  }
});