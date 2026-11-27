/* =========================================================
   EDIT YOUR CONTENT HERE. The page renders itself from CONFIG.
   ========================================================= */
const CONFIG = {
  // Contact form: paste a Formspree / Web3Forms / your own backend URL.
  // While empty, the form opens the visitor's email app instead of pretending to send.
  formEndpoint: "",
  email: "ngahujesse@gmail.com",

  // Skill level: leave "" to hide, or set "Beginner" | "Intermediate" | "Advanced" once it is true for you.
  skills: [
    { title: "Programming", icon: "fa-code", items: [["Python",""],["JavaScript",""],["HTML5",""],["CSS3",""]] },
    { title: "Database Management", icon: "fa-database", items: [["MySQL",""],["SQL",""],["Database Design",""]] },
    { title: "Data and Analytics", icon: "fa-chart-simple", items: [["Microsoft Excel",""],["Power BI",""],["Data Analysis",""],["Data Visualization",""]] },
    { title: "ICT and Technology", icon: "fa-network-wired", items: [["Computer Networking",""],["Cybersecurity Fundamentals",""],["Hardware and Software Troubleshooting",""],["Information Systems",""]] },
    { title: "Tools", icon: "fa-screwdriver-wrench", items: [["Git",""],["GitHub",""],["Visual Studio Code",""],["Microsoft Office",""]] }
  ],

  // cat: web | software | data | python. Add a screenshot at the image path to replace the gradient thumbnail.
  projects: [
    { name: "Spy Glass Tech Business Website", cat: ["web"], icon: "fa-window-maximize", c: ["#3B82F6","#22D3EE"], image: "images/project1.jpg",
      desc: "A business website for a glass sales and installation business showcasing products, services, business information and contact options.",
      features: ["Product showcase","Glass services section","Responsive design","WhatsApp contact integration"],
      tech: ["HTML","CSS","JavaScript"], view: "https://spyglass-tech.netlify.app/", code: "#", demo: "" },
    { name: "School Past Papers Management System", cat: ["web","software"], icon: "fa-file-lines", c: ["#6366F1","#3B82F6"], image: "images/project2.jpg",
      desc: "An academic document management system that helps students and administrators manage examination past papers efficiently.",
      features: ["Registration, login and role-based access","Upload with approval workflow","Search, filter and download","Subject and class management"],
      tech: ["PHP","MySQL","HTML","CSS","JavaScript"], view: "#", code: "#", demo: "" },
    { name: "Data Analysis Dashboard", cat: ["data","python"], icon: "fa-chart-pie", c: ["#0EA5E9","#22D3EE"], image: "images/project3.png",
      desc: "A data analytics project that organizes, analyzes and visualizes datasets to generate meaningful insights.",
      features: ["Data cleaning and analysis","Charts and graphs","Interactive dashboards","Insight generation"],
      tech: ["Python","Excel","Power BI"], view: "#", code: "#", demo: "" },
    { name: "Student Marks and Grading System", cat: ["software","python"], icon: "fa-terminal", c: ["#2563EB","#06B6D4"], image: "images/project4.png",
      desc: "A Python application that processes student examination marks, assigns grades automatically, and calculates the mean score for each student and for the whole class.",
      features: ["Records and calculates student marks","Assigns grades automatically based on the marks"],
      tech: ["Python", "Username:guest", "Password:welcomeguest"], view: "https://student-marks-3gsh.onrender.com/login", code: "", demo: "" }
  ],
  filters: [["all","All Projects"],["web","Web Development"],["software","Software Development"],["data","Data Analytics"],["python","Python Projects"]],

  // Add real certificates only. file = image/PDF inside /certificates, preview = optional image.
  certificates: [
    { title: "Diploma in Information and Communication Technology", issuer: "Kabete National Polytechnic", date: "15 May 2026", file: "certificates/knpcert1.png", preview: "images/knpcert2.png" }
  ],

  // Leave empty to show the default message. Example entry:
  // { type:"Internship", org:"", role:"", duration:"", duties:["",""], skills:["",""] }
  experience: [],

  interests: [
    ["fa-brain","Artificial Intelligence","Exploring how machine learning can automate and improve decisions."],
    ["fa-laptop-code","Software Engineering","Writing clean, maintainable software built to last."],
    ["fa-globe","Web Application Development","Building responsive, user-friendly web apps."],
    ["fa-chart-line","Data Science","Turning raw data into insight."],
    ["fa-shield-halved","Cybersecurity","Protecting systems and data."],
    ["fa-cloud","Cloud Computing","Deploying and scaling solutions in the cloud."],
    ["fa-database","Database Systems","Designing reliable, efficient data storage."]
  ]
};

/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;" }[c]));
const isPlaceholder = u => !u || u === "#" || u.startsWith("[");

/* ---------- render ---------- */
$("#skillGrid").innerHTML = CONFIG.skills.map(g => `
  <div class="skill-card reveal"><h3><i class="fa-solid ${g.icon}"></i>${esc(g.title)}</h3>
  <div class="chips">${g.items.map(([n, l]) => `<span class="chip">${esc(n)}${l ? `<small>${esc(l)}</small>` : ""}</span>`).join("")}</div></div>`).join("");

$("#filters").innerHTML = CONFIG.filters.map(([k, l], i) =>
  `<button data-f="${k}" class="${i ? "" : "on"}" aria-pressed="${!i}">${l}</button>`).join("");

const btn = (url, label) => isPlaceholder(url)
  ? `<a href="#projects" title="Link not added yet" aria-disabled="true">${label}</a>`
  : `<a href="${esc(url)}" target="_blank" rel="noopener">${label}</a>`;

$("#projectGrid").innerHTML = CONFIG.projects.map(p => `
  <article class="proj reveal" data-cat="${p.cat.join(" ")}">
    <div class="thumb" style="--c1:${p.c[0]};--c2:${p.c[1]}"><i class="fa-solid ${p.icon}"></i>
      ${p.image ? `<img src="${p.image}" alt="Screenshot of ${esc(p.name)}" loading="lazy" onerror="this.remove()">` : ""}</div>
    <div class="proj-body"><h3>${esc(p.name)}</h3><p>${esc(p.desc)}</p>
      <ul>${p.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
      <div class="chips">${p.tech.map(t => `<span class="chip">${esc(t)}</span>`).join("")}</div>
      <div class="links">${btn(p.view, "View Project")}${btn(p.code, "View Source Code")}${p.demo ? btn(p.demo, "Live Demo") : ""}</div></div>
  </article>`).join("");

$("#certGrid").innerHTML = CONFIG.certificates.map(c => `
  <div class="cert reveal"><div class="prev">${c.preview ? `<img src="${c.preview}" alt="Preview of ${esc(c.title)}" loading="lazy">` : `<i class="fa-solid fa-award fa-2x"></i>`}</div>
  <h3>${esc(c.title)}</h3><p>${esc(c.issuer)}</p><p>${esc(c.date)}</p>
  ${c.file ? `<a href="${c.file}" target="_blank" rel="noopener">View Certificate</a>` : `<a href="#certificates" aria-disabled="true">View Certificate (add file)</a>`}</div>`).join("");

$("#timeline").innerHTML = CONFIG.experience.length ? CONFIG.experience.map(e => `
  <div class="t-item reveal"><small>${esc(e.type)} · ${esc(e.duration)}</small><h3>${esc(e.role)}</h3><p>${esc(e.org)}</p>
  <ul>${e.duties.map(d => `<li>${esc(d)}</li>`).join("")}</ul>
  <div class="chips" style="margin-top:10px">${e.skills.map(s => `<span class="chip">${esc(s)}</span>`).join("")}</div></div>`).join("")
  : `<div class="t-item reveal"><small>Practical foundation</small><h3>Learning by building</h3>
  <p>My experience so far comes from academic study and hands-on projects: a business website, a past papers management system, and data analysis work. I'm actively seeking industrial attachment, internship and freelance opportunities to grow professionally.</p></div>`;

$("#interestGrid").innerHTML = CONFIG.interests.map(([i, t, d]) =>
  `<div class="interest reveal"><i class="fa-solid ${i}"></i><h3>${t}</h3><p>${d}</p></div>`).join("");

/* ---------- project filters ---------- */
$("#filters").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  $$("#filters button").forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
  $$(".proj").forEach(p => { p.hidden = b.dataset.f !== "all" && !p.dataset.cat.split(" ").includes(b.dataset.f); });
});

/* ---------- theme ---------- */
const root = document.documentElement, themeBtn = $("#theme");
const setTheme = t => { root.dataset.theme = t; themeBtn.innerHTML = `<i class="fa-solid fa-${t === "dark" ? "moon" : "sun"}"></i>`; try { localStorage.setItem("theme", t); } catch {} };
let saved; try { saved = localStorage.getItem("theme"); } catch {}
setTheme(saved || "dark");
themeBtn.onclick = () => setTheme(root.dataset.theme === "dark" ? "light" : "dark");

/* ---------- mobile menu ---------- */
const menu = $("#menu"), burger = $("#burger");
const toggleMenu = open => { menu.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); burger.innerHTML = `<i class="fa-solid fa-${open ? "xmark" : "bars"}"></i>`; };
burger.onclick = () => toggleMenu(!menu.classList.contains("open"));
$$("#menu a").forEach(a => a.onclick = () => toggleMenu(false));
addEventListener("keydown", e => e.key === "Escape" && toggleMenu(false));

/* ---------- reveal + active section ---------- */
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .12 });
$$(".reveal").forEach(el => io.observe(el));

const links = $$("#menu a");
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach(s => spy.observe(s));

/* ---------- scroll progress + back to top ---------- */
const bar = $("#progress"), topBtn = $("#top");
addEventListener("scroll", () => {
  const h = document.documentElement;
  bar.style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
  topBtn.classList.toggle("show", h.scrollTop > 600);
}, { passive: true });
topBtn.onclick = () => scrollTo({ top: 0, behavior: "smooth" });

/* ---------- contact form ---------- */
const form = $("#form"), msg = $("#formMsg");
form.addEventListener("submit", async e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  if (!d.name || !/^\S+@\S+\.\S+$/.test(d.email) || !d.subject || !d.message) {
    msg.className = "err"; msg.textContent = "Please complete every field with a valid email address."; return;
  }
  if (!CONFIG.formEndpoint) {
    // No backend configured: be honest and fall back to the visitor's email app.
    location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(d.subject)}&body=${encodeURIComponent(d.message + "\n\n" + d.name + " (" + d.email + ")")}`;
    msg.className = ""; msg.textContent = "Form service not connected yet, so your email app was opened to send this message."; return;
  }
  try {
    const r = await fetch(CONFIG.formEndpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(d) });
    if (!r.ok) throw 0;
    form.reset(); msg.className = "ok"; msg.textContent = "Message sent. Thank you, I'll reply soon.";
  } catch { msg.className = "err"; msg.textContent = "Message could not be sent. Email me directly at " + CONFIG.email + "."; }
});

$("#year").textContent = new Date().getFullYear();
