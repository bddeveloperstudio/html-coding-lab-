const openTool = (key) => {
  const box = document.getElementById("toolBox");
  const t = document.getElementById("toolTitle");
  const b = document.getElementById("toolBody");
  box.hidden = false;

  if (key === "color") {
    t.textContent = "🎨 Color Picker — HEX & RGB";
    b.innerHTML = `<div class="row"><input type="color" id="cp" value="#22d3ee"/><input class="inp" id="hex" value="#22D3EE" readonly/><input class="inp" id="rgb" value="rgb(34, 211, 238)" readonly/><button type="button" class="btn primary sm" id="cpHex">Copy HEX</button></div><div class="swatch" id="sw" style="background:#22d3ee">#22D3EE • rgb(34, 211, 238)</div>`;
    const cp = document.getElementById("cp"), hex = document.getElementById("hex"), rgb = document.getElementById("rgb"), sw = document.getElementById("sw");
    cp.oninput = () => {
      const h = cp.value.toUpperCase();
      const r = parseInt(h.slice(1, 3), 16), g = parseInt(h.slice(3, 5), 16), bl = parseInt(h.slice(5, 7), 16);
      hex.value = h; rgb.value = `rgb(${r}, ${g}, ${bl})`; sw.style.background = h; sw.textContent = `${h} • ${rgb.value}`;
    };
    document.getElementById("cpHex").onclick = () => { navigator.clipboard?.writeText(hex.value); toast(`Copied ${hex.value}`); };
  } else if (key === "flex") {
    t.textContent = "⊞ Flexbox Playground";
    b.innerHTML = `<div class="row"><label>Justify: <select class="inp" id="fj"><option>flex-start</option><option selected>center</option><option>space-between</option></select></label><label>Align: <select class="inp" id="fa"><option>stretch</option><option selected>center</option><option>flex-start</option><option>flex-end</option></select></label></div><div class="flex-box" id="fb"><span class="flex-item">1</span><span class="flex-item">2</span><span class="flex-item">3</span></div>`;
    const fb = document.getElementById("fb");
    document.getElementById("fj").onchange = (e) => (fb.style.justifyContent = e.target.value);
    document.getElementById("fa").onchange = (e) => (fb.style.alignItems = e.target.value);
  } else if (key === "a11y") {
    t.textContent = "♿ Accessibility Checker";
    const doc = new DOMParser().parseFromString(area.value, "text/html");
    const h1s = doc.querySelectorAll("h1").length;
    const noAlt = [...doc.querySelectorAll("img")].filter((i) => !i.alt.trim()).length;
    b.innerHTML = `<p>H1 count: <strong>${h1s}</strong> • Images missing alt: <strong>${noAlt}</strong></p>`;
  } else {
    t.textContent = "Rε Regex Tester";
    b.innerHTML = `<div class="row"><input class="inp" id="rp" value="[a-z]+@[a-z]+\\.[a-z]+"/><input class="inp" id="rt" value="zakir@jssignalcraft.com"/><button type="button" class="btn primary sm" id="rm">Match</button></div><p id="ro"></p>`;
    const check = () => {
      try {
        const m = document.getElementById("rt").value.match(new RegExp(document.getElementById("rp").value, "g"));
        document.getElementById("ro").textContent = m ? `Matched: ${m.join(", ")}` : "No match";
      } catch (e) { document.getElementById("ro").textContent = e.message; }
    };
    document.getElementById("rm").onclick = check; check();
  }
};