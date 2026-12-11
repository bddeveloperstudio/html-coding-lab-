const toast = (msg) => {
  const el = document.getElementById("toast");
  el.textContent = msg; el.classList.add("show");
  clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove("show"), 2000);
};

const renderLessons = () => {
  const list = state.all ? LESSONS : LESSONS.slice(0, 4);
  document.getElementById("allLessonsBtn").textContent = state.all ? "Show 4 lessons ↑" : "See all 12 lessons →";
  document.getElementById("lessonsList").innerHTML = list.map((l) => `
    <article class="card">
      <div><h3>${l.id}. ${l.title}</h3><p style="margin-top:6px">${l.meta}</p></div>
      <div>
        <div class="bar"><i style="width:${l.p}%"></i></div>
        <div class="card-foot"><span>${l.st}</span><button type="button" class="link-btn load-l" data-id="${l.id}">Try Challenge →</button></div>
      </div>
    </article>`).join("");
};

const openModal = (type) => {
  const box = document.getElementById("modalBg"), title = document.getElementById("modalTitle"), body = document.getElementById("modalBody");
  box.hidden = false;
  if (type === "privacy") {
    title.textContent = `Privacy Policy — ${OWNER.company}`;
    body.innerHTML = `<p><strong>Owner:</strong> ${OWNER.name}</p><h4>Local Storage</h4><p>Your code and progress are saved locally in your browser (<code>localStorage</code>).</p><h4>Sandboxed Preview</h4><p>Code runs inside a sandboxed iframe in your browser.</p>`;
  } else if (type === "terms") {
    title.textContent = `Terms of Service — ${OWNER.company}`;
    body.innerHTML = `<p><strong>Owner:</strong> ${OWNER.name}</p><h4>Ownership</h4><p><strong>${OWNER.company}</strong> platform and branding are owned by <strong>${OWNER.name}</strong>. Your written code remains yours.</p><h4>Acceptable Use</h4><p>Use responsibly for learning and web development testing.</p>`;
  } else if (type === "profile") {
    title.textContent = `Owner Profile — ${OWNER.company}`;
    body.innerHTML = `<p><strong>Company:</strong> ${OWNER.company}</p><p><strong>Owner:</strong> ${OWNER.name}</p><p><strong>Year:</strong> ${OWNER.year}</p>`;
  } else {
    title.textContent = `${type.toUpperCase()} — ${OWNER.company}`;
    body.innerHTML = `<p><strong>${OWNER.company}</strong> • Owned by <strong>${OWNER.name}</strong>.</p><p>Modular multi-file HTML/CSS/JS workspace.</p>`;
  }
};

const openShare = () => {
  run();
  const full = buildDoc(), box = document.getElementById("modalBg");
  box.hidden = false;
  document.getElementById("modalTitle").textContent = "Save & Share";
  document.getElementById("modalBody").innerHTML = `<div class="row"><button type="button" class="btn primary sm" id="dlHtml">Download .html</button><button type="button" class="btn ghost sm" id="cpAll">Copy HTML</button></div><textarea readonly style="width:100%;height:150px;background:#060b15;color:#93c5fd;border:1px solid #334155;border-radius:8px;padding:8px">${full.replace(/</g, "&lt;")}</textarea>`;
  document.getElementById("dlHtml").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([full], { type: "text/html" }));
    a.download = `${state.title.toLowerCase().replace(/\W+/g, "-") || "page"}.html`;
    a.click(); toast("Downloaded!");
  };
  document.getElementById("cpAll").onclick = () => { navigator.clipboard?.writeText(full); toast("Copied HTML!"); };
};

try {
  const saved = JSON.parse(localStorage.getItem(KEY) || "null");
  if (saved?.code) { state.code = { ...state.code, ...saved.code }; state.title = saved.title || state.title; }
} catch {}

document.querySelectorAll(".tab").forEach((b) => (b.onclick = () => setTab(b.dataset.tab)));
area.oninput = save;
area.onscroll = () => (linesEl.scrollTop = area.scrollTop);
document.getElementById("runBtn").onclick = () => { run(); toast("Preview updated!"); };
document.getElementById("refreshBtn").onclick = () => { run(); toast("Refreshed!"); };
document.getElementById("popBtn").onclick = () => { const w = window.open("", "_blank"); w?.document.write(buildDoc()); w?.document.close(); };
document.getElementById("copyBtn").onclick = () => { navigator.clipboard?.writeText(area.value); toast("Copied!"); };
document.getElementById("resetBtn").onclick = () => { state.code = { html: STARTER.html, css: STARTER.css, js: STARTER.js }; state.title = STARTER.title; area.value = state.code[state.tab]; run(); toast("Reset done!"); };
document.querySelectorAll(".mode").forEach((b) => (b.onclick = () => setMode(b.dataset.mode)));
document.getElementById("startBtn").onclick = () => { document.getElementById("editor").scrollIntoView({ behavior: "smooth" }); area.focus(); };
document.getElementById("chipRun").onclick = () => { run(); document.getElementById("editor").scrollIntoView({ behavior: "smooth" }); };
document.getElementById("chipLearn").onclick = () => document.getElementById("lessons").scrollIntoView({ behavior: "smooth" });
document.getElementById("chipShare").onclick = openShare;
document.getElementById("allLessonsBtn").onclick = () => { state.all = !state.all; renderLessons(); };
document.getElementById("lessonsList").onclick = (e) => {
  const btn = e.target.closest(".load-l"); if (!btn) return;
  const l = LESSONS.find((x) => x.id === Number(btn.dataset.id)); if (!l) return;
  state.code = { html: l.html, css: l.css, js: l.js }; state.title = l.title; setTab("html"); run();
  document.getElementById("editor").scrollIntoView({ behavior: "smooth" }); toast(`Loaded ${l.title}`);
};
document.querySelectorAll(".tool-btn").forEach((b) => (b.onclick = () => openTool(b.dataset.tool)));
document.getElementById("closeToolBtn").onclick = () => (document.getElementById("toolBox").hidden = true);
document.querySelectorAll("[data-modal]").forEach((b) => (b.onclick = () => openModal(b.dataset.modal)));
document.getElementById("closeModalBtn").onclick = () => (document.getElementById("modalBg").hidden = true);
document.getElementById("modalBg").onclick = (e) => { if (e.target.id === "modalBg") e.currentTarget.hidden = true; };

area.value = state.code[state.tab];
renderLessons();
run();