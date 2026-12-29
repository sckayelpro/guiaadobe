(() => {
"use strict";

const $ = s => document.querySelector(s);
const app = $("#app"), banner = $("#banner"), editBtn = $("#edit");
const BASE = (window.GUIDES_DATA && Array.isArray(window.GUIDES_DATA.guides)) ? window.GUIDES_DATA : { guides: [] };
const clone = o => JSON.parse(JSON.stringify(o));
const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const uid = () => "g" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
const safeAsset = (src, allowData = false) => {
  const s = String(src || "").trim();
  if (!s) return "";
  if (allowData && /^data:image\//i.test(s)) return s;
  return /^(https?:\/\/|\.?\/|img\/|assets\/)/i.test(s) ? s : "";
};
const safeImg = src => safeAsset(src, true);
const safeMedia = src => safeAsset(src, false);

let data = clone(BASE), hasDraft = false, editing = false, cur = null, saveTimer = 0, query = "";
let canEdit = new URLSearchParams(location.search).get("edit") === "1";

/* ---------- Almacenamiento ---------- */
const idb = (mode, fn) => new Promise((res, rej) => {
  try {
    const open = indexedDB.open("ae-guides", 1);
    open.onupgradeneeded = () => open.result.createObjectStore("kv");
    open.onerror = () => rej(open.error);
    open.onsuccess = () => {
      const tx = open.result.transaction("kv", mode), r = fn(tx.objectStore("kv"));
      tx.oncomplete = () => res(r && r.result);
      tx.onerror = () => rej(tx.error);
    };
  } catch (e) { rej(e); }
});
const BUILD_VERSION = "2026.12.29.1";
const getDraft = () => idb("readonly", s => s.get("draft")).catch(() => null);
const putDraft = v => idb("readwrite", s => s.put({ version: BUILD_VERSION, guides: v }, "draft"))
  .catch(() => toast("No se pudo guardar el borrador en este navegador"));

const delDraft = () => idb("readwrite", s => s.delete("draft")).catch(() => {});
const progress = id => { try { return JSON.parse(localStorage.getItem("p:" + id) || "[]"); } catch (e) { return []; } };
const setProgress = (id, v) => { try { localStorage.setItem("p:" + id, JSON.stringify(v)); } catch (e) {} };

function changed() {
  hasDraft = true;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => putDraft(clone(data)), 450);
  drawBanner();
}
function toast(m) {
  const t = $("#toast"); t.textContent = m; t.classList.add("show");
  clearTimeout(toast.h); toast.h = setTimeout(() => t.classList.remove("show"), 2400);
}
async function copyText(text, msg = "Copiado") {
  try { await navigator.clipboard.writeText(text); toast(msg); }
  catch {
    const ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    document.execCommand("copy"); ta.remove(); toast(msg);
  }
}

/* ---------- Formato enriquecido ---------- */
const inline = s => esc(s)
  .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
  .replace(/\*(.+?)\*/g, "<em>$1</em>")
  .replace(/`([^`]+)`/g, (_, code) => {
    const clean = code.trim();
    if (/^#[0-9a-fA-F]{3,8}$/.test(clean)) {
      return `<button type="button" class="hex-chip" data-copy="${esc(clean)}" title="Copiar color"><i class="swatch" style="background:${clean}"></i>${esc(clean)}</button>`;
    }
    return `<code>${code}</code>`;
  });

function fmt(text) {
  const raw = String(text || "");
  const parts = raw.split(/(```[\s\S]*?```)/g);
  return parts.map(part => {
    if (part.startsWith("```") && part.endsWith("```")) {
      const code = part.slice(3, -3).replace(/^\w*\n/, "").trim();
      return `<div class="code-block"><button type="button" class="copy-btn" data-copy="${esc(code)}">Copiar</button><pre>${esc(code)}</pre></div>`;
    }
    return part.split(/\n{2,}/).filter(b => b.trim()).map(b => {
      const L = b.trim().split("\n");
      if (L.every(l => /^- /.test(l))) return "<ul>" + L.map(l => "<li>" + inline(l.slice(2)) + "</li>").join("") + "</ul>";
      if (/^> /.test(L[0])) return '<div class="tip">💡 ' + L.map(l => inline(l.replace(/^> ?/, ""))).join("<br>") + "</div>";
      return "<p>" + L.map(inline).join("<br>") + "</p>";
    }).join("");
  }).join("");
}

/* ---------- Imágenes ---------- */
function readImage(file) {
  return new Promise((res, rej) => {
    if (!file || !file.type.startsWith("image/")) return rej();
    const url = URL.createObjectURL(file), im = new Image();
    im.onload = () => {
      const k = Math.min(1, 1600 / Math.max(im.width, im.height)), c = document.createElement("canvas");
      c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      res(c.toDataURL("image/jpeg", 0.85));
    };
    im.onerror = rej; im.src = url;
  });
}
async function addImages(i, files) {
  const g = data.guides.find(x => x.id === cur); if (!g) return;
  for (const f of files) {
    try { (g.steps[i].img = g.steps[i].img || []).push(await readImage(f)); } catch (e) {}
  }
  changed(); drawGuide(); toast("Imagen añadida");
}
async function setCover(file) {
  const g = data.guides.find(x => x.id === cur); if (!g || !file) return;
  try {
    g.cover = await readImage(file);
    changed(); drawGuide(); toast("Portada añadida");
  } catch (e) {}
}

/* ---------- Banner y exportación ---------- */
function drawBanner() {
  editBtn.hidden = !canEdit && !hasDraft;
  if (!hasDraft) { banner.hidden = true; return; }
  banner.hidden = false;
  banner.innerHTML = `<b>Tienes cambios sin publicar.</b> Solo tú los ves en este navegador. Descarga <code>guides.js</code> y reemplaza <code>data/guides.js</code>.<div class="row"><button class="p" id="export">⬇️ Descargar guides.js</button><button id="exportJson">💾 Respaldo JSON</button><button class="d" id="discard">Descartar</button></div>`;
}
function downloadFile(name, content, type) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([content], { type }));
  a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
const exportData = () => downloadFile("guides.js", "window.GUIDES_DATA = " + JSON.stringify(data, null, 2) + ";\n", "text/javascript");
const exportJson = () => downloadFile("guides-backup.json", JSON.stringify(data, null, 2), "application/json");

/* ---------- Vistas ---------- */
function cardsMarkup() {
  const q = query.toLowerCase();
  const list = data.guides.filter(g => (g.t + " " + g.d + " " + (g.level || "")).toLowerCase().includes(q));
  const cards = list.map(g => {
    const n = g.steps.length, d = progress(g.id).filter(x => x < n).length;
    const badges = [g.level, g.time].filter(Boolean).map(b => `<span class="badge">${esc(b)}</span>`).join("");
    const coverSrc = safeImg(g.cover);
    const coverHtml = coverSrc ? `<img class="card-cover" src="${esc(coverSrc)}" alt="Resultado de ${esc(g.t)}" loading="lazy">` : "";
    return `<button class="card" data-go="${esc(g.id)}">
      ${coverHtml}
      <div class="top"><span class="e">${esc(g.e)}</span><div class="badges">${badges}</div></div>
      <b>${esc(g.t)}</b>
      <small>${esc(g.d)}</small>
      <small>${n} pasos${n && !editing ? " · " + d + " hechos" : ""}</small>
      ${n && !editing ? `<div class="bar"><i style="width:${d / n * 100}%"></i></div>` : ""}
    </button>`;
  }).join("");
  const add = editing ? '<button class="card add" id="new">＋ Nueva guía</button>' : "";
  const empty = !list.length ? `<div class="empty">${q ? "Sin resultados." : "Todavía no hay guías."}</div>` : "";
  return cards + add + empty;
}

function drawHome() {
  app.innerHTML = `<input class="search" id="q" placeholder="🔍 Buscar guía (ej. 3D, avenidas, pin)…" value="${esc(query)}"><div class="grid" id="grid">${cardsMarkup()}</div>`;
  $("#q").oninput = e => {
    query = e.target.value;
    $("#grid").innerHTML = cardsMarkup();
  };
}

function drawGuide() {
  const g = data.guides.find(x => x.id === cur);
  if (!g) { location.hash = ""; return; }
  const done = progress(g.id), n = g.steps.length, pct = n ? Math.round(done.filter(x => x < n).length / n * 100) : 0;
  const badges = [g.level, g.time].filter(Boolean).map(b => `<span class="badge">${esc(b)}</span>`).join("");

  const coverSrc = safeImg(g.cover);
  const head = editing
    ? `<div class="cover-edit" data-cover-drop>
         ${coverSrc ? `<img src="${esc(coverSrc)}" alt="Portada">` : ""}
         <div class="row" style="margin-top:0">
           <button type="button" id="upcover">🖼️ ${coverSrc ? "Cambiar portada" : "Añadir portada (resultado final)"}</button>
           ${coverSrc ? `<button type="button" class="d" id="rmcover">Quitar portada</button>` : ""}
         </div>
         <p class="note">También puedes arrastrar una imagen aquí o pegarla con Ctrl+V en el título.</p>
       </div>
       <div class="row" style="margin:14px 0 0"><input id="ge" style="width:84px;font-size:26px;text-align:center" maxlength="4" value="${esc(g.e)}" aria-label="Emoji"><input id="gt" style="flex:1" value="${esc(g.t)}" aria-label="Título"></div>
       <input id="gd" style="margin:8px 0 0" placeholder="Descripción corta" value="${esc(g.d)}">
       <div class="row"><input id="gl" style="flex:1" placeholder="Nivel (ej. Básico / Medio)" value="${esc(g.level || "")}"><input id="gm" style="flex:1" placeholder="Tiempo (ej. ~5 min)" value="${esc(g.time || "")}"></div>
       <div class="row">
         <input id="gvid" style="flex:1" placeholder="Video final (ej. assets/guia/preview.mp4)" value="${esc(g.previewVideo || "")}">
       </div>
       <div class="row">
         <input id="gzip" style="flex:1" placeholder="Paquete .zip o URL Drive (ej. assets/guia/pack.zip)" value="${esc((g.downloads && g.downloads.zip) || "")}">
       </div>
       <div class="row">
         <input id="gaep" style="flex:1" placeholder="Archivo .aep (ej. assets/guia/proyecto.aep)" value="${esc((g.downloads && g.downloads.aep) || "")}">
         <input id="gorig" style="flex:1" placeholder="Video original (ej. assets/guia/original.mp4)" value="${esc((g.downloads && g.downloads.sourceVideo) || "")}">
       </div>`
    : `${coverSrc ? `<img class="hero-cover" src="${esc(coverSrc)}" alt="Resultado final de ${esc(g.t)}">` : ""}
       <div class="hero"><span class="e">${esc(g.e)}</span><h2>${esc(g.t)}</h2></div>
       ${badges ? `<div class="meta-row">${badges}</div>` : ""}
       <p class="desc">${esc(g.d)}</p>`;

  const vidSrc = safeMedia(g.previewVideo);
  const dl = g.downloads || {};
  const zipSrc = safeMedia(dl.zip);
  const aepSrc = safeMedia(dl.aep);
  const origSrc = safeMedia(dl.sourceVideo);
  const isExternalZip = /^https?:\/\//i.test(zipSrc);
  const mediaHtml = (!editing && (vidSrc || zipSrc || aepSrc || origSrc))
    ? `<section class="media-panel" aria-label="Resultado y archivos del proyecto">
         ${vidSrc ? `<h3>Resultado final</h3><video class="preview-video" src="${esc(vidSrc)}" controls playsinline preload="metadata" loop muted></video>` : ""}
         ${(zipSrc || aepSrc || origSrc) ? `<div class="dl-row">
           ${zipSrc ? `<a class="dl-btn" href="${esc(zipSrc)}"${isExternalZip ? ' target="_blank" rel="noopener noreferrer"' : " download"}>🗜️ Descargar proyecto (.zip)</a>` : ""}
           ${aepSrc ? `<a class="dl-btn" href="${esc(aepSrc)}" download>📦 Descargar proyecto (.aep)</a>` : ""}
           ${origSrc ? `<a class="dl-btn" href="${esc(origSrc)}" download>🎞️ Video original optimizado</a>` : ""}
         </div>` : ""}
       </section>`
    : "";

  const steps = g.steps.map((s, i) => {
    const imgs = (s.img || []).map((raw, k) => {
      const src = safeImg(raw); if (!src) return "";
      return editing
        ? `<span class="thumb"><img src="${esc(src)}" alt="Captura"><button data-rm="${i}.${k}" aria-label="Quitar imagen">✕</button></span>`
        : `<img src="${esc(src)}" alt="Captura del paso ${i + 1}" loading="lazy">`;
    }).join("");
    if (!editing) {
      const ok = done.includes(i);
      return `<div class="step${ok ? " done" : ""}"><button class="num" data-chk="${i}" title="Marcar como hecho">${ok ? "✓" : i + 1}</button><div class="box"><h3>${esc(s.t)}</h3>${fmt(s.b)}${imgs ? `<div class="imgs">${imgs}</div>` : ""}</div></div>`;
    }
    return `<div class="step"><div class="num">${i + 1}</div><div class="box" data-drop="${i}">
      <input data-t="${i}" placeholder="Título del paso" value="${esc(s.t)}">
      <textarea data-b="${i}" placeholder="Explica el paso.&#10;**negrita**, *cursiva*, \`#FFD23F\`, '- ' lista, '> ' consejo.&#10;Bloques de expresión con triple backtick \`\`\`.">${esc(s.b)}</textarea>
      <div class="imgs">${imgs}</div>
      <div class="row"><button data-up="${i}">🖼️ Añadir captura</button><button data-mv="${i}.-1" aria-label="Subir">↑</button><button data-mv="${i}.1" aria-label="Bajar">↓</button><button class="d" data-del="${i}">Eliminar</button></div>
    </div></div>`;
  }).join("");

  app.innerHTML = `<div class="guide-bar"><button id="back">← Todas las guías</button>${!editing ? `<button class="sm" id="share">🔗 Copiar enlace</button>` : ""}</div>
    ${head}
    ${mediaHtml}
    ${!editing && n ? `<div class="bar"><i style="width:${pct}%"></i></div><p class="note">Toca el número de cada paso para marcarlo como hecho (${pct}%). <a href="#" id="reset" style="color:inherit">Reiniciar</a></p>` : ""}
    <div class="steps">${steps || '<div class="empty">Esta guía no tiene pasos todavía.</div>'}</div>
    ${editing ? '<div class="row"><button class="p" id="addstep">＋ Añadir paso</button><button class="d" id="delguide">Eliminar guía</button></div>' : ""}`;
}

function draw() {
  editBtn.hidden = !canEdit && !hasDraft;
  editBtn.textContent = editing ? "✓ Listo" : "✏️ Editar";
  editBtn.className = editing ? "on" : "";
  cur ? drawGuide() : drawHome();
}
function route() {
  const h = location.hash.slice(1);
  cur = data.guides.some(g => g.id === h) ? h : null;
  draw(); window.scrollTo(0, 0);
}

/* ---------- Eventos ---------- */
app.addEventListener("click", e => {
  const t = e.target.closest("button,img,a"); if (!t) return;
  const d = t.dataset, g = data.guides.find(x => x.id === cur);
  if (d.copy != null) { copyText(d.copy, "Copiado al portapapeles"); return; }
  if (t.tagName === "IMG" && !t.classList.contains("card-cover")) {
    const src = safeImg(t.src); if (!src) return;
    $("#lb").innerHTML = `<img src="${esc(src)}" alt="">`;
    $("#lb").style.display = "grid"; return;
  }

  if (t.id === "upcover") { const f = document.createElement("input"); f.type = "file"; f.accept = "image/*"; f.onchange = () => setCover(f.files[0]); f.click(); return; }
  if (t.id === "rmcover") { delete g.cover; changed(); drawGuide(); return; }

  if (d.go) { location.hash = d.go; return; }
  if (t.id === "back") { location.hash = ""; return; }
  if (t.id === "share") { copyText(location.href, "Enlace copiado"); return; }
  if (t.id === "new") {
    const id = uid();
    data.guides.push({ id, e: "🎬", t: "Nueva guía", d: "", level: "Básico", time: "~5 min", steps: [] });
    changed(); location.hash = id; return;
  }
  if (t.id === "reset") { e.preventDefault(); setProgress(cur, []); drawGuide(); return; }
  if (d.chk != null) {
    const i = +d.chk, p = progress(cur), k = p.indexOf(i);
    k < 0 ? p.push(i) : p.splice(k, 1); setProgress(cur, p); drawGuide(); return;
  }
  if (!g) return;
  if (t.id === "addstep") { g.steps.push({ t: "", b: "", img: [] }); changed(); drawGuide(); const f = app.querySelectorAll("[data-t]"); f[f.length - 1].focus(); return; }
  if (t.id === "delguide") { if (confirm("¿Eliminar esta guía completa?")) { data.guides = data.guides.filter(x => x !== g); changed(); location.hash = ""; } return; }
  if (d.del != null) { if (confirm("¿Eliminar este paso?")) { g.steps.splice(+d.del, 1); changed(); drawGuide(); } return; }
  if (d.mv) { const [a, b] = d.mv.split(".").map(Number), j = a + b; if (j < 0 || j >= g.steps.length) return; [g.steps[a], g.steps[j]] = [g.steps[j], g.steps[a]]; changed(); drawGuide(); return; }
  if (d.rm) { const [a, b] = d.rm.split(".").map(Number); g.steps[a].img.splice(b, 1); changed(); drawGuide(); return; }
  if (d.up != null) { const f = document.createElement("input"); f.type = "file"; f.accept = "image/*"; f.multiple = true; f.onchange = () => addImages(+d.up, [...f.files]); f.click(); }
});

app.addEventListener("input", e => {
  const x = e.target, g = data.guides.find(v => v.id === cur); if (!g || !editing) return;
  if (x.id === "ge") g.e = x.value;
  else if (x.id === "gt") g.t = x.value;
  else if (x.id === "gd") g.d = x.value;
  else if (x.id === "gl") g.level = x.value;
  else if (x.id === "gm") g.time = x.value;
  else if (x.dataset.t != null) g.steps[+x.dataset.t].t = x.value;
  else if (x.dataset.b != null) g.steps[+x.dataset.b].b = x.value;
  else if (x.id === "gvid") g.previewVideo = x.value.trim();
  else if (x.id === "gzip") { g.downloads = g.downloads || {}; g.downloads.zip = x.value.trim(); }
  else if (x.id === "gaep") { g.downloads = g.downloads || {}; g.downloads.aep = x.value.trim(); }
  else if (x.id === "gorig") { g.downloads = g.downloads || {}; g.downloads.sourceVideo = x.value.trim(); }
  else return;
  changed();
});

app.addEventListener("paste", e => {
  const files = [...e.clipboardData.files].filter(f => f.type.startsWith("image/"));
  if (!files.length) return;
  if (e.target.id === "gt" || e.target.id === "gd") { e.preventDefault(); setCover(files[0]); return; }
  const i = e.target.dataset && e.target.dataset.b;
  if (i != null) { e.preventDefault(); addImages(+i, files); }
});

app.addEventListener("dragover", e => { const b = e.target.closest("[data-drop],[data-cover-drop]"); if (b) { e.preventDefault(); b.classList.add("drop"); } });
app.addEventListener("dragleave", e => { const b = e.target.closest("[data-drop],[data-cover-drop]"); if (b) b.classList.remove("drop"); });
app.addEventListener("drop", e => {
  const cb = e.target.closest("[data-cover-drop]");
  if (cb) {
    e.preventDefault(); cb.classList.remove("drop");
    const f = [...e.dataTransfer.files].find(x => x.type.startsWith("image/"));
    if (f) setCover(f);
    return;
  }
  const b = e.target.closest("[data-drop]"); if (!b) return;
  e.preventDefault(); b.classList.remove("drop");
  addImages(+b.dataset.drop, [...e.dataTransfer.files].filter(f => f.type.startsWith("image/")));
});

banner.addEventListener("click", async e => {
  if (e.target.id === "export") exportData();
  if (e.target.id === "exportJson") exportJson();
  if (e.target.id === "discard" && confirm("Se perderán los cambios que no hayas descargado. ¿Continuar?")) {
    await delDraft(); data = clone(BASE); hasDraft = false; drawBanner(); route();
  }
});

$("#lb").onclick = () => { $("#lb").style.display = "none"; };
document.addEventListener("keydown", e => {
  if (e.key === "Escape") $("#lb").style.display = "none";
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "e") {
    e.preventDefault(); canEdit = true; editing = !editing; draw(); toast(editing ? "Modo editor activo" : "Modo lectura");
  }
});
editBtn.onclick = () => { editing = !editing; draw(); };
$("#home").onclick = e => { e.preventDefault(); location.hash = ""; route(); };
$("#theme").onclick = () => {
  const r = document.documentElement, dark = getComputedStyle(r).colorScheme === "dark";
  r.dataset.theme = dark ? "light" : "dark";
  try { localStorage.setItem("theme", r.dataset.theme); } catch (e) {}
};
try { const t = localStorage.getItem("theme"); if (t) document.documentElement.dataset.theme = t; } catch (e) {}
window.addEventListener("hashchange", route);

/* ---------- Inicio ---------- */
(async () => {
  const draft = await getDraft();
  if (draft && draft.version === BUILD_VERSION && Array.isArray(draft.guides)) {
    const cleanDraft = { guides: draft.guides };
    if (JSON.stringify(cleanDraft) === JSON.stringify(BASE)) delDraft();
    else { data = clone(cleanDraft); hasDraft = true; }
  } else if (draft) {
    await delDraft();
  }
  drawBanner(); route();
})();

})();
