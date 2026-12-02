(() => {
  "use strict";
  const J = window.JOURNAL;
  const stops = J.stops;
  const $ = (id) => document.getElementById(id);

  /** Tiny DOM helper: el("p", {class: "x"}, "text", childNode) */
  function el(tag, attrs = {}, ...kids) {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") n.className = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    for (const k of kids.flat()) if (k != null) n.append(k);
    return n;
  }

  const fmtShort = (iso) =>
    new Date(iso + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" });

  /* ---------- Map ---------- */
  const map = L.map("map", { zoomControl: false, attributionControl: true, scrollWheelZoom: true });
  L.control.zoom({ position: "topright" }).addTo(map);
  L.control.scale({ metric: true, imperial: false, position: "bottomright" }).addTo(map);
  L.tileLayer("https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png", {
    maxZoom: 17,
    subdomains: "abc",
    attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> · © <a href="https://opentopomap.org">OpenTopoMap</a> (CC-BY-SA)'
  }).addTo(map);

  const route = stops.map((s) => s.at);
  const allBounds = L.latLngBounds(route).pad(0.12);
  L.polyline(route, { className: "route-ahead", interactive: false }).addTo(map);
  const done = L.polyline([], { className: "route-done", interactive: false }).addTo(map);

  function pointIcon(i) {
    const [lx, ly] = stops[i].label || [10, -5];
    const svg =
      '<svg width="30" height="30" viewBox="-15 -15 30 30" aria-hidden="true">' +
      '<circle class="ring" r="13"/>' +
      '<path class="tri" d="M0 -9 L8 6 L-8 6 Z"/>' +
      '<circle class="dot" cx="0" cy="1.5" r="1.8"/>' +
      `<text class="num" x="${lx}" y="${ly}">${i + 1}</text></svg>`;
    return L.divIcon({ className: "pt", html: svg, iconSize: [30, 30], iconAnchor: [15, 15] });
  }

  const markers = stops.map((s, i) =>
    L.marker(s.at, { icon: pointIcon(i), title: `${i + 1}. ${s.title}`, keyboard: true, riseOnHover: true })
      .on("click", () => go(i))
      .addTo(map)
  );

  /* Graticule labels on the neatline, like a printed sheet edge */
  function drawTicks() {
    const box = document.querySelector(".ticks");
    box.replaceChildren();
    const b = map.getBounds();
    const size = map.getSize();
    const step = map.getZoom() >= 14 ? 1 / 60 : 2 / 60;
    const fmt = (v, h) => {
      const d = Math.floor(v);
      const m = Math.round((v - d) * 60);
      return `${d}°${String(m).padStart(2, "0")}′${h}`;
    };
    for (let lon = Math.ceil(b.getWest() / step) * step; lon < b.getEast(); lon += step) {
      const x = map.latLngToContainerPoint([b.getCenter().lat, lon]).x + 5;
      if (x > 40 && x < size.x - 40) box.append(el("span", { class: "tick top", style: `left:${x}px` }, fmt(lon, "E")));
    }
    for (let lat = Math.ceil(b.getSouth() / (step / 2)) * (step / 2); lat < b.getNorth(); lat += step / 2) {
      const y = map.latLngToContainerPoint([lat, b.getCenter().lng]).y + 5;
      if (y > 40 && y < size.y - 40) box.append(el("span", { class: "tick left", style: `top:${y}px` }, fmt(lat, "N")));
    }
  }
  map.on("moveend zoomend resize", drawTicks);

  /* Signature: the route inks itself up to the open stop */
  function inkRoute(i) {
    done.setLatLngs(route.slice(0, i + 1));
    const path = done.getElement();
    if (!path || i === 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const len = path.getTotalLength();
    path.style.transition = "none";
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len}`;
    path.getBoundingClientRect();
    path.style.transition = "stroke-dashoffset 1100ms cubic-bezier(0.16, 1, 0.3, 1)";
    path.style.strokeDashoffset = "0";
  }
  map.on("zoomend", () => {
    const p = done.getElement();
    if (p) { p.style.transition = "none"; p.style.strokeDasharray = "none"; p.style.strokeDashoffset = "0"; }
  });

  function markState(i) {
    markers.forEach((m, k) => {
      const node = m.getElement();
      if (!node) return;
      node.classList.toggle("visited", i >= 0 && k < i);
      node.classList.toggle("active", k === i);
      m.setZIndexOffset(k === i ? 1000 : 0);
    });
  }

  /* ---------- Margin: legend ---------- */
  $("journal-title").textContent = J.title;
  $("journal-sub").textContent = J.subtitle;
  $("journal-intro").textContent = J.intro;
  $("author").textContent = J.author;
  $("stops").append(
    ...stops.map((s, i) =>
      el("li", {},
        el("button", { class: "stop-btn", type: "button", onclick: () => go(i) },
          el("span", { class: "stop-n" }, String(i + 1)),
          el("span", { class: "stop-t" }, s.title),
          el("span", { class: "stop-d" }, fmtShort(s.date))))
    )
  );
  if (J.closing) {
    $("closing").append(el("h2", { class: "legend-h" }, "Looking back"), ...paras(J.closing));
  }

  function paras(text) {
    return text.split(/\n\s*\n/).map((t) => el("p", {}, t.trim()));
  }

  /* ---------- Margin: entry ---------- */
  function bars(rows, max, lowBelow) {
    return el("div", { class: "bars" },
      rows.map(([k, v]) =>
        el("div", { class: "bar" + (v < lowBelow ? " low" : "") },
          el("span", {}, k),
          el("span", { class: "bar-track", role: "img", "aria-label": `${k}: ${v} of ${max}` },
            el("span", { class: "bar-fill", style: `width:${(v / max) * 100}%` })),
          el("span", { class: "bar-v" }, Number.isInteger(v) && max <= 6 ? String(v) : v.toFixed(1)))));
  }

  function section(title, ...body) {
    return [el("h3", { class: "e-h3" }, title), ...body];
  }

  function renderEntry(i) {
    const s = stops[i];
    const nav = el("nav", { class: "entry-nav", "aria-label": "Journal navigation" },
      el("button", { type: "button", onclick: () => go(-1) }, "All stops"),
      el("span", { class: "steps" },
        el("button", { type: "button", onclick: () => go(i - 1), ...(i === 0 ? { disabled: "" } : {}) }, "← Previous"),
        el("button", { type: "button", onclick: () => go(i + 1), ...(i === stops.length - 1 ? { disabled: "" } : {}) }, "Next →")));

    const parts = [
      nav,
      el("header", { class: "e-head" },
        el("span", { class: "e-num", "aria-hidden": "true" }, String(i + 1)),
        el("span", { class: "e-when" }, s.when),
        el("h2", { id: "entry-title", tabindex: "-1" }, s.title)),
      el("p", { class: "e-venue" }, s.venue),
      s.people.length ? el("p", { class: "e-people" }, s.people.join(" · ")) : null,
      el("p", { class: "e-happened" }, s.happened)
    ];

    if (s.scores) {
      parts.push(...section("My Thomas self-evaluation", bars(Object.entries(s.scores), 6, 3)));
    }
    if (s.report) {
      parts.push(...section("What the interviewer scored",
        el("div", { class: "overall" }, el("b", {}, s.report.overall.toFixed(1)), el("span", {}, "overall, out of 10")),
        bars(s.report.parts, 10, 7),
        el("ul", { class: "facts" }, s.report.delivery.map(([k, v]) => el("li", {}, el("span", {}, k + " "), v)))));
    }
    if (s.notes.length) {
      parts.push(...section("From my notebook", el("ul", { class: "notes" }, s.notes.map((n) => el("li", {}, n)))));
    }
    if (s.takeaways.length) {
      parts.push(...section("What I take with me", el("ul", { class: "notes take" }, s.takeaways.map((n) => el("li", {}, n)))));
    }
    parts.push(...section("Reflection",
      s.reflection
        ? el("div", { class: "reflection" }, paras(s.reflection))
        : el("div", { class: "todo" }, el("strong", {}, "To write"), s.prompt)));

    parts.push(...section("Photos",
      s.photos.length
        ? el("ul", { class: "photos" }, s.photos.map((p) =>
            el("li", {}, el("button", { class: "photo-btn", type: "button", "aria-label": "Open photo: " + p.alt, onclick: () => openPhoto(p) },
              el("img", { src: p.src, alt: p.alt, loading: "lazy", decoding: "async", width: "240", height: "240" })))))
        : el("p", { class: "no-photos" }, "No photos from this stop.")));

    const entry = $("entry");
    entry.replaceChildren(...parts.filter(Boolean));
    entry.setAttribute("aria-labelledby", "entry-title");
  }

  /* ---------- Navigation + URL state ---------- */
  let current = -1;
  function go(i, { fromHash = false } = {}) {
    if (i < -1 || i >= stops.length) return;
    current = i;
    const legend = $("legend");
    const entry = $("entry");
    if (i === -1) {
      entry.hidden = true;
      legend.hidden = false;
      done.setLatLngs([]);
      markState(-1);
      map.flyToBounds(allBounds, { duration: 0.9 });
      if (!fromHash) history.replaceState(null, "", location.pathname);
    } else {
      renderEntry(i);
      legend.hidden = true;
      entry.hidden = false;
      // replay the unfold
      entry.style.animation = "none"; entry.offsetHeight; entry.style.animation = "";
      markState(i);
      map.flyTo(stops[i].at, 16, { duration: 1.1 });
      map.once("moveend", () => inkRoute(i));
      if (!fromHash) history.replaceState(null, "", "#" + stops[i].id);
      $("margin").scrollTop = 0;
      $("entry-title").focus({ preventScroll: true });
    }
  }

  function fromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    const i = stops.findIndex((s) => s.id === id);
    return i;
  }
  window.addEventListener("hashchange", () => go(fromHash(), { fromHash: true }));
  document.addEventListener("keydown", (e) => {
    if ($("viewer").open || e.target.closest("input, textarea")) return;
    if (current >= 0 && e.key === "ArrowRight") go(Math.min(current + 1, stops.length - 1));
    if (current >= 0 && e.key === "ArrowLeft") go(Math.max(current - 1, 0));
    if (current >= 0 && e.key === "Escape") go(-1);
  });

  /* ---------- Photo viewer ---------- */
  function openPhoto(p) {
    const fig = $("viewer-fig");
    fig.querySelector("img")?.remove();
    fig.prepend(el("img", { src: p.src, alt: p.alt }));
    $("viewer-cap").textContent = p.alt;
    $("viewer").showModal();
  }
  $("viewer").addEventListener("click", (e) => { if (e.target === $("viewer")) $("viewer").close(); });

  /* ---------- Start ---------- */
  map.invalidateSize();
  map.fitBounds(allBounds);
  drawTicks();
  new ResizeObserver(() => map.invalidateSize()).observe($("map"));
  const start = fromHash();
  if (start >= 0) go(start, { fromHash: true });
})();
