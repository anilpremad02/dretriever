const slug = new URLSearchParams(location.search).get('services');
const details = document.getElementById("details");
const moreGrid = document.getElementById("moreGrid");

const list = (items, icon) => items.map(t => `<li><i class="bi ${icon}"></i>${t}</li>`).join('');

async function loadService() {
  try {
    const res = await fetch("houseHelps.json");
    if (!res.ok) throw new Error(res.status);
    const services = await res.json();

    const s = services.find(x => x.slug == slug);
    if (!s){
        details.innerHTML = '<h2>Service  not found</h2><p class="sub">pick the service from <a href="index.html#services" class="link-cta">Service List</a>.</p>';
        return;
    }
     document.title = `${s.name} - Dretriever`;
     document.getElementById('breadcrumb-service-name').textContent = s.name;

    details.innerHTML = `
      <div class="detail__grid">
        <img class="detail__img" src="${encodeURI(s.image)}" alt="${s.name}">
        <div>
          <span class="eyebrow">Service details</span>
          <h1 class="detail__name">${s.name}</h1>
          ${s.title ? `<p class="detail__title">${s.title}</p>` : ''}
          <p class="lead">${s.description}</p>
          
        </div>
      </div>

      <div class="lists">
        <div class="box">
          <h3><i class="bi bi-check-circle-fill ok"></i> What's Included</h3>
          <ul>${list(s.included || [], 'bi-check2 ok')}</ul>
        </div>
        <div class="box">
          <h3><i class="bi bi-x-circle-fill no"></i> What's Not Included</h3>
          <ul>${list(s.notIncluded || [], 'bi-x no')}</ul>
        </div>
      </div>`;

    
    moreGrid.innerHTML = services.filter(x => x.slug != slug).slice(0, 20).map(p => `
      <a class="service" href="service.html?services=${p.slug}">
        <div class="service__img"><img src="${encodeURI(p.image)}" alt="${p.name}" loading="lazy"></div>
        <span>${p.name}</span>
      </a>`).join('');
 
}
catch(err){
    details.innerHTML ='<p>Could not load services</p>';
    console.error(err);
}
}
loadService();
