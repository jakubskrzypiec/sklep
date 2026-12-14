// ---------- katalog: kilka przykładowych produktów Lasting (ceny w PLN orientacyjne) ----------
const SOCK = ["34-37", "38-41", "42-45", "46-49"];
const P = [
  {
    id: 1,
    cat: "skarpety",
    sub: "Trekking",
    name: "TKS 834 – skarpety trekkingowe",
    price: 15,
    img: "tks-834-trekking-socks",
    sizes: SOCK,
    act: ["trekking"],
  },
  {
    id: 2,
    cat: "skarpety",
    sub: "Trekking · merino",
    name: "WHI – skarpety trekkingowe merino",
    price: 49,
    img: "whi-merino-trekking-socks",
    sizes: SOCK,
    act: ["trekking", "codzien"],
  },
  {
    id: 3,
    cat: "skarpety",
    sub: "Narciarstwo",
    name: "SKG – podkolanówki narciarskie",
    price: 49,
    img: "skg-knee-high-ski-socks",
    sizes: SOCK,
    act: ["narty"],
  },
  {
    id: 5,
    cat: "bielizna",
    sub: "Męska",
    name: "ANDY – kalesony termoaktywne bezszwowe",
    price: 27,
    img: "andy-mens-seamless-thermal-underpants",
    sizes: ["S/M", "L/XL", "2XL/3XL"],
    act: ["narty", "rower"],
  },
  {
    id: 6,
    cat: "bielizna",
    sub: "Damska",
    name: "ANGELINA – koszulka termoaktywna bezszwowa",
    price: 165,
    img: "angelina-womens-seamless-thermal-undershirt",
    sizes: ["XS", "S/M", "L/XL"],
    act: ["narty", "bieganie"],
  },
  {
    id: 8,
    cat: "koszulki",
    sub: "Męska · merino",
    name: "QUIDO – koszulka z wełny merino",
    price: 279,
    img: "quido-mens-short-sleeve-merino-wool-t-shirt",
    sizes: ["S", "M", "L", "XL", "XXL"],
    act: ["trekking", "codzien"],
  },
  {
    id: 9,
    cat: "koszulki",
    sub: "Męska · merino",
    name: "WESOR – koszulka merino bezszwowa",
    price: 153,
    img: "wesor-mens-merino-seamless-short-sleeve-shirt",
    sizes: ["S/M", "L/XL", "2XL/3XL"],
    act: ["rower", "bieganie"],
  },
  {
    id: 11,
    cat: "koszulki",
    sub: "Damska · merino",
    name: "IRENA 4141 – koszulka merino, fioletowa",
    price: 259,
    img: "irena-4141-womens-merino-t-shirt-purple",
    sizes: ["XS", "S", "M", "L", "XL"],
    act: ["trekking", "codzien"],
  },
  {
    id: 12,
    cat: "akcesoria",
    sub: "Kominiarki",
    name: "ARGO – kominiarka bezszwowa",
    price: 36,
    img: "argo-seamless-balaclava",
    sizes: ["Uniwersalny"],
    act: ["narty", "rower"],
  },
];
const sources = [
  "446-8805-tks-834-trekking-socks.html",
  "472-9055-whi-merino-trekking-socks.html",
  "467-8996-skg-knee-high-ski-socks.html",
  "underpants/16429-53519-andy-9080-mens-seamless-pants-8595067816067.html",
  "482-9451-angelina-womens-seamless-thermal-undershirt.html",
  "473-9118-quido-mens-short-sleeve-merino-wool-t-shirt.html",
  "t-shirt-short-sleeve/26455-64790-wesor-6190-mens-merino-seamless-t-shirt-green-8596445239805.html",
  "703-13443-irena-4141-womens-merino-t-shirt-purple.html",
  "565-argo-seamless-balaclava.html",
];
const specs = {
  1: [
    "50% polipropylen ISOLFIL, 35% SILTEX, 10% nylon, 5% elastan",
    "Skarpety na piesze wycieczki. Elastyczna strefa na podbiciu pomaga utrzymać skarpetę na miejscu podczas marszu.",
  ],
  2: [
    "55% wełna merino, 39% poliamid, 3% polipropylen SILTEX, 3% LYCRA",
    "Na dłuższe wędrówki w butach trekkingowych. Wełna merino pomaga ograniczyć nieprzyjemne zapachy, a poliamid zwiększa trwałość dzianiny.",
  ],
  3: [
    "45% akryl, 35% SILTEX, 15% nylon, 5% elastan",
    "Wysokie skarpety do butów narciarskich. Sięgają pod kolano, a elastyczny ściągacz utrzymuje je na łydce.",
  ],
  5: [
    "70% POS, 24% PAD, 6% EL · 320 g/m²",
    "Męskie kalesony na chłodne dni. Dopasowany, bezszwowy krój dobrze układa się pod spodniami narciarskimi.",
  ],
  6: [
    "70% POS, 24% PAD, 6% EL · 320 g/m²",
    "Damska warstwa termiczna na zimowe treningi. Elastyczna dzianina przylega do ciała i pozwala swobodnie poruszać ramionami.",
  ],
  8: [
    "100% wełna merino · 160 g/m² · 16 µm",
    "Lekka męska koszulka z australijskiej wełny merino. Raglanowe rękawy i płaskie szwy zapewniają wygodę pod plecakiem. Latem noś ją samodzielnie, zimą pod bluzą.",
  ],
  9: [
    "90% wełna merino, 10% poliamid",
    "Bezszwowa koszulka z krótkim rękawem na rower i do biegania. Dodatek poliamidu wzmacnia dzianinę z wełny merino.",
  ],
  11: [
    "100% wełna merino · 160 g/m² · 16 µm",
    "Damska koszulka z cienkiej, jednowarstwowej dzianiny. Sprawdzi się na letnim szlaku i jako pierwsza warstwa w chłodniejsze dni.",
  ],
  12: [
    "87% polipropylen SILTEX, 10% poliamid, 3% elastan · 200 g/m²",
    "Lekka kominiarka pod kask. Elastyczna dzianina osłania głowę i szyję, a bezszwowa konstrukcja ogranicza ucisk.",
  ],
};
P.forEach((p, i) => {
  p.brand = "Lasting";
  p.code = p.name.split(" – ")[0];
  p.url = "#produkt/" + p.code.toLowerCase().replaceAll(" ", "-");
  p.src = "https://shop.lasting.eu/en/" + sources[i];
});
P.sort(
  (a, b) =>
    [8, 11, 2, 6, 9, 12, 5, 3, 1].indexOf(a.id) -
    [8, 11, 2, 6, 9, 12, 5, 3, 1].indexOf(b.id),
);
const CATS = {
  skarpety: "Skarpety",
  bielizna: "Bielizna termoaktywna",
  koszulki: "Koszulki merino",
  akcesoria: "Akcesoria",
};
const ACTS = {
  trekking: "Trekking",
  narty: "Narciarstwo",
  rower: "Rower",
  bieganie: "Bieganie",
  codzien: "Na co dzień",
};
const MAXP = 300;
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const img = (p) =>
  `<img src="img/p/${p.img}.jpg" alt="${p.name}" loading="lazy">`;
const zl = (n) => n.toLocaleString("pl-PL") + " zł";
const pl = (n, a = "produkt", b = "produkty", c = "produktów") =>
  n +
  " " +
  (n === 1
    ? a
    : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)
      ? b
      : c);
const priceH = (p) => `<div class="price"><b>${zl(p.price)}</b></div>`;
const ICO = {
  arrow:
    '<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M3 8h10M9 4l4 4-4 4"/></svg>',
  msg: '<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M2 3h14v10H7l-5 3z"/></svg>',
  bag: '<svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M2.5 5h11l-1 9h-9z"/><path d="M5.5 5V4a2.5 2.5 0 0 1 5 0v1"/></svg>',
};

// ---------- kafelki + aktywności ----------
function shelf(products) {
  return products
    .map(
      (p) =>
        `<a href="${p.url}"><div>${img(p)}</div><h3>${p.code}</h3><span>${p.name.split(" – ")[1]}</span><strong>${zl(p.price)}</strong></a>`,
    )
    .join("");
}
$("#featured").innerHTML = shelf(
  [11, 2, 8, 6].map((id) => P.find((p) => p.id === id)),
);
const materials = {
  pure: [
    "Czysta wełna merino",
    "QUIDO i IRENA powstają z lekkiej dzianiny o gramaturze 160 g/m². W ciepłe dni wystarczy sama koszulka. Kiedy temperatura spada, załóż na nią bluzę.",
  ],
  mix: [
    "Merino z dodatkami",
    "W modelu WESOR wełna stanowi 90% dzianiny, w skarpetach WHI jest jej 55%. Poliamid dodaje wytrzymałości w miejscach narażonych na tarcie.",
  ],
  tech: [
    "Włókna syntetyczne",
    "Szukasz odzieży bez wełny? W tej grupie znajdziesz bezszwową bieliznę, kominiarkę i skarpety na szlak lub na narty.",
  ],
};
function showMaterial(key) {
  const [title, copy] = materials[key];
  const models = P.filter((p) => {
    const m = specs[p.id][0];
    return (
      key ===
      (m.startsWith("100%") ? "pure" : m.includes("merino") ? "mix" : "tech")
    );
  });
  $$(".tabs button").forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.mat === key)),
  );
  $("#byMaterial").innerHTML =
    `<div><h3>${title}</h3><p>${copy}</p></div><div class="shelf">${shelf(models)}</div>`;
}
$$(".tabs button").forEach(
  (b) => (b.onclick = () => showMaterial(b.dataset.mat)),
);
showMaterial("pure");
$("#acts").insertAdjacentHTML(
  "beforeend",
  Object.entries(ACTS)
    .map(
      ([k, v]) => `<a class="chip-btn" href="#sklep" data-act="${k}">${v}</a>`,
    )
    .join(""),
);

// ---------- filtry ----------
const st = {
  cats: new Set(),
  sizes: new Set(),
  act: null,
  max: MAXP,
  q: "",
  sort: "pop",
};
const allSizes = [...new Set(P.flatMap((p) => p.sizes))];
$("#filters").innerHTML = `<h4>Kategoria</h4>${Object.entries(CATS)
  .map(
    ([k, v]) =>
      `<label><input type="checkbox" data-f="cats" value="${k}">${v}<small>${P.filter((p) => p.cat === k).length}</small></label>`,
  )
  .join("")}
<h4>Rozmiar</h4><div class="szs">${allSizes.map((s) => `<label><input type="checkbox" data-f="sizes" value="${s}"><span>${s}</span></label>`).join("")}</div>
<h4>Cena do: <span id="maxv">${zl(MAXP)}</span></h4><input type="range" id="max" min="10" max="${MAXP}" step="5" value="${MAXP}" aria-label="Maksymalna cena"><div class="range-v"><span>10 zł</span><span>${zl(MAXP)}</span></div>
<button class="btn block sm" id="fDone" style="margin-top:20px">Pokaż produkty</button>`;
$("#filters").addEventListener("change", (e) => {
  const f = e.target.dataset.f;
  if (f) {
    e.target.checked ? st[f].add(e.target.value) : st[f].delete(e.target.value);
  }
  render();
});
$("#max").addEventListener("input", (e) => {
  st.max = +e.target.value;
  $("#maxv").textContent = zl(st.max);
  render();
});
$("#sort").addEventListener("change", (e) => {
  st.sort = e.target.value;
  render();
});
$("#q").addEventListener("input", (e) => {
  const query = e.target.value;
  st.cats.clear();
  st.sizes.clear();
  st.act = null;
  st.max = MAXP;
  st.q = query.toLowerCase().trim();
  syncUI();
  render();
});
$("#q").addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    location.hash = "sklep";
    $("#sklep").scrollIntoView();
  }
});
$("#fabFilter").onclick = () => {
  $("#filters").classList.add("open");
  $("#ov").classList.add("on");
};
$("#fDone").onclick = () => {
  closeAll();
  $("#sklep").scrollIntoView();
};

function syncUI() {
  $$("#filters input[data-f]").forEach(
    (i) => (i.checked = st[i.dataset.f].has(i.value)),
  );
  $("#max").value = st.max;
  $("#maxv").textContent = zl(st.max);
  const one = st.cats.size === 1 ? [...st.cats][0] : null;
  $$("nav.cats a").forEach((a) =>
    a.classList.toggle("on", !!one && a.dataset.cat === one),
  );
  $$(".chip-btn").forEach((a) =>
    a.classList.toggle("on", a.dataset.act === st.act),
  );
}
function reset() {
  st.cats.clear();
  st.sizes.clear();
  st.act = null;
  st.max = MAXP;
  st.q = "";
  $("#q").value = "";
}
document.addEventListener("click", (e) => {
  const c = e.target.closest("[data-cat]");
  if (c) {
    reset();
    if (c.dataset.cat) st.cats.add(c.dataset.cat);
    $("#nav").classList.remove("open");
    syncUI();
    render();
    return;
  }
  const a = e.target.closest("[data-act]");
  if (a) {
    const k = a.dataset.act,
      was = st.act === k;
    reset();
    st.act = was ? null : k;
    syncUI();
    render();
    return;
  }
});
$("#activeF").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const [k, v] = b.dataset.rm.split(":");
  if (k === "all") reset();
  else if (k === "cats" || k === "sizes") st[k].delete(v);
  else if (k === "act") st.act = null;
  else if (k === "max") st.max = MAXP;
  else if (k === "q") {
    st.q = "";
    $("#q").value = "";
  }
  syncUI();
  render();
});

function render() {
  let L = P.filter(
    (p) =>
      (!st.cats.size || st.cats.has(p.cat)) &&
      (!st.sizes.size || p.sizes.some((s) => st.sizes.has(s))) &&
      (!st.act || p.act.includes(st.act)) &&
      p.price <= st.max &&
      (!st.q ||
        (p.brand + " " + p.name + " " + p.sub + " " + CATS[p.cat])
          .toLowerCase()
          .includes(st.q)),
  );
  const S = {
    asc: (a, b) => a.price - b.price,
    desc: (a, b) => b.price - a.price,
    name: (a, b) => a.name.localeCompare(b.name, "pl"),
  }[st.sort];
  if (S) L.sort(S);
  $("#shopTitle").textContent =
    st.cats.size === 1
      ? CATS[[...st.cats][0]]
      : st.act
        ? ACTS[st.act]
        : st.q
          ? "Wyniki wyszukiwania"
          : "Wszystkie produkty";
  $("#count").innerHTML = `Znaleziono <b>${pl(L.length)}</b>`;
  const ch = [
    ...[...st.cats].map((k) => ["cats:" + k, CATS[k]]),
    ...[...st.sizes].map((s) => ["sizes:" + s, "Rozmiar " + s]),
  ];
  if (st.act) ch.push(["act:", ACTS[st.act]]);
  if (st.max < MAXP) ch.push(["max:", "do " + zl(st.max)]);
  if (st.q) ch.push(["q:", "„" + st.q + "”"]);
  $("#activeF").innerHTML = ch.length
    ? ch
        .map(
          ([k, v]) =>
            `<button data-rm="${k}">${v.replaceAll("&", "&amp;").replaceAll("<", "&lt;")} <span aria-hidden="true">✕</span></button>`,
        )
        .join("") +
      '<button data-rm="all:" style="border:0;background:none;color:var(--red)">Wyczyść wszystko</button>'
    : "";
  $("#grid").innerHTML = L.length
    ? L.map(
        (p, i) => `<article class="card" style="animation-delay:${i * 40}ms">
  <a class="img" href="${p.url}">${img(p)}<span class="quick">Zobacz produkt →</span></a>
  <div class="body"><span class="brand">${p.brand} · ${p.sub}</span><h3><a href="${p.url}">${p.name}</a></h3>
  <div class="sz">Rozmiary: ${p.sizes.join(", ")}</div>
  ${priceH(p)}
  <div class="actions"><a class="btn sm" href="${p.url}">${p.sizes.length > 1 ? "Wybierz rozmiar" : "Zobacz produkt"}</a><button class="ask-ico" data-ask="${p.id}" title="Zapytaj o produkt" aria-label="Zapytaj o produkt">${ICO.msg}</button></div></div></article>`,
      ).join("")
    : `<div class="empty"><b style="display:block;color:var(--ink);font-size:17px;margin-bottom:6px">Brak produktów</b>Zmień filtry albo <a href="#sklep" data-cat="" style="color:var(--red);font-weight:700">pokaż wszystkie</a>.</div>`;
}

// ---------- koszyk ----------
let cart = JSON.parse(localStorage.getItem("amigoCart") || "[]").filter((c) =>
  P.some((p) => p.id === c.id),
);
const save = () => {
  localStorage.setItem("amigoCart", JSON.stringify(cart));
  drawCart();
};
const total = () =>
  cart.reduce((s, c) => s + c.q * P.find((p) => p.id === c.id).price, 0);
const count = () => cart.reduce((s, c) => s + c.q, 0);
function add(id, size, q = 1) {
  const p = P.find((x) => x.id == id);
  size = size || p.sizes[0] || "";
  const it = cart.find((c) => c.id == id && c.size === size);
  it ? (it.q += q) : cart.push({ id: +id, size, q });
  save();
  const b = $("#cnt");
  b.classList.remove("pop");
  void b.offsetWidth;
  b.classList.add("pop");
  toast(
    `Dodano do koszyka: <b>${p.name.split(" – ")[0]}</b>${p.sizes.length > 1 ? " (" + size + ")" : ""}`,
  );
}
function drawCart() {
  const n = count(),
    t = total();
  $("#cnt").textContent = n;
  $("#hsum").textContent = zl(t);
  $("#sum").textContent = zl(t);
  $("#dcnt").textContent = n ? `(${n})` : "";
  $("#dft").style.display = n ? "" : "none";
  $("#items").innerHTML = n
    ? cart
        .map((c, i) => {
          const p = P.find((x) => x.id === c.id);
          return `<div class="ci"><div class="th">${img(p)}</div>
  <div><h4>${p.name}</h4><small>${p.sizes.length > 1 ? "Rozmiar: " + c.size + " · " : ""}${zl(p.price)}</small><br><div class="qty"><button data-q="${i}" data-d="-1" aria-label="Mniej">−</button><span>${c.q}</span><button data-q="${i}" data-d="1" aria-label="Więcej">+</button></div></div>
  <div><div class="pr">${zl(p.price * c.q)}</div><button class="rm" data-rm="${i}">Usuń</button></div></div>`;
        })
        .join("")
    : `<div class="cart-empty"><div class="ic"><svg width="34" height="34" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 11h22l-2 18H8z"/><path d="M12 11V9a5 5 0 0 1 10 0v2"/></svg></div><b style="color:var(--ink);display:block;font-size:16px">Koszyk jest pusty</b><p style="margin:6px 0 20px">Dodaj coś ciepłego z merino.</p><a class="btn" href="#sklep" data-close data-cat="">Przeglądaj produkty</a></div>`;
}
$("#items").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const q = b.dataset.q,
    r = b.dataset.rm;
  if (q !== undefined) {
    cart[q].q += +b.dataset.d;
    if (cart[q].q < 1) cart.splice(q, 1);
    save();
  }
  if (r !== undefined) {
    cart.splice(r, 1);
    save();
  }
});

// ---------- okna ----------
const open = (el) => {
  $("#ov").classList.add("on");
  el.classList.add("on");
  document.body.style.overflow = "hidden";
};
function closeAll() {
  ["#ov", "#drawer", "#modal"].forEach((s) => $(s).classList.remove("on"));
  $("#filters").classList.remove("open");
  document.body.style.overflow = "";
}
$("#ov").onclick = closeAll;
document.addEventListener("keydown", (e) => e.key === "Escape" && closeAll());
$("#openCart").onclick = () => open($("#drawer"));
$("#burger").onclick = () => $("#nav").classList.toggle("open");
function modal(html, sm) {
  $("#mbody").innerHTML = html;
  $("#modal").classList.toggle("sm", !!sm);
  $("#drawer").classList.remove("on");
  $("#modal").scrollTop = 0;
  open($("#modal"));
}

function product(p) {
  let size = p.sizes[0],
    q = 1;
  const socks = p.cat === "skarpety";
  const B = $("#detail"),
    [material, desc] = specs[p.id];
  const related = P.filter((x) => x !== p)
    .sort((a, b) => Number(b.cat === p.cat) - Number(a.cat === p.cat))
    .slice(0, 3);
  B.innerHTML = `<nav class="crumb"><a href="#top">Strona główna</a> / <a href="#sklep" data-cat="${p.cat}">${CATS[p.cat]}</a> / ${p.code}</nav><div class="pd"><button class="gal" aria-label="Powiększ zdjęcie">${img(p)}<span>＋</span></button><div class="info">
  <span class="brand">${p.brand} · ${CATS[p.cat]}</span>
  <h1>${p.code}</h1><p class="type">${p.name.split(" – ")[1]}</p>
  ${priceH(p)}<small class="demo">Cena i rozmiary przykładowe</small><p class="desc">${desc}</p>
  ${p.sizes.length > 1 ? `<div class="opt-h"><span>Rozmiar${socks ? " (nr buta)" : ""}: <span id="szv">${size}</span></span><a href="#dSize" id="szGuide">Jak dobrać rozmiar?</a></div><div class="sizes">${p.sizes.map((s, i) => `<button class="${i ? "" : "on"}" data-size="${s}">${s}</button>`).join("")}</div>` : '<p class="desc">Rozmiar uniwersalny</p>'}
  <div class="buy"><div class="qty"><button id="qm" aria-label="Mniej">−</button><span id="qv">1</span><button id="qp" aria-label="Więcej">+</button></div><button class="btn" id="pdAdd">${ICO.bag} Dodaj do koszyka</button></div>
  <button class="btn outline block" data-ask="${p.id}">${ICO.msg} Zapytaj o produkt</button>
  <details open><summary>Skład materiału</summary><p>${material}</p></details>
  <details id="dSize"><summary>Dobór rozmiaru</summary><p>${socks ? "Wybierz przedział obejmujący Twój rozmiar buta w numeracji EU." : p.id === 12 ? "Model w jednym rozmiarze." : "Porównaj rozmiar z metką swojej dopasowanej odzieży. Jeśli wahasz się między rozmiarami, podaj nam wzrost i obwód " + (p.id === 5 ? "bioder" : "klatki piersiowej") + " w zapytaniu o produkt."}</p></details>
  <details><summary>Informacje o produkcie</summary><p>Marka Lasting · Model ${p.code}<br>${p.act.map((k) => ACTS[k]).join(" · ")}</p><p><a href="${p.src}" target="_blank" rel="noopener"><u>Karta producenta ↗</u></a></p></details>
 </div></div><div class="more"><h2>Zobacz również</h2><div class="grid">${related.map((x) => `<a href="${x.url}">${img(x)}<b>${x.name}</b>${zl(x.price)}</a>`).join("")}</div></div>`;
  B.querySelector(".gal").onclick = () =>
    modal('<div class="zoom">' + img(p) + "</div>");
  B.querySelectorAll("[data-size]").forEach(
    (b) =>
      (b.onclick = () => {
        B.querySelectorAll("[data-size]").forEach((x) =>
          x.classList.remove("on"),
        );
        b.classList.add("on");
        size = b.dataset.size;
        $("#szv").textContent = size;
      }),
  );
  const g = $("#szGuide");
  if (g)
    g.onclick = (e) => {
      e.preventDefault();
      $("#dSize").open = true;
      $("#dSize").scrollIntoView({ behavior: "smooth", block: "center" });
    };
  $("#qm").onclick = () => {
    q = Math.max(1, q - 1);
    $("#qv").textContent = q;
  };
  $("#qp").onclick = () => {
    q++;
    $("#qv").textContent = q;
  };
  $("#pdAdd").onclick = () => {
    add(p.id, size, q);
    open($("#drawer"));
  };
}

function askForm(id, fromCart) {
  const p = id ? P.find((x) => x.id == id) : null;
  const list = fromCart
    ? cart
        .map((c) => {
          const x = P.find((y) => y.id === c.id);
          return `${c.q} × ${x.name}${x.sizes.length > 1 ? " (" + c.size + ")" : ""}`;
        })
        .join("\n")
    : "";
  modal(
    `<form class="form" id="f">
  <h2>${fromCart ? "Zapytanie ofertowe" : "Zapytaj o produkt"}</h2>
  <p class="sub">Formularz demonstracyjny. Wiadomość nie zostanie wysłana.</p>
  ${p ? `<div class="about-p">${img(p)}<div><b>${p.name}</b><span>${zl(p.price)} · ${p.brand}</span></div></div>` : ""}
  <div class="row"><label>Imię i nazwisko*<input required name="n" autocomplete="name"></label><label>Firma<input name="c" placeholder="opcjonalnie"></label></div>
  <div class="row"><label>E-mail*<input required type="email" name="e" autocomplete="email"></label><label>Telefon<input name="t" type="tel" autocomplete="tel"></label></div>
  <label>Wiadomość<textarea name="m">${p ? `Dzień dobry, proszę o informację o dostępności: ${p.name}.` : list ? "Proszę o ofertę na:\n" + list : ""}</textarea></label>
  <label class="chk"><input type="checkbox" required> <span>Wyrażam zgodę na przetwarzanie moich danych w celu udzielenia odpowiedzi (RODO).*</span></label>
  <button class="btn block" style="margin-top:6px">Wyślij zapytanie ${ICO.arrow}</button></form>`,
    true,
  );
  $("#f").onsubmit = (e) => {
    e.preventDefault();
    $("#mbody").innerHTML =
      `<div class="ok"><div class="circle"><svg width="30" height="30" fill="none" stroke="#fff" stroke-width="3"><path d="M6 15l6 6L24 9"/></svg></div><h2>Dziękujemy!</h2><p>To wersja demonstracyjna. Zapytanie nie zostało wysłane.</p><button class="btn" data-close>Wróć do sklepu</button></div>`;
  };
}

$("#quote").onclick = () => askForm(null, true);

document.addEventListener("click", (e) => {
  const t = e.target;
  if (t.closest("[data-close]")) {
    closeAll();
    return;
  }
  const q = t.closest("[data-ask]");
  if (q) {
    e.preventDefault();
    return askForm(q.dataset.ask);
  }
});
addEventListener(
  "scroll",
  () => $("#hdr").classList.toggle("scrolled", scrollY > 10),
  { passive: true },
);

let tt;
function toast(m) {
  $("#toast span").innerHTML = m;
  $("#toast").classList.add("on");
  clearTimeout(tt);
  tt = setTimeout(() => $("#toast").classList.remove("on"), 2400);
}
const homeTitle = document.title;
function route() {
  closeAll();
  $("#nav").classList.remove("open");
  const p = P.find((x) => x.url === location.hash);
  const catalog = location.hash === "#sklep";
  $("#sklep").hidden = !catalog;
  $("#home").hidden = !!p || catalog;
  $("#detail").hidden = !p;
  document.title = p ? p.name + " | Lasting · Amigo Bike" : homeTitle;
  if (p) {
    product(p);
    window.scrollTo({ top: 0, behavior: "instant" });
  } else {
    $("#detail").replaceChildren();
    const target = document.getElementById(location.hash.slice(1));
    if (target && ["merino", "materialy"].includes(target.id))
      target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }
}
addEventListener("hashchange", route);
$(".logo").addEventListener("click", () => {
  reset();
  syncUI();
  render();
  $("#nav").classList.remove("open");
});
$("#nav").addEventListener("click", () => $("#nav").classList.remove("open"));
$("#q").addEventListener("input", () => {
  if (location.hash !== "#sklep") location.hash = "sklep";
  else $("#sklep").scrollIntoView({ behavior: "instant" });
});
render();
drawCart();
route();
