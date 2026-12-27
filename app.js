(() => {
  const { areas, entries } = window.PORTFOLIO;
  const byId = id => document.getElementById(id);

  // el("p.note", {attrs}, ...children): strings become text, so data can never inject HTML.
  function el(spec, attrs, ...kids) {
    const [tag, ...cls] = spec.split(".");
    const n = document.createElement(tag);
    if (cls.length) n.className = cls.join(" ");
    for (const [k, v] of Object.entries(attrs || {})) if (v != null && v !== false) n.setAttribute(k, v === true ? "" : v);
    n.append(...kids.flat().filter(k => k != null && k !== false));
    return n;
  }
  const date = iso => new Date(iso + "T12:00:00").toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const list = items => el("ul.plain", null, items.map(t => el("li", null, t)));
  const links = ls => ls && ls.length ? el("ul.links", null, ls.map(l => el("li", null, el(l.main ? "a.main" : "a", { href: l.url }, l.text)))) : null;

  const drawing = id => byId(id).content.firstElementChild.cloneNode(true);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Moves the drone dot along the course once. Runs only when someone presses the button.
  function fly(svg, button) {
    const route = svg.querySelector(".route"), drone = svg.querySelector(".drone"), stops = [...svg.querySelectorAll(".cp")];
    const length = route.getTotalLength(), ms = 9000;
    const at = stops.map(s => { // how far along the route each checkpoint sits
      const c = s.querySelector("circle"), x = +c.getAttribute("cx"), y = +c.getAttribute("cy");
      let best = 0, near = 1e9;
      for (let i = 0; i <= 400; i++) { const p = route.getPointAtLength(length * i / 400), d = Math.hypot(p.x - x, p.y - y); if (d < near) { near = d; best = i / 400; } }
      return best;
    });
    svg.classList.add("flying"); button.disabled = true;
    let start;
    const step = now => {
      start ??= now;
      const t = calm ? 1 : Math.min((now - start) / ms, 1), p = route.getPointAtLength(length * t);
      drone.setAttribute("cx", p.x); drone.setAttribute("cy", p.y);
      route.style.strokeDasharray = `${t * 100} 100`;
      stops.forEach((s, i) => s.classList.toggle("hit", t >= at[i] - .005));
      if (t < 1) requestAnimationFrame(step); else button.disabled = false;
    };
    requestAnimationFrame(step);
  }

  // The one large visual at the top of a section.
  function show(o) {
    if (o.video) {
      const v = el("video", { src: o.video, poster: o.poster, controls: true, loop: true, playsinline: true, preload: "none", "aria-label": o.caption });
      v.muted = true;
      if (!calm) new IntersectionObserver(([s]) => { if (s.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: .4 }).observe(v);
      return el("figure.show", null, v, el("figcaption", null, o.caption));
    }
    if (o.poses) {
      const stage = el("div.poses", null, o.poses.map((p, i) => el(i ? "img" : "img.on", { src: p.src, alt: p.alt })));
      const buttons = o.poses.map((p, i) => el("button", { type: "button", "aria-pressed": String(!i) }, p.name));
      buttons.forEach((b, i) => b.addEventListener("click", () => buttons.forEach((x, k) => {
        x.setAttribute("aria-pressed", String(k === i)); stage.children[k].classList.toggle("on", k === i);
      })));
      return el("figure.show", null, stage, el("figcaption", null, el("span.switch", { role: "group", "aria-label": "Motor position" }, buttons), o.caption));
    }
    const svg = drawing(o.diagram), button = el("button", { type: "button" }, o.play);
    button.addEventListener("click", () => fly(svg, button));
    return el("figure.show", null, svg, el("figcaption", null, el("span.switch", null, button), o.caption));
  }

  const opener = (a, e) => el("div.opener", null, el("div.wrap", null,
    el("div.say", null, el("h2", null, a.name), el("p.line", null, a.line), el("h3.title", null, e.title), el("p.meta", null, e.dates), el("p.status", null, e.status)),
    show(e.opener)));

  function figure(m) {
    if (m.diagram) return el("figure.drawn", null, drawing(m.diagram), el("figcaption", null, m.caption));
    const cls = "figure" + (m.tall ? ".tall" : "") + (m.wide ? ".wide" : "");
    const body = m.video
      ? el("video", { src: m.video, poster: m.poster, controls: true, loop: true, playsinline: true, preload: "none", "aria-label": m.caption })
      : el("a", { href: m.src, target: "_blank", rel: "noopener" }, el("img", { src: m.src, alt: m.alt, loading: "lazy" }));
    if (m.video) body.muted = true;
    return el(cls, null, body, m.caption && el("figcaption", null, m.caption));
  }

  function log(e) {
    if (!e.milestones?.length) return null;
    const rows = [...e.milestones].sort((a, b) => b.date.localeCompare(a.date));
    return el("div.log", null, el("h4", null, "Milestones"), el("ul", null,
      e.next && el("li", null, el("span", null, "Next"), el("span", null, e.next)),
      rows.map(m => el("li", null, el("time", { datetime: m.date }, date(m.date)), el("span", null, m.text)))));
  }

  function deep(e) {
    return el("article.deep", { id: e.id },
      el("div.two", null,
        el("div", null, el("h4", null, "The problem"), el("p", null, e.problem)),
        el("div", null, el("h4", null, "What I did"), list(e.role), e.roleNote && el("p.note", null, e.roleNote))),
      e.facts?.length ? el("dl.facts", null, e.facts.map(f => el("div", null, el("dt", null, f.value), el("dd", null, f.label)))) : null,
      el("div.media", null, e.media.map(figure)),
      e.points?.length ? el("div.points", null, el("h4", null, e.pointsTitle),
        el("div.grid", null, e.points.map(p => el("div", null, el("h5", null, p.title), el("p", null, p.text))))) : null,
      log(e), links(e.links));
  }

  const card = e => el("article.card", { id: e.id },
    e.media.map(figure),
    el("div.in", null, el("h3", null, e.title), el("p.status", null, e.status),
      el("p", null, e.problem), el("p", null, e.did), el("p", null, e.result),
      el("p.small", null, `${e.tools}. ${e.dates}.`), links(e.links)));

  const row = e => {
    const last = [...e.milestones].sort((a, b) => b.date.localeCompare(a.date))[0];
    return el("article.row", { id: e.id }, el("h4", null, e.title),
      el("div", null, el("p", null, e.problem), last && el("p.small", null, `${date(last.date)}: ${last.text}`)),
      el("p.small", null, e.status));
  };

  for (const a of areas) {
    const mine = entries.filter(e => e.area === a.id);
    const pick = l => mine.filter(e => e.layout === l);
    byId("nav").append(el("a", { href: "#" + a.id, "data-area": a.id }, a.name));
    const lead = mine.find(e => e.tile);
    if (lead) byId("tiles").append(el("a.tile", { href: "#" + a.id, "data-area": a.id },
      lead.tile.diagram ? drawing(lead.tile.diagram) : el(lead.tile.contain ? "img.contain" : "img", { src: lead.tile.src, alt: lead.tile.alt }),
      el("div", null, el("h2", null, a.name), el("p", null, lead.tile.text))));
    byId("main").append(el("section", { id: a.id, "data-area": a.id, "aria-label": a.name },
      lead ? opener(a, lead) : el("div.opener.plain", null, el("div.wrap", null, el("div.say", null, el("h2", null, a.name), el("p.line", null, a.line)))),
      el("div.body.wrap", null, pick("deep").map(deep),
        pick("card").length ? el("div.cards", null, pick("card").map(card)) : null,
        pick("row").length ? el("div.rows", null, el("h3", null, "Still in progress"), el("p", null, "Built with AI coding agents, working from my specs."), pick("row").map(row)) : null)));
  }

  const newest = entries.flatMap(e => e.milestones || []).map(m => m.date).sort().pop();
  byId("updated").textContent = "Latest milestone: " + date(newest);

  const tabs = new Map([...document.querySelectorAll("nav a")].map(t => [t.dataset.area, t]));
  const watch = new IntersectionObserver(seen => seen.forEach(s => {
    const t = tabs.get(s.target.id);
    if (s.isIntersecting) t.setAttribute("aria-current", "true"); else t.removeAttribute("aria-current");
  }), { rootMargin: "-25% 0px -74% 0px" });
  document.querySelectorAll("main section").forEach(s => watch.observe(s));

  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
