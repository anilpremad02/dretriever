
const grid = document.getElementById("serviceGrid");
const dialog = document.getElementById("serviceDialog");

async function loadServices() {
  try {
    const res = await fetch("houseHelps.json");
    if (!res.ok) throw new Error(res.status);
    const services = await res.json();

    grid.innerHTML = services
      .map(
        (s, i) => `
      <button class="service" data-index="${i}">
        <div class="service__img">
        <img src="${encodeURI(s.image)}" alt="${s.name}" loading="lazy">
      </div>
        <span>${s.short || s.name}</span>
      </button>`,
      )
      .join("");

    
    grid.addEventListener("click", (e) => {
      const card = e.target.closest(".service");
      if (!card) return;
      const s = services[card.dataset.index];
      const img = document.getElementById("dImg");
      img.hidden =false;
      img.src = encodeURI(s.image);
      img.alt = s.name;
       document.getElementById("dName").textContent = s.name;
      document.getElementById("dTitle").textContent = s.title;
      document.getElementById("dDesc").textContent = s.description;
      dialog.showModal();
    });
  } catch (err) {
    grid.innerHTML =
      "<p>Could not load services. Open the site with Live Server (not by double-clicking the file).</p>";
    console.error(err);
  }
}
loadServices();


dialog.querySelector(".dialog__close").onclick = () => dialog.close();
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) dialog.close();
});
dialog.querySelector(".dialog__btn").onclick = () => dialog.close();


const faqs = [
  [
    "What is Dretriever?",
    "Dretriever is an on-demand home services app that sends trained, background-verified Dretriever Pros to your doorstep in minutes across 11 Indian cities.",
  ],
  [
    "What is Dretriever Verified?",
    "Every Pro is identity-checked, background-verified and trained on hotel-grade checklists before taking a booking.",
  ],
  [
    "How quickly can a Dretriever Pro reach my home?",
    "In most live localities a Pro can reach you in about 15 minutes after you book.",
  ],
  [
    "How is Dretriever different from hiring house help directly?",
    "No hunting, no no-shows: you get a trained, verified Pro on demand, with flat pricing and no long-term commitment.",
  ],
  [
    "Can I book multiple services in one visit?",
    "Yes. With an hourly booking you can stack any tasks into a single visit.",
  ],
  [
    "Can I book a recurring service?",
    "Yes. Contact our team to set up a recurring plan for your home or society.",
  ],
];
document.getElementById("faqList").innerHTML = faqs
  .map(
    ([q, a], i) => `
  <details ${i === 0 ? "open" : ""}>
    <summary>${q}<i class="bi bi-chevron-down"></i></summary>
    <p>${a}</p>
  </details>`,
  )
  .join("");


document.querySelectorAll(".faq details").forEach((d) =>
  d.addEventListener("toggle", () => {
    if (d.open)
      document
        .querySelectorAll(".faq details")
        .forEach((o) => o !== d && (o.open = false));
  }),
);


document.getElementById("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("formMsg").textContent =
    "Thanks! Our team will contact you shortly.";
  e.target.reset();
});
