const area = document.getElementById("codeArea");
const linesEl = document.getElementById("lines");
const frame = document.getElementById("frame");

const updateLines = () => {
  const n = area.value.split("\n").length || 1;
  linesEl.textContent = Array.from({ length: n }, (_, i) => i + 1).join("\n");
};

const save = () => {
  updateLines();
  try { localStorage.setItem(KEY, JSON.stringify({ title: state.title, code: state.code })); } catch {}
  const kb = (new Blob([area.value]).size / 1024).toFixed(1);
  document.getElementById("metaInfo").textContent = `Auto-saved • ${kb}KB • UTF-8`;
};

const buildDoc = () => `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>${state.code.css}</style></head><body>${state.code.html}<script>try{${state.code.js}}catch(e){console.error(e)}<\/script></body></html>`;

const run = () => {
  state.code[state.tab] = area.value;
  frame.srcdoc = buildDoc();
  document.getElementById("activeTitle").textContent = `Active: ${state.title}`;
  document.getElementById("docTitleMini").textContent = state.title;
  save();
};

const setTab = (t) => {
  state.code[state.tab] = area.value;
  state.tab = t;
  document.querySelectorAll(".tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === t));
  area.value = state.code[t];
  save();
};

const setMode = (m) => {
  document.querySelectorAll(".mode").forEach((b) => b.classList.toggle("active", b.dataset.mode === m));
  const st = document.getElementById("stage");
  st.classList.toggle("mobile", m === "mobile");
  st.classList.toggle("clean", m === "clean");
  document.getElementById("dimInfo").textContent =
    m === "mobile" ? "Rendered Output • 380×640" : m === "clean" ? "Rendered Output • Clean" : "Rendered Output • 1024×640";
};