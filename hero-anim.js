/* Hero intro: the roses bloom open, then the gold lead lines catch the light now and then.
   The page shows each ornament as base + still roses layer; this script swaps the still roses for one
   tile per rose (same image, already loaded) and adds the gold shimmer and sparkles.
   Without JS or with "reduced motion" the still layers simply stay. */
(() => {
  const root = document.documentElement;
  if (!root.classList.contains("motion")) return;

  // Rose boxes and sparkle points in % of each image (generated from the Figma renders)
  const DATA = {"hero-top":{"w":3028,"h":1600,"roses":[[2.609,16.875,4.26,8.188],[93.098,16.938,4.26,8.188],[1.09,23.938,9.841,18.125],[89.069,23.938,9.346,18.125],[15.159,42.375,4.756,8.438],[80.086,42.438,4.723,8.375],[3.732,43.688,12.847,18.688],[83.454,43.688,12.781,18.75],[2.147,57.75,5.779,10.938],[91.942,57.75,6.242,11.563]],"sparks":[[96.27,74.88],[53.8,37],[98.41,34.81],[93.99,53.31],[38.61,45.06],[26.55,38.19],[8.19,55.19],[19.12,48.81],[1.85,75.25],[88.18,28.94],[63.01,41.06]]},"hero-bottom":{"w":2934,"h":1448,"roses":[[92.808,28.798,6.408,12.638],[1.193,29.489,5.93,11.948],[2.829,36.326,13.088,20.511],[84.151,36.326,13.054,20.511],[14.451,48.964,4.874,9.254],[80.709,48.964,4.84,9.254],[0.102,58.494,10.055,19.959],[89.877,58.564,9.543,19.89],[93.967,77.003,4.397,9.116],[1.67,77.072,4.363,9.047]],"sparks":[[3.82,78.31],[99.42,48],[16.36,41.3],[61.9,64.57],[6.54,57.8],[30.33,65.19],[48.09,55.32],[97.44,78.59],[84.9,63.4],[89.43,46.48],[76.86,52.14],[15.27,67.68]]},"hero-top-mobile":{"w":924,"h":590,"roses":[[63.528,0,8.983,12.712],[27.273,0,9.091,12.542],[6.818,3.898,22.619,28.475],[70.346,4.237,22.727,28.136],[4.329,25.932,9.416,13.39],[86.039,26.102,9.307,13.051]],"sparks":[[98.48,77.12],[2.27,16.1],[86.36,11.53],[98.48,40.34],[87.88,28.31],[4.55,42.71],[12.88,28.81]]},"hero-bottom-mobile":{"w":1026,"h":1026,"roses":[[7.797,34.211,8.577,8.382],[83.431,35.088,8.577,7.505],[68.713,39.864,21.93,16.179],[9.259,39.961,22.125,16.082],[29.142,51.17,7.505,6.823],[62.963,51.365,7.505,6.725],[5.848,61.696,16.179,16.862],[77.973,61.696,16.179,16.862],[7.7,78.752,6.725,6.823],[85.478,78.752,6.725,6.823]],"sparks":[[87.04,82.46],[18.52,41.42],[94.93,34.6],[21.15,66.86],[95.13,56.73],[88.3,44.44],[81.29,68.03]]}};

  const hero = document.querySelector(".hero__inner");
  const desktop = window.matchMedia("(min-width: 760px)");
  const DIR = "assets/img/anim/";

  const load = (src) =>
    new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => (img.decode ? img.decode().catch(() => {}) : Promise.resolve()).then(() => resolve(img));
      img.onerror = reject;
      img.src = src;
    });

  const build = (part, key) => {
    const d = DATA[key];
    const orn = document.createElement("div");
    orn.className = `orn orn--${part}`;
    orn.setAttribute("aria-hidden", "true");
    orn.style.aspectRatio = `${d.w} / ${d.h}`;

    // biggest roses open first, buds follow
    const roses = d.roses.map((b, i) => ({ b, i })).sort((a, z) => z.b[2] * z.b[3] - a.b[2] * a.b[3]);
    roses.forEach(({ b }, n) => {
      const [x, y, w, h] = b;
      const r = document.createElement("div");
      r.className = "orn__rose";
      r.style.cssText =
        `left:${x}%;top:${y}%;width:${w}%;height:${h}%;` +
        `background-image:url(${DIR + key}-roses.webp);` +
        `background-size:${(100 / w) * 100}% ${(100 / h) * 100}%;` +
        `background-position:${w >= 100 ? 0 : (x / (100 - w)) * 100}% ${h >= 100 ? 0 : (y / (100 - h)) * 100}%;` +
        `--delay:${(0.25 + n * 0.14 + Math.random() * 0.12).toFixed(2)}s;` +
        `--turn:${(n % 2 ? 1 : -1) * (24 + Math.random() * 18)}deg;`;
      orn.appendChild(r);
    });

    const gold = document.createElement("div");
    gold.className = "orn__gold";
    const mask = `url(${DIR + key}-gold.webp)`;
    gold.style.webkitMaskImage = mask;
    gold.style.maskImage = mask;
    orn.appendChild(gold);

    d.sparks.forEach(([x, y], n) => {
      const sp = document.createElement("span");
      sp.className = "orn__spark";
      sp.style.cssText = `left:${x}%;top:${y}%;--delay:${(3 + n * 1.7 + Math.random() * 2).toFixed(2)}s;--size:${(0.8 + Math.random() * 0.5).toFixed(2)};`;
      orn.appendChild(sp);
    });
    return orn;
  };

  let current = null;
  const start = () => {
    const suffix = desktop.matches ? "" : "-mobile";
    if (current === suffix) return;
    current = suffix;
    hero.querySelectorAll(".orn").forEach((o) => o.remove());
    const keys = ["hero-top" + suffix, "hero-bottom" + suffix];
    Promise.all(keys.map((k) => load(DIR + k + "-roses.webp")))
      .then(() => {
        if (current !== suffix) return;
        const top = build("top", keys[0]);
        const bottom = build("bottom", keys[1]);
        hero.querySelector(".hero__roses--top").after(top);
        hero.querySelector(".hero__roses--bottom").after(bottom);
        hero.classList.add("is-animated");
      })
      .catch(() => hero.classList.add("anim-failed"));
  };

  start();
  desktop.addEventListener ? desktop.addEventListener("change", start) : desktop.addListener(start);
})();
