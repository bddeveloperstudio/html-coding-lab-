const langs = [
  { key: "html", label: "HTML" },
  { key: "css", label: "style.css" },
  { key: "js", label: "script.js" },
  { key: "python", label: "Python" },
  { key: "nodejs", label: "Node.js" },
  { key: "php", label: "PHP" },
  { key: "sql", label: "SQL" },
  { key: "json", label: "JSON" },
  { key: "ts", label: "TypeScript" }
];

let currentLang = "html";
let currentStep = 0;
let autoPlayTimer = null;

const tabsEl = document.getElementById("lang-tabs");
const lineListEl = document.getElementById("line-list");
const fullCodeEl = document.getElementById("full-code");
const stepLabelEl = document.getElementById("step-label");
const autoPlayBtn = document.getElementById("autoplay-btn");
const resetBtn = document.getElementById("reset-btn");
const copyBtn = document.getElementById("copy-btn");
const copyStatusEl = document.getElementById("copy-status");

function stopAutoPlay() {
  if (autoPlayTimer !== null) {
    clearInterval(autoPlayTimer);
    autoPlayTimer = null;
  }
  autoPlayBtn.textContent = "▶ Auto-Play";
}

function startAutoPlay() {
  stopAutoPlay();
  autoPlayBtn.textContent = "⏸ Stop";
  autoPlayTimer = setInterval(() => {
    const maxIdx = LANG_STAGES[currentLang].length - 1;
    if (currentStep < maxIdx) {
      currentStep++;
      render();
    } else {
      stopAutoPlay();
    }
  }, 1500);
}

function renderTabs() {
  tabsEl.innerHTML = "";
  langs.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = item.label;
    btn.className = item.key === currentLang ? "active" : "";
    btn.onclick = () => {
      stopAutoPlay();
      currentLang = item.key;
      currentStep = 0;
      copyStatusEl.textContent = "";
      render();
    };
    tabsEl.appendChild(btn);
  });
}

function render() {
  renderTabs();
  const stages = LANG_STAGES[currentLang];
  if (!stages || !stages.length) return;

  if (currentStep < 0) currentStep = 0;
  if (currentStep >= stages.length) currentStep = stages.length - 1;

  const stage = stages[currentStep];
  stepLabelEl.textContent = stage.name;
  lineListEl.innerHTML = "";

  const codeLines = [];

  stage.lines.forEach((entry, idx) => {
    codeLines.push(entry.code);

    const card = document.createElement("div");
    card.className = "line-card";

    const codeEl = document.createElement("div");
    codeEl.className = "line-code";
    codeEl.textContent = `Line ${idx + 1}: ${entry.code}`;

    const descEl = document.createElement("div");
    descEl.className = "line-desc";
    descEl.textContent = `কাজ: ${entry.desc}`;

    card.appendChild(codeEl);
    card.appendChild(descEl);
    lineListEl.appendChild(card);
  });

  fullCodeEl.textContent = codeLines.join("\n");
}

function copyFullCode() {
  const textToCopy = fullCodeEl.textContent || "";
  if (!textToCopy) return;

  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(textToCopy).then(() => {
      copyStatusEl.textContent = "সম্পূর্ণ কোড কপি হয়েছে!";
    }).catch(() => {
      fallbackCopy(textToCopy);
    });
  } else {
    fallbackCopy(textToCopy);
  }
}

function fallbackCopy(text) {
  const tempArea = document.createElement("textarea");
  tempArea.value = text;
  tempArea.setAttribute("readonly", "");
  tempArea.style.position = "absolute";
  tempArea.style.left = "-9999px";
  document.body.appendChild(tempArea);
  tempArea.select();
  try {
    document.execCommand("copy");
    copyStatusEl.textContent = "সম্পূর্ণ কোড কপি হয়েছে!";
  } catch (err) {
    copyStatusEl.textContent = "কপি করা যায়নি, ম্যানুয়ালি কপি করুন।";
  }
  document.body.removeChild(tempArea);
}

document.getElementById("prev-step").onclick = () => {
  stopAutoPlay();
  if (currentStep > 0) {
    currentStep--;
    render();
  }
};

document.getElementById("next-step").onclick = () => {
  stopAutoPlay();
  const maxIdx = LANG_STAGES[currentLang].length - 1;
  if (currentStep < maxIdx) {
    currentStep++;
    render();
  }
};

autoPlayBtn.onclick = () => {
  if (autoPlayTimer !== null) {
    stopAutoPlay();
  } else {
    const maxIdx = LANG_STAGES[currentLang].length - 1;
    if (currentStep >= maxIdx) {
      currentStep = 0;
      render();
    }
    startAutoPlay();
  }
};

resetBtn.onclick = () => {
  stopAutoPlay();
  currentStep = 0;
  copyStatusEl.textContent = "";
  render();
};

copyBtn.onclick = copyFullCode;

render();