/* =====================================================
   1. YOUR DETAILS: edit this part to update the website
   ===================================================== */
const me = {
  email: "",     // e.g. "you@example.com"
  github: "",    // full profile URL
  linkedin: "",  // full profile URL
  resume: "",    // e.g. "assets/resume.pdf"
};

// [group, [[skill, level]]]  Levels: 1 planned, 2 learning, 3 practising. Delete what you don't know.
const skills = [
  ["Programming", [["C",2],["Python",2],["Java",1],["JavaScript",2]]],
  ["Web development", [["HTML",2],["CSS",2],["JavaScript",2]]],
  ["CS fundamentals", [["Data Structures and Algorithms",1],["Object-Oriented Programming",1],["DBMS",1],["Computer Networks",1],["Operating Systems",1]]],
  ["Tools", [["Git and GitHub",1],["VS Code",2],["MySQL",1],["Linux basics",1]]]
];

// Replace samples with genuine achievements, then set sample: false
const achievements = [
  { cat: "Academic", title: "Academic award or recognition", text: "Ideas: good semester result, subject topper, department recognition." },
  { cat: "Programming", title: "Coding practice milestone", text: "Ideas: HackerRank problems, coding contest, algorithm challenge." },
  { cat: "Projects", title: "Completed project", text: "Ideas: portfolio, calculator, Python or database mini project." },
  { cat: "Events", title: "Technical event", text: "Ideas: hackathon, workshop, project or paper presentation." },
  { cat: "Learning", title: "Course or certification", text: "Ideas: NPTEL or online course, new programming language." },
  { cat: "Leadership", title: "Community contribution", text: "Ideas: volunteering, coding club, peer-learning session." }
].map(a => ({ date: "[Month / academic year]", link: "", proof: "", sample: true, ...a }));

// [title, description, technologies]
const projects = [
  ["Personal Portfolio Website", "A responsive site presenting my learning journey.", "HTML, CSS, JavaScript"],
  ["Simple Calculator", "Basic arithmetic with a clean keypad.", "HTML, CSS, JavaScript"],
  ["Student Record System", "Add, search and update student records.", "Python"],
  ["To-Do List", "Add, complete and remove daily tasks.", "JavaScript"],
  ["Library Management System", "Track books, members and issue dates.", "Python, MySQL"],
  ["Number Guessing Game", "Guess a random number using hints.", "Python"],
  ["Tic-Tac-Toe", "A two-player browser game.", "HTML, CSS, JavaScript"]
].map(([title, text, tech]) => ({ title, text, tech, image: "", code: "", demo: "" }));

const certificates = ["Programming", "Python", "Web Development", "Database", "Technical Workshop", "Online Course"]
  .map(name => ({ title: name + " certificate (sample)", issuer: "[Organisation]", date: "[Completion date]", image: "" }));

// [type of activity, details]
const activities = ["College workshop", "Technical seminar", "Coding bootcamp", "Hackathon", "Department activity", "Tech fest", "Volunteering", "Peer-learning session"]
  .map(type => [type, "[Sample] Add event name, date and what you did."]);

/* =====================================================
   2. BUILD THE PAGE FROM THE DATA ABOVE
   ===================================================== */
const $ = id => document.getElementById(id);

// Makes a simple placeholder picture with a label
function placeholder(label) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240"><rect width="100%" height="100%" fill="#3B2F86"/><text x="50%" y="50%" fill="#F9CFE6" font-size="20" text-anchor="middle">${label}</text></svg>`;
  return "data:image/svg+xml," + encodeURIComponent(svg);
}
const picture = (src, label) => `<img src="${src || placeholder(label)}" alt="${label}">`;

$("emailText").textContent = me.email || "[add your email]";
$("year").textContent = new Date().getFullYear();

const levels = ["", "Planned", "Learning", "Practising"];
$("skillList").innerHTML = skills.map(([group, list]) => `<article class="card"><h3>${group}</h3>` +
  list.map(([name, n]) => `<div class="skill"><span>${name}</span><small>${levels[n]}</small></div><progress max="3" value="${n}" aria-label="${name}: ${levels[n]}"></progress>`).join("") +
  `</article>`).join("");

function showAchievements(category) {
  $("achievementList").innerHTML = achievements
    .filter(a => category === "All" || a.cat === category)
    .map(a => `<article class="card">${picture(a.proof, "Proof: " + a.title)}
      <span class="tag">${a.cat}${a.sample ? " · Sample" : ""}</span>
      <h3>${a.title}</h3><p>${a.text}</p><p><small>${a.date}</small></p>
      <div class="actions"><button class="btn alt" data-view="${a.proof}" data-title="${a.title}">View proof</button>
      ${a.link ? `<a class="btn" href="${a.link}" target="_blank" rel="noopener">Open link</a>` : ""}</div></article>`).join("");
}
["All", ...achievements.map(a => a.cat)].forEach((cat, i) => {
  const button = document.createElement("button");
  button.className = "btn" + (i === 0 ? " on" : "");
  button.textContent = cat;
  button.onclick = () => {
    document.querySelectorAll("#filters .btn").forEach(b => b.classList.toggle("on", b === button));
    showAchievements(cat);
  };
  $("filters").appendChild(button);
});
showAchievements("All");

$("projectList").innerHTML = projects.map(p => `<article class="card">${picture(p.image, "Preview: " + p.title)}
  <h3>${p.title}</h3><p>${p.text}</p><p><span class="tag">${p.tech}</span></p>
  <div class="actions"><button class="btn" data-url="${p.code}" data-missing="GitHub repository">GitHub</button>
  <button class="btn alt" data-url="${p.demo}" data-missing="live demo">Live demo</button></div></article>`).join("");

$("certList").innerHTML = certificates.map(c => `<article class="card"><h3>${c.title}</h3><p>${c.issuer}<br>${c.date}</p>
  <div class="actions"><button class="btn" data-view="${c.image}" data-title="${c.title}">View certificate</button></div></article>`).join("");

$("activityList").innerHTML = activities.map(([type, text]) => `<li><h3>${type}</h3><p>${text}</p></li>`).join("");

/* =====================================================
   3. INTERACTIONS
   ===================================================== */
let toastTimer;
function toast(message) {
  $("toast").textContent = message;
  $("toast").style.display = "block";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").style.display = "none", 3000);
}

// One click listener handles links, resume and certificate preview
document.addEventListener("click", e => {
  const el = e.target.closest("button");
  if (!el) return;
  if (el.dataset.link || el.dataset.url !== undefined) {
    const url = el.dataset.link ? me[el.dataset.link] : el.dataset.url;
    if (url) window.open(url, "_blank", "noopener");
    else toast(`Add your ${el.dataset.link || el.dataset.missing} link in js/script.js`);
  }
  if (el.dataset.view !== undefined) {
    $("previewTitle").textContent = el.dataset.title;
    $("previewImg").src = el.dataset.view || placeholder("Add your certificate image");
    $("previewImg").alt = el.dataset.title;
    $("preview").showModal();
  }
});

$("resumeBtn").onclick = () => {
  if (!me.resume) return toast("Add your resume path in js/script.js");
  const a = document.createElement("a");
  a.href = me.resume;
  a.download = "";
  a.click();
};

// Mobile menu
function setMenu(open) {
  $("navLinks").classList.toggle("open", open);
  $("menuBtn").setAttribute("aria-expanded", open);
}
$("menuBtn").onclick = () => setMenu(!$("navLinks").classList.contains("open"));
$("navLinks").onclick = () => setMenu(false);

// Dark / light mode (remembered if the browser allows it)
$("themeBtn").onclick = () => {
  const light = document.body.classList.toggle("light");
  try { localStorage.setItem("theme", light ? "light" : "dark"); } catch (e) {}
};
try { if (localStorage.getItem("theme") !== "dark") document.body.classList.add("light"); } catch (e) {}

// Active nav link and back-to-top button
function onScroll() {
  let current = "home";
  document.querySelectorAll("#navLinks a").forEach(link => {
    const id = link.getAttribute("href").slice(1);
    if ($(id).getBoundingClientRect().top <= 150) current = id;
  });
  if (innerHeight + scrollY >= document.body.scrollHeight - 5) current = "contact";
  document.querySelectorAll("#navLinks a").forEach(a => a.classList.toggle("active", a.hash === "#" + current));
  $("topBtn").style.display = scrollY > 500 ? "block" : "none";
}
addEventListener("scroll", onScroll);
onScroll();
$("topBtn").onclick = () => scrollTo({ top: 0, behavior: "smooth" });

// Reveal headings and grids while scrolling
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  }));
  document.querySelectorAll("section:not(.hero) > *").forEach(el => {
    el.classList.add("reveal");
    observer.observe(el);
  });
}

// Typing animation
const words = ["learning to code.", "curious about technology.", "building small projects."];
let word = 0, count = 0, deleting = false;
function type() {
  count += deleting ? -1 : 1;
  $("typed").textContent = words[word].slice(0, count);
  let wait = deleting ? 40 : 90;
  if (count === words[word].length) { deleting = true; wait = 1400; }
  if (count === 0) { deleting = false; word = (word + 1) % words.length; }
  setTimeout(type, wait);
}
type();

// Contact form validation (nothing is sent to a server)
$("contactForm").onsubmit = e => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(e.target));
  const say = text => $("formStatus").textContent = text;
  if (Object.values(data).some(v => !v.trim())) return say("Please fill in all four fields.");
  if (!/^\S+@\S+\.\S+$/.test(data.email)) return say("Enter a valid email, like name@example.com.");
  if (!me.email) return say("Your details are valid, but no receiving email is set up yet.");
  location.href = `mailto:${me.email}?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(data.message + "\n\nFrom: " + data.name + " (" + data.email + ")")}`;
  say("Opening your email app. Press send there to deliver the message.");
};

/* =====================================================
   4. BACKGROUND TILES AND EXTRA EFFECTS
   ===================================================== */
// Create floating tiles with random size, position and speed
for (let i = 0; i < (innerWidth < 700 ? 12 : 24); i++) {
  const tile = document.createElement("span");
  const size = 30 + Math.random() * 80;
  const time = 14 + Math.random() * 18;
  tile.style.cssText = `width:${size}px;height:${size}px;left:${Math.random() * 100}%;animation-duration:${time}s;animation-delay:-${Math.random() * time}s`;
  $("tiles").appendChild(tile);
}

// Bar at the top shows how far you have scrolled
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("progress").style.width = (scrollY / max) * 100 + "%";
});

// Cards tilt towards the mouse (achievement filters create new cards, so listen on the page)
document.addEventListener("mousemove", e => {
  const card = e.target.closest(".card");
  if (!card) return;
  const box = card.getBoundingClientRect();
  const x = (e.clientX - box.left) / box.width - 0.5;
  const y = (e.clientY - box.top) / box.height - 0.5;
  card.style.transform = `perspective(700px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-6px)`;
});
document.addEventListener("mouseout", e => {
  const card = e.target.closest(".card");
  if (card && !card.contains(e.relatedTarget)) card.style.transform = "";
});
