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
  // Plain base: land, water and streets only, no labels or terrain.
  L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
    maxZoom: 16,
    attribution: "Base map © Esri, HERE, Garmin, © OpenStreetMap contributors"
  }).addTo(map);

  const route = stops.map((s) => s.at);
  const allBounds = L.latLngBounds(route).pad(0.08);
  // City stops 1–8 fill the sheet; the two company visits sit 8 km south-east.
  const cityBounds = L.latLngBounds(route.slice(0, 8)).pad(0.18);
  L.polyline(route, { className: "route", interactive: false }).addTo(map);
  const done = L.polyline([], { className: "route-done", interactive: false }).addTo(map);

  // The icon is anchored on the true location (a small dot); the number badge
  // can sit a few pixels away (stop.nudge) with a thin leader line back to the dot.
  function pointIcon(i) {
    const [dx, dy] = stops[i].nudge || [0, 0];
    const leader = dx || dy
      ? `<svg class="pt-leader" width="1" height="1" aria-hidden="true"><line x1="0" y1="0" x2="${dx}" y2="${dy}"/></svg>`
      : "";
    return L.divIcon({
      className: "pt",
      html: `${leader}<span class="pt-dot"></span><span class="pt-badge" style="transform:translate(${dx}px,${dy}px)">${i + 1}</span>`,
      iconSize: [0, 0],
      iconAnchor: [0, 0]
    });
  }

  const markers = stops.map((s, i) =>
    L.marker(s.at, { icon: pointIcon(i), title: `${i + 1}. ${s.title}`, keyboard: true, riseOnHover: true })
      .bindTooltip(`${i + 1} · ${s.title}`, { direction: "top", offset: [0, -16], className: "pt-tip" })
      .on("click", () => go(i))
      .addTo(map)
  );

  /* Off-sheet pointer to the company visits, shown while they are out of view */
  const offSheet = el("button", { class: "off-sheet", type: "button", onclick: () => map.flyToBounds(allBounds, { duration: 1 }) },
    el("b", {}, "9 · 10"), " The Switch & Danfoss, 8 km →");
  document.querySelector(".neatline").append(offSheet);
  map.on("moveend", () => {
    const b = map.getBounds();
    offSheet.hidden = b.contains(stops[8].at) && b.contains(stops[9].at);
  });

  /* Signature: the route turns red up to the open stop, segment by segment */
  let inkRaf = 0;
  function inkRoute(i) {
    cancelAnimationFrame(inkRaf);
    const pts = route.slice(0, i + 1);
    if (i === 0 || matchMedia("(prefers-reduced-motion: reduce)").matches) { done.setLatLngs(pts); return; }
    const from = L.latLng(route[i - 1]);
    const to = L.latLng(route[i]);
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / 900);
      const e = 1 - Math.pow(1 - k, 4);
      const head = L.latLng(from.lat + (to.lat - from.lat) * e, from.lng + (to.lng - from.lng) * e);
      done.setLatLngs([...route.slice(0, i), head]);
      if (k < 1) inkRaf = requestAnimationFrame(step);
    };
    inkRaf = requestAnimationFrame(step);
  }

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
      map.flyToBounds(cityBounds, { duration: 0.9 });
      if (!fromHash) history.replaceState(null, "", location.pathname);
    } else {
      renderEntry(i);
      legend.hidden = true;
      entry.hidden = false;
      // replay the unfold
      entry.style.animation = "none"; entry.offsetHeight; entry.style.animation = "";
      markState(i);
      map.flyTo(stops[i].at, 15, { duration: 1.1 });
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
  map.fitBounds(cityBounds);
  new ResizeObserver(() => map.invalidateSize()).observe($("map"));
  const start = fromHash();
  if (start >= 0) go(start, { fromHash: true });
})();
