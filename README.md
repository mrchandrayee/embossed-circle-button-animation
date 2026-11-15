# Embossed Circle Button Animation — Runnable Project

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/embossed-circle-button-animation/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

Recreated from the supplied 25.03-second, 720 × 1280 screen recording.

## Five effects shown in the video
1. Press Effect
2. Lift Effect
3. Rotating Ring
4. Shine Effect
5. 3D Click

The UI has a pale neumorphic preview area, a circular raised button, left/right navigation and a dark CSS code panel. The counter runs from `01 / 05` through `05 / 05`.

## Readable CSS extracted from the screen
The recording visibly shows the following declarations and values. They are transcribed in the per-effect code panel and implemented in the stylesheet:

**Press Effect**
```css
.button {
  width: 150px;
  height: 150px;
  border-radius: 50%;
  background: #e3e7ed;
  box-shadow:
    12px 12px 25px #b9c1cc,
    -12px -12px 25px #ffffff;
}
.button:active {
  transform: scale(.90);
  box-shadow:
    inset 8px 8px 15px #b9c1cc,
    inset -8px -8px 15px #ffffff;
}
```

**Lift Effect**
```css
.button:hover {
  transform: translateY(-12px);
  box-shadow:
    18px 20px 35px #b9c1cc,
    -18px -18px 35px #ffffff;
}
.button:active {
  transform: translateY(-3px);
}
```

**Rotating Ring**
```css
.button::before {
  content: ""; position: absolute;
  inset: -7px; border-radius: 50%;
  border: 3px solid transparent;
  border-top-color: #596579;
  border-right-color: #596579; opacity: 0;
}
.button:hover::before {
  opacity: 1;
  animation: rotateRing 1s linear infinite;
}
@keyframes rotateRing {
  to { transform: rotate(360deg); }
}
```

**Shine Effect**
```css
.button { overflow: hidden; }
.button::before {
  content: "";
  position: absolute;
  width: 45px;
  height: 220px;
  background: rgba(255,255,255,.55);
  transform: rotate(35deg) translateX(-180px);
  transition: .8s;
}
.button:hover::before {
  transform: rotate(35deg) translateX(250px);
}
```

**3D Click**
```css
.button {
  box-shadow:
    0 12px 0 #b7bfca,
    12px 25px 30px rgba(0,0,0,.15);
}
.button:hover { transform: translateY(-6px); }
.button:active {
  transform: translateY(9px);
  box-shadow:
    0 3px 0 #b7bfca,
    5px 10px 15px rgba(0,0,0,.15);
}
```

## Run
Extract the ZIP and open `index.html` in a modern browser. No dependencies or build tools required.

## Files
- `index.html` — preview, navigation and code panel
- `style.css` — neumorphic button styles and all five effects
- `script.js` — effect switching, active state and copy CSS
- `README.md` — extracted code and run instructions

## Source fidelity
The CSS snippets above are based on readable portions of the screen recording. The video does not expose the complete original HTML and JavaScript, so those parts have been reconstructed to create a working standalone project. The source uses `150px` for the original button, while the responsive demo renders it at a smaller 72px size to match the phone-sized preview.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
