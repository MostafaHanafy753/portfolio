 const $ = (s) => document.querySelector(s);
const skills = {
  "Backend Development": [
    "PHP",
    "Laravel",
    "CodeIgniter",
    "HMVC",
    "RESTful APIs",
    "JWT Authentication",
    "MVC Architecture",
  ],
  "Databases & Caching": [
    "MySQL",
    "MongoDB",
    "Redis",
    "Database Design",
    "Query Optimization",
  ],
  "DevOps & Infrastructure": [
    "AWS",
    "Linux",
    "Git",
    "CI/CD Fundamentals",
  ],
  "Testing & Security": [
    "Unit Testing",
    "Web Security Research",
    "Authentication & Authorization",
    "Secure API Development",
  ],
  Frontend: [
    "JavaScript",
    "Vue.js",
    "HTML5",
    "CSS3",
    "Bootstrap",
    "Inertia.js",
  ],
};
const icons = ["⚙️", "🗄️", "☁️", "🛡️", "🖥️"];
$("#sk").innerHTML = Object.entries(skills)
  .map(
    ([k, v], i) =>
      `<div class="g"><h3><span>${icons[i]}</span>${k.replace(
        "&",
        "&amp;"
      )}</h3><div class="chips">${v
        .map(
          (x) => `<span class="chip">${x.replace("&", "&amp;")}</span>`
        )
        .join("")}</div></div>`
  )
  .join("");
const jobs = [
  [
    "AL Mayaar – Backend Developer",
    "2025 – Present | Iraq",
    null,
    [
      "Contributed to large-scale government web systems serving Iraqi public sector operations.",
      "Developed and maintained backend services using PHP and Laravel.",
      "Worked on Wataniya Taxi, a national ride-hailing platform in Iraq.",
      "Built and optimized reliable APIs supporting real-time platform operations.",
      "Managed MySQL databases and focused on application performance, availability, and security.",
    ],
  ],
  [
    "SoftoIO – Backend Developer",
    "January 2024 – 2025",
    "International software development company operating across Turkey, Germany, and Saudi Arabia.",
    [
      "Contributed to software development projects focused on e-commerce and digital retail platforms.",
      "Worked on backend application development and business functionality.",
      "Helped build and maintain scalable web solutions.",
    ],
  ],
  [
    "Apes Smart Solution – Software Developer",
    "November 2022 – 2024 | Giza, Egypt",
    null,
    [
      "Developed web applications using PHP and Vue.js.",
      "Worked on frontend and backend functionality.",
      "Built dynamic interfaces and integrated them with backend services.",
      "Maintained and improved existing applications.",
    ],
  ],
  [
    "Instant – Full Stack Developer",
    "January 2021 – August 2022 | Giza, Egypt",
    null,
    [
      "Developed and maintained applications using PHP and Laravel.",
      "Designed database structures and application architecture.",
      "Managed frontend and backend development.",
      "Implemented business logic and application features.",
    ],
  ],
];
$("#tl").innerHTML = jobs
  .map(
    (j) =>
      `<article class="g"><h3>${j[0]}</h3><div class="m">${j[1]}</div>${
        j[2]
          ? `<p class="mu" style="font-size:.9rem;margin-bottom:8px">${j[2]}</p>`
          : ""
      }<ul>${j[3].map((x) => `<li>${x}</li>`).join("")}</ul></article>`
  )
  .join("");
const P = [
  [
    "Wataniya Taxi",
    "Ride-Hailing",
    "Ride-Hailing / Transportation",
    "A national ride-hailing platform in Iraq. Contributed to backend development and API optimization for a large-scale transportation platform, supporting reliable application operations and real-time business workflows.",
    null,
    "PHP, Laravel, MySQL, REST APIs",
  ],
  [
    "Government Systems",
    "Enterprise",
    "Enterprise / Government",
    "Contributed to the development and maintenance of large-scale government systems serving Iraqi public sector operations.",
    null,
    "PHP, Laravel, MySQL",
  ],
  [
    "EventBeez",
    "Mobile",
    "Mobile Application / Event Management",
    "A mobile application for organizing and managing medical conferences and workshops on iOS and Android. Integrated with a Laravel backend, implementing event scheduling, user authentication, and secure communication using JWT. Configured CORS and supported deployment.",
    null,
    "PHP, Laravel, MySQL, JWT, AWS, Git",
  ],
  [
    "Riya E-commerce",
    "E-commerce",
    "E-commerce",
    "Scalable e-commerce functionality using Laravel and Vue.js, with Inertia.js for seamless SPA experiences.",
    [
      "Designed RESTful APIs",
      "Product management and authentication",
      "Payment gateway integration",
      "Shopping cart and checkout workflows",
      "Backend and database optimization",
    ],
    "Laravel, PHP, Vue.js, Inertia.js, MySQL",
  ],
  [
    "Multi-Vendor E-commerce",
    "E-commerce",
    "E-commerce / Marketplace",
    "A multi-vendor marketplace with advanced business functionality.",
    [
      "Multi-authentication for Admin, Vendors, and Users",
      "Multi-vendor product management",
      "Advanced coupon system",
      "Multiple payment gateways",
      "Configurable shipping rules",
      "Product and order management",
    ],
    "PHP, Laravel, MySQL",
  ],
  [
    "Invoice Management System",
    "Business",
    "Business Management",
    "An invoice management platform that enables businesses to create and manage invoices, generate PDF documents, track payments, and send payment reminders.",
    null,
    "PHP, Laravel, MySQL, PDF Generation",
  ],
  [
    "Native PHP E-commerce",
    "E-commerce",
    "E-commerce",
    "An e-commerce website built with native PHP and Bootstrap.",
    [
      "Admin dashboard",
      "Product, category, subcategory, and brand management",
      "User authentication",
      "Shopping cart",
      "Order management",
    ],
    "PHP, MySQL, Bootstrap, JavaScript",
  ],
];
const cats = ["All", ...new Set(P.map((p) => p[1]))];
function draw(c) {
  $("#pg").innerHTML = P.filter((p) => c == "All" || p[1] == c)
    .map(
      (p, i) =>
        `<article class="g pc"><div class="pv">${p[0].toUpperCase()}</div><div class="pb"><div class="cat">${
          p[2]
        }</div><h3>${p[0]}</h3><p>${p[3]}</p>${
          p[4]
            ? `<ul>${p[4].map((x) => `<li>${x}</li>`).join("")}</ul>`
            : ""
        }<div class="chips">${p[5]
          .split(", ")
          .map((t) => `<span class="chip">${t}</span>`)
          .join(
            ""
          )}</div><div class="pl">Live link: <em>to be added</em></div></div></article>`
    )
    .join("");
}
$("#fl").innerHTML = cats
  .map(
    (c, i) =>
      `<button type="button" aria-pressed="${i == 0}">${c}</button>`
  )
  .join("");
$("#fl").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  [...$("#fl").children].forEach((x) =>
    x.setAttribute("aria-pressed", x == b)
  );
  draw(b.textContent);
};
draw("All");
// theme
const R = document.documentElement,
  tg = $("#tg");
function th(t) {
  R.dataset.theme = t;
  tg.textContent = t == "dark" ? "☾" : "☀";
}
tg.onclick = () => th(R.dataset.theme == "dark" ? "light" : "dark");
// scroll reveal
const io = new IntersectionObserver(
  (es) =>
    es.forEach(
      (e) =>
        e.isIntersecting &&
        (e.target.classList.add("in"), io.unobserve(e.target))
    ),
  { threshold: 0.08 }
);
document.querySelectorAll(".rv").forEach((e) => io.observe(e));
setTimeout(
  () =>
    document
      .querySelectorAll(".rv")
      .forEach((e) => e.classList.add("in")),
  2500
);
// active nav
const so = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting)
        document
          .querySelectorAll("#nav a")
          .forEach((a) =>
            a.classList.toggle(
              "on",
              a.getAttribute("href") == "#" + e.target.id
            )
          );
    }),
  { rootMargin: "-45% 0px -50% 0px" }
);
document
  .querySelectorAll("main section[id]")
  .forEach((s) => so.observe(s));
// CV (placeholder until file is provided)
const CV_URL = "";
$("#cv").onclick = () => {
  if (CV_URL) {
    const a = document.createElement("a");
    a.href = CV_URL;
    a.download = "Mostafa-Mohammed-CV.pdf";
    a.click();
  } else
    $("#cvm").textContent =
      "CV file isn’t uploaded yet. Please email me and I’ll send it right away.";
};
// contact form: no backend configured, so it opens the visitor's email client
$("#f").onsubmit = (e) => {
  e.preventDefault();
  const f = e.target,
    st = $("#st"),
    v = (n) => f[n].value.trim();
  if (!v("n") || !v("s") || !v("m") || !/^\S+@\S+\.\S+$/.test(v("e"))) {
    st.className = "er";
    st.textContent =
      "Please fill in every field with a valid email address.";
    return;
  }
  const body = encodeURIComponent(`${v("m")}\n\n— ${v("n")} (${v("e")})`);
  location.href = `mailto:moustafa.hanafy1566@gmail.com?subject=${encodeURIComponent(
    v("s")
  )}&body=${body}`;
  st.className = "ok";
  st.textContent =
    "Your email app should open with the message ready. It is only sent once you send it from there. If nothing opens, email me directly at the address shown.";
};
$("#y").textContent = new Date().getFullYear();
 