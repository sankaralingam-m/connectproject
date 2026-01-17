// main.js — interactions & animations for Connect site

document.addEventListener('DOMContentLoaded', function () {
  /* ---------------------------
     Page links: smooth fade-out transition when navigating
  ---------------------------- */
  document.querySelectorAll('a[href]').forEach(link => {
    // only for same-origin local html pages
    const href = link.getAttribute('href');
    if (!href || href.startsWith('mailto:') || href.startsWith('#') || link.target === '_blank') return;
    link.addEventListener('click', function (e) {
      // keep external links
      if (href.startsWith('http') && !href.includes(location.hostname)) return;
      e.preventDefault();
      document.body.style.transition = 'opacity .28s ease, transform .28s ease';
      document.body.style.opacity = '0';
      document.body.style.transform = 'translateY(6px)';
      setTimeout(() => { location.href = href; }, 260);
    });
  });

  // make sure page fade-in plays on load
  window.setTimeout(() => { document.body.classList.add('loaded') }, 10);

  /* ---------------------------
     Navbar shrink on scroll
  ---------------------------- */
  const navbar = document.getElementById('mainNavbar');
  const onScroll = () => {
    if (window.scrollY > 60) navbar.classList.add('shrink');
    else navbar.classList.remove('shrink');

    // back to top btn
    const b = document.getElementById('backToTop');
    if (b) b.style.display = window.scrollY > 300 ? 'block' : 'none';
  };
  window.addEventListener('scroll', onScroll);
  onScroll();

  // Back to top
  const back = document.getElementById('backToTop');
  if (back) back.addEventListener('click', () => window.scrollTo({top:0, behavior:'smooth'}));

  /* ---------------------------
     Scroll reveal using IntersectionObserver
  ---------------------------- */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(ent => {
      if (ent.isIntersecting) {
        ent.target.classList.add('revealed');
        // optional: unobserve to trigger only once
        observer.unobserve(ent.target);
      }
    });
  }, { threshold: 0.16 });

  document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale').forEach(el => observer.observe(el));

  /* ---------------------------
     Carousel: ensure continuous autoplay + pause on hover + swipe
  ---------------------------- */
  const heroCarouselEl = document.querySelector('#heroCarousel');
  if (heroCarouselEl) {
    const carousel = new bootstrap.Carousel(heroCarouselEl, {
      interval: 2000,
      ride: 'carousel',
      pause: false,
      touch: true
    });
    // pause on hover, resume on mouseleave
    heroCarouselEl.addEventListener('mouseenter', () => carousel.pause());
    heroCarouselEl.addEventListener('mouseleave', () => carousel.cycle());
  }

  /* ---------------------------
     Mentor search filter
  ---------------------------- */
  const mentorSearch = document.getElementById('mentorSearch');
  if (mentorSearch) {
    mentorSearch.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      const cards = document.querySelectorAll('#mentorsGrid .col-md-4');
      cards.forEach(card => {
        const text = card.innerText.toLowerCase();
        if (!q || text.includes(q)) card.style.display = '';
        else card.style.display = 'none';
      });
    });
  }

  /* ---------------------------
     Mentor modal (preview)
  ---------------------------- */
  const MENTORS = [
  { id: "m1", name: "Dr. Priya Ram", field: "Radiology", qualification: "MBBS, MD Radiology", experience: 5, bio: "Diagnostic radiologist focused on imaging and patient-centred reporting. Works at City Diagnostic Centre.", location: "Chennai", availability: "Weekends" },
  { id: "m2", name: "Dr. Karthik Menon", field: "Radiology", qualification: "MBBS, MD Radiology", experience: 8, bio: "Interventional radiologist with 8 years at a tertiary care hospital. Offers practical career advice.", location: "Bengaluru", availability: "Weeknights" },
  { id: "m3", name: "Dr. Arjun Kumar", field: "Physiotherapy", qualification: "BPT, MPT", experience: 7, bio: "Neuro-rehabilitation specialist. Works with stroke and sports injury patients.", location: "Hyderabad", availability: "Weekends" },
  { id: "m4", name: "Dr. Sneha Patel", field: "MBBS", qualification: "MBBS", experience: 3, bio: "Junior clinician in a multi-speciality hospital; shares real classroom-to-practice differences.", location: "Mumbai", availability: "Weeknights" },
  { id: "m5", name: "Mr. Rahul Verma", field: "AI", qualification: "B.Tech, M.Tech (AI)", experience: 4, bio: "AI engineer building ML products at a startup. Explains career paths from college to industry.", location: "Delhi", availability: "Weekends" },
  { id: "m6", name: "Dr. Meera Joshi", field: "Biotechnology", qualification: "BSc, MSc, PhD (Biotech)", experience: 6, bio: "Researcher in biotech with industry and lab experience. Great for students interested in research.", location: "Pune", availability: "Weeknights" }
];
function createMentorCard(m){
  const card = el(`<div class="card mentor">
    <div class="top">
      <div>
        <h3>${m.name}</h3>
        <div class="muted">${m.qualification} • ${m.experience} yrs • ${m.location}</div>
      </div>
      <div style="display:flex;flex-direction:column;gap:6px;align-items:flex-end;">
        <button class="fav-btn" data-id="${m.id}" title="Save favorite">☆</button>
        <div class="tag">${m.field}</div>
      </div>
    </div>
    <p class="bio">${m.bio}</p>
    <div class="card-actions">
      <div class="muted small">Avail: ${m.availability}</div>
      <div class="action-row">
        <button class="small-btn outline view-btn" data-id="${m.id}">View</button>
        <button class="small-btn primary request-btn" data-name="${m.name}">Request</button>
      </div>
    </div>
  </div>`);
  const favBtn = card.querySelector('.fav-btn');
  if (getFavorites().includes(m.id)){ favBtn.textContent='★'; favBtn.classList.add('active'); }
  favBtn.addEventListener('click', ()=> toggleFav(m.id, favBtn));
  card.querySelector('.view-btn').addEventListener('click', ()=> openMentorDetail(m.id));
  card.querySelector('.request-btn').addEventListener('click', ()=> openRequest(m.name));
  return card;
}

  
  /* ---------------------------
     Login / Signup forms: validation + password match
  ---------------------------- */
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!this.checkValidity()) { this.classList.add('was-validated'); return; }
      showToast('Logged in', 'Welcome back!');
    });
  }

  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const p = document.getElementById('spassword').value;
      const c = document.getElementById('sconfirm').value;
      if (p.length < 6) {
        showToast('Error', 'Password should be at least 6 characters', true);
        return;
      }
      if (p !== c) {
        showToast('Error', 'Passwords do not match', true);
        return;
      }
      if (!this.checkValidity()) { this.classList.add('was-validated'); return; }
      showToast('Signed up', 'Welcome to Connect!');
      this.reset();
    });
  }

  /* ---------------------------
     Load more mentors button (front-end stub)
  ---------------------------- */
  const loadMore = document.getElementById('loadMoreMentors');
  if (loadMore) {
    loadMore.addEventListener('click', () => {
      loadMore.innerText = 'Loading...';
      setTimeout(() => {
        loadMore.innerText = 'Load More';
        showToast('Loaded', 'More mentors loaded (placeholder)');
      }, 700);
    });
  }

  /* ---------------------------
     Explore path buttons
  ---------------------------- */
  document.querySelectorAll('.explore-path').forEach(b => {
    b.addEventListener('click', function () {
      const t = this.dataset.title || 'Path';
      showToast('Explore', `Opening ${t} (placeholder)`);
    });
  });

  /* ---------------------------
     Small helper: toast notifications
  ---------------------------- */
  function showToast(title, body, isError = false){
    // create ephemeral toast
    const t = document.createElement('div');
    t.className = 'position-fixed top-0 end-0 p-3';
    t.style.zIndex = 2000;
    t.innerHTML = `
      <div class="toast align-items-center text-bg-${isError ? 'danger' : 'primary'} border-0 show" role="alert">
        <div class="d-flex">
          <div class="toast-body text-white"><strong>${title}</strong><div style="opacity:.95;font-size:.95rem">${body}</div></div>
          <button type="button" class="btn-close btn-close-white me-2 m-auto"></button>
        </div>
      </div>
    `;
    document.body.appendChild(t);
    t.querySelector('.btn-close').addEventListener('click', ()=> t.remove());
    setTimeout(()=> t.remove(), 2800);
  }

  /* ---------------------------
     Load more mentors (demo) — could dynamically append cards
  ---------------------------- */

  /* ---------------------------
     tiny accessibility: focus visible on keyboard nav
  ---------------------------- */
  document.addEventListener('keyup', (e) => {
    if (e.key === 'Tab') document.body.classList.add('user-is-tabbing');
  });

});
