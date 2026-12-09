
const grid = document.getElementById('serviceGrid');

async function loadServices() {
  try {
    const res = await fetch('houseHelps.json');
    if (!res.ok) throw new Error(res.status);
    const services = await res.json();

    grid.innerHTML = services.map(s => `
      <a class="service" href="service.html?services=${s.slug}">
        <div class="service__img">
          <img src="${encodeURI(s.image)}" alt="${s.name}" loading="lazy">
        </div>
        <span>${ s.name}</span>
      </a>`).join('');
  } catch (err) {
    grid.innerHTML = '<p>Could not load services. Open the site with Live Server (not by double-clicking the file).</p>';
    console.error(err);
  }
}
loadServices();


const faqs = [
  ['What is Dretriever?', 'Dretriever is an on-demand home services app that sends trained, background-verified Dretriever Pros to your doorstep in minutes across 11 Indian cities.'],
  ['What is Dretriever Verified?', 'Every Pro is identity-checked, background-verified and trained on hotel-grade checklists before taking a booking.'],
  ['How quickly can a Dretriever Pro reach my home?', 'In most live localities a Pro can reach you in about 15 minutes after you book.'],
  ['How is Dretriever different from hiring house help directly?', 'No hunting, no no-shows: you get a trained, verified Pro on demand, with flat pricing and no long-term commitment.'],
  ['Can I book multiple services in one visit?', 'Yes. With an hourly booking you can stack any tasks into a single visit.'],
  ['Can I book a recurring service?', 'Yes. Contact our team to set up a recurring plan for your home or society.']
];
document.getElementById('faqList').innerHTML = faqs.map(([q, a], i) => `
  <details ${i === 0 ? 'open' : ''}>
    <summary>${q}<i class="bi bi-chevron-down"></i></summary>
    <p>${a}</p>
  </details>`).join('');


document.querySelectorAll('.faq details').forEach(d =>
  d.addEventListener('toggle', () => {
    if (d.open) document.querySelectorAll('.faq details').forEach(o => o !== d && (o.open = false));
  }));


document.getElementById('contactForm').addEventListener('submit', e => {
  e.preventDefault();
  document.getElementById('formMsg').textContent = 'Thanks! Our team will contact you shortly.';
  e.target.reset();
});

document.querySelectorAll('.navbar-panel a').forEach(a =>
  a.addEventListener("click", () => (document.getElementById('navToggle').checked = false)));


const preferReduceMotion = window.matchMedia('(prefer-reduce-motion: reduce)').matches;
 
function animateCounter(el){
  const target = Number(el.dataset.countTarget);
  const suffix = el.dataset.countSuffix || '';
  if(!Number.isFinite(target) || el.dataset.counted === 'true') return;
  el.dataset.counted = 'true';

  const format = n => n.toLocaleString('en-us') + suffix;

  if (preferReduceMotion) { el.textContent = format(target); return;}

  const duration = 1500;
  const start = performance.now();

  function step(now){
    const progress = Math.min((now - start)/duration,1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = format(Math.round(target * eased));
    if (progress < 1) requestAnimationFrame(step);
    else el.textContent = format(target);
  }
  requestAnimationFrame(step);
}

const counters = document.querySelectorAll('[data-count-target]');
if (counters.length && 'IntersectionObserver' in window){
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      }
    });
  }, {threshold: 0.25 });
  counters.forEach(c => observer.observe(c));
}

