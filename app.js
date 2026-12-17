/* ============================================================
   app.js — renders the page from data.js.
   Edit content in data.js; this file is the machinery.
   ============================================================ */

(function () {
  "use strict";

  const C = window.CONTENT || CONTENT;
  const $ = (sel) => document.querySelector(sel);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };

  /* ---------------- hero ---------------- */

  const p = C.profile;

  $("#heroEyebrow").textContent = p.title;
  $("#heroName").textContent = p.name;
  $("#heroTagline").textContent = p.tagline;
  $("#heroIntro").textContent = p.intro;
  $("#footerName").textContent = p.name + " · " + p.title;
  $("#footerYear").textContent = "© " + new Date().getFullYear();
  document.title = p.name + " — " + p.title;

  const resumeBtn = $("#heroResume");
  if (p.resume) {
    resumeBtn.href = p.resume;
    resumeBtn.hidden = false;
  } else {
    resumeBtn.remove(); // no résumé set: drop the button and its dead href
  }

  const github = el("a", "btn btn-quiet", "GitHub ↗");
  github.href = "https://github.com/apxaiconsulting";
  github.target = "_blank";
  github.rel = "noopener";
  $(".hero-actions").appendChild(github);

  const metaUl = $("#heroMeta");
  (p.meta || []).forEach((m) => metaUl.appendChild(el("li", null, m)));

  const glance = $("#heroGlance");
  (p.glance || []).forEach((g) => {
    const row = el("div");
    row.appendChild(el("dt", null, g.label));
    row.appendChild(el("dd", null, g.value));
    glance.appendChild(row);
  });

  /* ---------------- about ---------------- */

  const aboutCopy = $("#aboutCopy");
  C.about.forEach((para) => aboutCopy.appendChild(el("p", null, para)));

  const approach = $("#approach");
  C.approach.forEach((a, i) => {
    const item = el("div", "approach-item reveal");
    item.style.transitionDelay = i * 70 + "ms";
    item.appendChild(el("h3", null, a.title));
    item.appendChild(el("p", null, a.body));
    approach.appendChild(item);
  });

  /* ---------------- projects ---------------- */

  // the filter chip a project sits under: `group` if set, otherwise `org`
  const groupOf = (proj) => proj.group || proj.org || "Other";

  const pillClass = (status) => {
    if (/shipped|^live$/i.test(status)) return "pill pill-shipped";
    if (/demo/i.test(status)) return "pill pill-live";
    if (/develop/i.test(status)) return "pill pill-dev";
    return "pill";
  };

  const grid = $("#projects-grid");

  C.projects.forEach((proj, i) => {
    const card = el("article", "card reveal");
    card.style.transitionDelay = (i % 2) * 70 + "ms";
    card.dataset.group = groupOf(proj);

    const top = el("div", "card-top");
    const head = el("div");
    head.appendChild(el("p", "card-org", proj.org || ""));
    head.appendChild(el("h3", null, proj.title));
    top.appendChild(head);
    if (proj.status) top.appendChild(el("span", pillClass(proj.status), proj.status));
    card.appendChild(top);

    if (proj.summary) card.appendChild(el("p", "card-summary", proj.summary));

    const dl = el("dl", "card-detail");
    const addRow = (label, value) => {
      if (!value) return;
      const row = el("div");
      row.appendChild(el("dt", null, label));
      row.appendChild(el("dd", null, value));
      dl.appendChild(row);
    };
    addRow("The problem", proj.problem);
    addRow("What I built", proj.solution);
    if (dl.children.length) card.appendChild(dl);

    const foot = el("div", "card-foot");
    const tools = el("ul", "tools");
    (proj.tools || []).forEach((t) => tools.appendChild(el("li", null, t)));
    foot.appendChild(tools);
    if (proj.link) {
      const a = el("a", "card-link", "View live");
      a.href = proj.link;
      a.target = "_blank";
      a.rel = "noopener";
      foot.appendChild(a);
    }
    card.appendChild(foot);

    grid.appendChild(card);
  });

  /* ---------------- project filters ---------------- */

  const hasFeatured = C.projects.some((p) => p.featured);
  const groups = (hasFeatured ? ["Featured"] : []).concat(
    ["All", "Live demos"],
    C.projects
      .map(groupOf)
      .filter((g, idx, arr) => arr.indexOf(g) === idx)
  );

  const filters = $("#filters");
  const showGroup = (group) => {
    grid.querySelectorAll(".card").forEach((card, i) => {
      const project = C.projects[i];
      const show = group === "All" || card.dataset.group === group ||
        (group === "Featured" && project.featured) ||
        (group === "Live demos" && project.link);
      card.classList.toggle("is-hidden", !show);
    });
  };
  showGroup(groups[0]);
  if (groups.length > 2) {
    groups.forEach((g, idx) => {
      const chip = el("button", "chip", g === "All" ? "All projects (" + C.projects.length + ")" : g);
      chip.type = "button";
      chip.setAttribute("aria-pressed", idx === 0 ? "true" : "false");
      chip.addEventListener("click", () => {
        filters.querySelectorAll(".chip").forEach((c) =>
          c.setAttribute("aria-pressed", c === chip ? "true" : "false")
        );
        showGroup(g);
      });
      filters.appendChild(chip);
    });
  } else {
    filters.remove();
  }

  /* ---------------- skills ---------------- */

  const skillsGrid = $("#skills-grid");
  C.skills.forEach((s, i) => {
    const box = el("div", "skill-group reveal");
    box.style.transitionDelay = i * 70 + "ms";
    box.appendChild(el("h3", null, s.group));
    const ul = el("ul", "skill-list");
    s.items.forEach((it) => ul.appendChild(el("li", null, it)));
    box.appendChild(ul);
    skillsGrid.appendChild(box);
  });
  $("#skillsNote").textContent = C.skillsNote || "";
  if (!C.skillsNote) $("#skillsNote").remove();

  /* ---------------- experience ---------------- */

  const timeline = $("#timeline");
  const featured = C.experience.filter((j) => j.featured);
  const prior = C.experience.filter((j) => !j.featured);

  featured.forEach((job, i) => {
    const box = el("article", "job reveal");
    box.style.transitionDelay = i * 70 + "ms";

    const head = el("div", "job-head");
    head.appendChild(el("h3", null, job.company));
    if (job.period) head.appendChild(el("span", "job-period", job.period));
    box.appendChild(head);

    box.appendChild(el("p", "job-role", job.role));
    if (job.context) box.appendChild(el("p", "job-context", job.context));

    if (job.bullets && job.bullets.length) {
      const ul = el("ul");
      job.bullets.forEach((b) => ul.appendChild(el("li", null, b)));
      box.appendChild(ul);
    }
    timeline.appendChild(box);
  });

  const priorBox = $("#prior");
  if (prior.length) {
    priorBox.appendChild(el("h3", null, "Earlier experience"));
    const ul = el("ul");
    prior.forEach((j) => {
      const li = el("li");
      li.appendChild(el("strong", null, j.company));
      li.appendChild(el("span", null, j.role + (j.period ? " · " + j.period : "")));
      ul.appendChild(li);
    });
    priorBox.appendChild(ul);
  } else {
    priorBox.remove();
  }

  /* ---------------- contact ---------------- */

  $("#contactHeading").textContent = C.contact.heading;
  $("#contactBody").textContent = C.contact.body;

  const links = $("#contactLinks");
  const addLink = (label, value, href) => {
    if (!value) return;
    const a = el("a", "contact-item");
    a.href = href;
    if (/^https?:/.test(href)) {
      a.target = "_blank";
      a.rel = "noopener";
    }
    a.appendChild(el("span", null, label));
    a.appendChild(el("strong", null, value));
    links.appendChild(a);
  };
  addLink("Email", p.email, "mailto:" + p.email);
  addLink("LinkedIn", p.linkedinLabel || p.linkedin, p.linkedin);
  addLink("GitHub", "apxaiconsulting", github.href);
  addLink("Phone", p.phone, "tel:" + (p.phoneHref || p.phone));
  if (p.resume) addLink("Résumé", "Download PDF", p.resume);

  /* ---------------- nav: mobile drawer ---------------- */

  const toggle = $("#navToggle");
  const drawer = $("#navDrawer");

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
    drawer.hidden = open;
    document.getElementById("nav").classList.toggle("nav-open", !open);
  });
  drawer.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
      drawer.hidden = true;
      document.getElementById("nav").classList.remove("nav-open");
    }
  });

  /* ---------------- nav: shadow on scroll ---------------- */

  const nav = $("#nav");
  const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------------- scrollspy ---------------- */

  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((a) =>
            a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id)
          );
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => spy.observe(s));
  }

  /* ---------------- reveal on scroll ---------------- */

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealables = document.querySelectorAll(".reveal");

  if (reduce || !("IntersectionObserver" in window)) {
    revealables.forEach((n) => n.classList.add("in"));
  } else {
    const io = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            obs.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    revealables.forEach((n) => io.observe(n));
  }
})();
