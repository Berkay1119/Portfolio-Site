(function () {
  "use strict";

  var P = window.PROFILE;
  var projects = window.PROJECTS || [];
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  var EXTERNAL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"/></svg>';

  /* ---------- Profile ---------- */
  $('[data-field="about"]').innerHTML = P.about.map(function (p) { return "<p>" + p + "</p>"; }).join("");
  $('[data-field="photo"]').src = P.photo;

  var links = { resume: P.resume, github: P.github, linkedin: P.linkedin, email: "mailto:" + P.email };
  $$("[data-link]").forEach(function (a) {
    var key = a.getAttribute("data-link");
    a.href = links[key];
    if (key === "email" && !a.textContent.trim()) a.textContent = P.email;
  });

  /* ---------- Projects, one by one ---------- */
  function block(title, paras) {
    if (!paras || !paras.length) return "";
    return '<div class="project__block"><h4>' + title + "</h4>" +
      paras.map(function (p) { return "<p>" + p + "</p>"; }).join("") + "</div>";
  }

  function project(p) {
    var isGame = p.category === "games" || p.category === "jams";
    var meta = [];
    if (p.company) meta.push("<span>" + esc(p.company) + "</span>");
    if (p.contributors) meta.push("<span>With " + esc(p.contributors) + "</span>");

    var linksHtml = p.links.map(function (l) {
      return '<a class="btn btn--small" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + EXTERNAL + "</a>";
    }).join("");

    var shots = p.images.length
      ? '<div class="shots shots--' + Math.min(p.images.length, 3) + '">' + p.images.map(function (src, i) {
          return '<a href="' + esc(src) + '" target="_blank" rel="noopener">' +
            '<img src="' + esc(src) + '" alt="' + esc(p.title) + " screenshot " + (i + 1) + '" loading="lazy" decoding="async"></a>';
        }).join("") + "</div>"
      : "";

    var tags = p.tags.map(function (t) { return '<li class="tag">' + esc(t) + "</li>"; }).join("");

    return (
      '<article class="project" id="' + esc(p.id) + '">' +
        '<header class="project__head">' +
          "<div>" +
            '<h3 class="project__title">' + esc(p.title) + "</h3>" +
            (meta.length ? '<p class="project__meta">' + meta.join('<span aria-hidden="true"> · </span>') + "</p>" : "") +
          "</div>" +
          (linksHtml ? '<div class="project__links">' + linksHtml + "</div>" : "") +
        "</header>" +
        shots +
        '<div class="project__text">' +
          block(isGame ? "About the game" : "About the project", p.about) +
          block("My contributions", p.contributions) +
        "</div>" +
        '<ul class="tags">' + tags + "</ul>" +
      "</article>"
    );
  }

  $("#projects").innerHTML = projects.filter(function (p) { return p.category !== "jams"; }).map(project).join("");
  $("#jam-projects").innerHTML = projects.filter(function (p) { return p.category === "jams"; }).map(project).join("");

  /* ---------- Timeline ---------- */
  function timeline(items, roleKey, orgKey) {
    return items.map(function (x) {
      return (
        "<li>" +
          '<div class="timeline__dates">' + esc(x.dates) + "</div>" +
          "<div>" +
            '<div><span class="timeline__role">' + esc(x[roleKey]) + '</span> <span class="timeline__company">· ' + esc(x[orgKey]) + "</span></div>" +
            (x.text ? '<p class="timeline__text">' + esc(x.text) + "</p>" : "") +
          "</div>" +
        "</li>"
      );
    }).join("");
  }
  $("#timeline").innerHTML = timeline(window.EXPERIENCE || [], "role", "company");
  $("#education").innerHTML = timeline(window.EDUCATION || [], "degree", "school");

  /* Jump to a project linked by #id once it has been rendered */
  if (location.hash) {
    var target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }

  /* ---------- Nav border on scroll ---------- */
  var nav = $(".nav");
  function onScroll() { nav.classList.toggle("is-scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
