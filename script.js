const effects = [
  {
    name: "Press Effect", className: "press", glyph: "✓",
    code: `.button {\n  width: 150px;\n  height: 150px;\n  border-radius: 50%;\n  background: #e3e7ed;\n  box-shadow:\n    12px 12px 25px #b9c1cc,\n    -12px -12px 25px #ffffff;\n}\n.button:active {\n  transform: scale(.90);\n  box-shadow:\n    inset 8px 8px 15px #b9c1cc,\n    inset -8px -8px 15px #ffffff;\n}`
  },
  {
    name: "Lift Effect", className: "lift", glyph: "↑",
    code: `.button:hover {\n  transform: translateY(-12px);\n  box-shadow:\n    18px 20px 35px #b9c1cc,\n    -18px -18px 35px #ffffff;\n}\n.button:active {\n  transform: translateY(-3px);\n}`
  },
  {
    name: "Rotating Ring", className: "ring", glyph: "⚙",
    code: `.button::before {\n  content: ""; position: absolute;\n  inset: -7px; border-radius: 50%;\n  border: 3px solid transparent;\n  border-top-color: #596579;\n  border-right-color: #596579; opacity: 0;\n}\n.button:hover::before {\n  opacity: 1;\n  animation: rotateRing 1s linear infinite;\n}\n@keyframes rotateRing {\n  to { transform: rotate(360deg); }\n}`
  },
  {
    name: "Shine Effect", className: "shine", glyph: "→",
    code: `.button {\n  overflow: hidden;\n}\n.button::before {\n  content: "";\n  position: absolute;\n  width: 45px;\n  height: 220px;\n  background: rgba(255,255,255,.55);\n  transform: rotate(35deg) translateX(-180px);\n  transition: .8s;\n}\n.button:hover::before {\n  transform: rotate(35deg) translateX(250px);\n}`
  },
  {
    name: "3D Click", className: "click3d", glyph: "+",
    code: `.button {\n  box-shadow:\n    0 12px 0 #b7bfca,\n    12px 25px 30px rgba(0,0,0,.15);\n}\n.button:hover {\n  transform: translateY(-6px);\n}\n.button:active {\n  transform: translateY(9px);\n  box-shadow:\n    0 3px 0 #b7bfca,\n    5px 10px 15px rgba(0,0,0,.15);\n}`
  }
];

let current = 0;
const button = document.getElementById("mainButton");
const nameNode = document.getElementById("effectName");
const glyph = document.getElementById("buttonGlyph");
const codeNode = document.getElementById("cssCode");
const counter = document.getElementById("counter");
const toast = document.getElementById("toast");

function render() {
  const effect = effects[current];
  button.className = `main-button ${effect.className}`;
  button.classList.remove("is-active");
  button.setAttribute("aria-label", `${effect.name} demo button`);
  nameNode.textContent = effect.name;
  glyph.textContent = effect.glyph;
  codeNode.textContent = effect.code;
  counter.textContent = `${String(current + 1).padStart(2, "0")} / 05`;
  document.getElementById("previous").disabled = current === 0;
  document.getElementById("next").disabled = current === effects.length - 1;
}

document.getElementById("previous").addEventListener("click", () => {
  current = (current - 1 + effects.length) % effects.length;
  render();
});
document.getElementById("next").addEventListener("click", () => {
  current = (current + 1) % effects.length;
  render();
});
button.addEventListener("click", () => {
  button.classList.toggle("is-active");
});

document.getElementById("copyCss").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(codeNode.textContent);
    notify("CSS copied");
  } catch {
    notify("Select the CSS text and copy manually");
  }
});

function notify(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => toast.classList.remove("show"), 1500);
}

render();
