const WA_NUM = "60186670610";
const SLASH = String.fromCharCode(47);
const PLACEHOLDER = ["https:", "", "placehold.co", "400x500", "f7f7f7", "999999?text=DAILYWEAR"].join(SLASH);

const items = [
  {
    brand: "N.Hollywood",
    title: "N.HOOLYWOOD Collection Line 16SS MA-1 Blouson",
    category: "jackets",
    sizeTag: "M",
    size: "Size M (Japan 38)",
    measure: 'Pit 20" • Length 24.5"',
    condition: "Gently Used (8.5/10)",
    myr: 835.50,
    usd: 200,
    sold: false,
    images: [
      "images/nhollywood1.png.jpg",
      "images/nhollywood2.png.jpg",
      "images/nhollywood3.png.jpg",
      "images/nhollywood4.png.jpg",
      "images/nhollywood5.png.jpg",
      "images/nhollywood6.png.jpg",
      "images/nhollywood7.png.jpg",
      "images/nhollywood8.png.jpg",
      "images/nhollywood9.png.jpg",
      "images/nhollywood10.png"
    ],
    desc: "Minimalist MA-1 Flight Bomber Jacket / Blouson featuring a textured ribbed polyester shell and light polyester padding. Authentic Japanese Collection Line release."
  },
  {
    brand: "Hysteric Glamour × CASBA",
    title: "2018 Limited Lip Graphic Tee",
    category: "tops",
    sizeTag: "XL",
    size: "Size XL",
    measure: 'Pit 21.5" • Length 28"',
    condition: "Gently Used (9/10)",
    myr: 180,
    usd: 45,
    sold: false,
    images: ["images/item2.png"],
    desc: "Rare 2018 Daikanyama ThReY pop-up collaboration tee in true Men's XL. Heavyweight Japanese cotton with glossy lip print."
  },
  {
    brand: "RNA SLANG",
    title: "Y2K Cowhide-Trim Distressed Denim",
    category: "bottoms",
    sizeTag: "S",
    size: 'Size S (Waist 29")',
    measure: 'Waist 29" • Outseam 39"',
    condition: "Vintage Distressed (8/10)",
    myr: 110,
    usd: 30,
    sold: false,
    images: ["images/item3.png"],
    desc: "2000s Japanese punk/grunge denim featuring real cowhide pocket inserts, custom unicorn brass buttons, and paint splatter distressing."
  }
];

let currency = "MYR", currentCategory = "all", activeIdx = 0, photoIdx = 0;

function makeWaUrl(text) {
     const base = ["https:", "", "api." + "whatsapp.com", "send"].join(SLASH);
  const params = new URLSearchParams({ phone: WA_NUM, text: text });
  return base + "?" + params.toString();
}

function initBrandFilters() {
  const container = document.getElementById("brandFilters");
  const brands = [...new Set(items.map(i => i.brand))];
  container.innerHTML = brands.map(b =>
    '<label class="filter-option"><input type="checkbox" class="brand-cb" value="' + b + '" onchange="render()"> ' + b + '</label>'
  ).join("");
}

function setCategory(cat, btn) {
  currentCategory = cat;
  document.querySelectorAll(".cat-tab").forEach(t => t.classList.remove("active"));
  btn.classList.add("active");
  render();
}

function toggleCurrency() {
  currency = currency === "MYR" ? "USD" : "MYR";
  document.getElementById("currBtn").innerText = currency === "MYR" ? "Currency: MYR (RM)" : "Currency: USD ($)";
  render();
  if (document.getElementById("itemModal").style.display === "flex") openModal(activeIdx);
}

function resetAll() {
  currentCategory = "all";
  document.querySelectorAll(".cat-tab").forEach((t, i) => t.classList.toggle("active", i === 0));
  document.getElementById("searchInput").value = "";
  document.querySelectorAll(".sidebar input[type='checkbox']").forEach(cb => cb.checked = false);
  document.getElementById("sortSelect").value = "newest";
  render();
}
function render() {
  const grid = document.getElementById("storeGrid");
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const selectedBrands = [...document.querySelectorAll(".brand-cb:checked")].map(cb => cb.value);
  const selectedSizes = [...document.querySelectorAll(".sidebar input[type='checkbox']:not(.brand-cb):not(#onlyAvailable):checked")].map(cb => cb.value);
  const onlyAvailable = document.getElementById("onlyAvailable").checked;
  const sortBy = document.getElementById("sortSelect").value;

  let filtered = items.map((item, idx) => ({ ...item, originalIdx: idx })).filter(item => {
    if (currentCategory !== "all" && item.category !== currentCategory) return false;
    if (onlyAvailable && item.sold) return false;
    if (selectedBrands.length && !selectedBrands.includes(item.brand)) return false;
    if (selectedSizes.length && !selectedSizes.includes(item.sizeTag)) return false;
    if (query) {
      const hay = (item.brand + " " + item.title + " " + item.desc + " " + item.size).toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });

  if (sortBy === "price-asc") filtered.sort((a, b) => a.usd - b.usd);
  else if (sortBy === "price-desc") filtered.sort((a, b) => b.usd - a.usd);

  document.getElementById("resultsCount").innerText = filtered.length + " Listing" + (filtered.length === 1 ? "" : "s");

  if (!filtered.length) {
    grid.innerHTML = '<div style="grid-column:1/-1; text-align:center; padding:60px 20px; color:#737373;">No archive items match your filters.</div>';
    return;
  }

  grid.innerHTML = filtered.map(item => {
    const price = currency === "MYR" ? "RM " + item.myr.toFixed(2).replace(/\.00$/, "") : "$" + item.usd + " USD";
    const soldBadge = item.sold ? '<div class="card-badge sold">Sold</div>' : '';
    const photoPill = item.images.length > 1 ? '<div class="photo-pill">' + item.images.length + ' photos</div>' : '';
    return '<div class="card" onclick="openModal(' + item.originalIdx + ')">' +
      '<div class="card-img-wrap">' + soldBadge +
      '<img src="' + item.images[0] + '" alt="' + item.title + '" onerror="this.src=\'' + PLACEHOLDER + '\'">' + photoPill +
      '</div>' +
      '<div class="card-meta"><div class="card-brand">' + item.brand + '</div><div class="card-size">' + item.sizeTag + '</div></div>' +
      '<div class="card-title">' + item.title + '</div>' +
      '<div class="card-price">' + price + '</div>' +
      '</div>';
  }).join("");
}

function setModalPhoto(idx) {
  const imgs = items[activeIdx].images;
  photoIdx = (idx + imgs.length) % imgs.length;
  document.getElementById("mImg").src = imgs[photoIdx];
  document.querySelectorAll(".thumb").forEach((t, i) => t.classList.toggle("active", i === photoIdx));
}

function changePhoto(dir) { setModalPhoto(photoIdx + dir); }

function openModal(idx) {
  activeIdx = idx; photoIdx = 0;
  const item = items[idx], imgs = item.images;
  const price = currency === "MYR" ? "RM " + item.myr.toFixed(2).replace(/\.00$/, "") : "$" + item.usd + " USD";
  const mainImg = document.getElementById("mImg");
  mainImg.src = imgs[0];
  mainImg.onerror = function() { this.src = PLACEHOLDER; };

  const hasMulti = imgs.length > 1;
  document.getElementById("prevArrow").style.display = hasMulti ? "block" : "none";
  document.getElementById("nextArrow").style.display = hasMulti ? "block" : "none";
  document.getElementById("thumbStrip").innerHTML = hasMulti ? imgs.map((src, i) =>
    '<img class="thumb ' + (i === 0 ? 'active' : '') + '" src="' + src + '" onclick="setModalPhoto(' + i + ')" onerror="this.src=\'' + PLACEHOLDER + '\'">'
  ).join("") : "";

  document.getElementById("mBrand").innerText = item.brand;
  document.getElementById("mTitle").innerText = item.title;
  document.getElementById("mPrice").innerText = item.sold ? "SOLD (" + price + ")" : price;
  document.getElementById("mSize").innerText = item.size;
  document.getElementById("mMeasure").innerText = item.measure;
  document.getElementById("mCondition").innerText = item.condition || "Gently Used";
  document.getElementById("mDesc").innerText = item.desc;

  const buyBtn = document.getElementById("mBuy"), offerBtn = document.getElementById("mOffer");
  if (item.sold) {
    buyBtn.classList.add("disabled"); buyBtn.innerText = "Sold Out"; offerBtn.style.display = "none";
  } else {
    buyBtn.classList.remove("disabled"); buyBtn.innerText = "Purchase via WhatsApp";
    buyBtn.href = makeWaUrl("Hi DAILYWEAR, I want to buy " + item.brand + " - " + item.title + " (" + price + ").");
    offerBtn.style.display = "block";
    offerBtn.href = makeWaUrl("Hi DAILYWEAR, I'd like to make an offer on " + item.brand + " - " + item.title + " (Listed at " + price + "). My offer is: ");
  }
  document.getElementById("itemModal").style.display = "flex";
}

function closeModal(id) { document.getElementById(id).style.display = "none"; }
/* VIRTUAL TRY-ON ENGINE */
const canvas = document.getElementById("tryCanvas");
const ctx = canvas.getContext("2d");
let userImg = null, clothImg = new Image(), clothX = 190, clothY = 210, isDragging = false, dragOffsetX = 0, dragOffsetY = 0;

function openTryOnFromModal() { closeModal("itemModal"); openTryOn(activeIdx); }

function openTryOn(idx) {
  const item = items[idx];
  document.getElementById("tryTitle").innerText = item.brand + " — " + item.title;
  document.getElementById("tryBuyBtn").href = makeWaUrl("Hi DAILYWEAR, I tried on " + item.brand + " - " + item.title + " and want to buy it!");
  document.getElementById("scaleSlider").value = 0.65;
  document.getElementById("rotateSlider").value = 0;
  clothX = 190; clothY = 210;
  clothImg = new Image(); clothImg.crossOrigin = "anonymous"; clothImg.onload = drawCanvas; clothImg.src = item.images[0];
  document.getElementById("tryModal").style.display = "flex";
  drawCanvas();
}

function loadUserPhoto(e) {
  const file = e.target.files[0]; if (!file) return;
  const reader = new FileReader();
  reader.onload = ev => { userImg = new Image(); userImg.onload = drawCanvas; userImg.src = ev.target.result; };
  reader.readAsDataURL(file);
}

function drawCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (userImg) {
    const r = Math.min(canvas.width / userImg.width, canvas.height / userImg.height);
    const w = userImg.width * r, h = userImg.height * r;
    ctx.drawImage(userImg, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
  } else {
    ctx.fillStyle = "#e5e7eb"; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#6b7280"; ctx.font = "13px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("Upload your photo above to preview fit", canvas.width / 2, 42);
  }
  if (clothImg && clothImg.complete && clothImg.naturalWidth > 0) {
    const s = parseFloat(document.getElementById("scaleSlider").value);
    const a = parseFloat(document.getElementById("rotateSlider").value) * Math.PI / 180;
    const w = 260 * s, h = (clothImg.naturalHeight / clothImg.naturalWidth) * w;
    ctx.save(); ctx.translate(clothX, clothY); ctx.rotate(a); ctx.drawImage(clothImg, -w / 2, -h / 2, w, h); ctx.restore();
  }
}

function downloadTryOn() { const l = document.createElement("a"); l.download = "dailywear-tryon.png"; l.href = canvas.toDataURL(); l.click(); }
function getPos(e) { const r = canvas.getBoundingClientRect(), cx = e.touches ? e.touches[0].clientX : e.clientX, cy = e.touches ? e.touches[0].clientY : e.clientY; return { x: (cx - r.left) * (canvas.width / r.width), y: (cy - r.top) * (canvas.height / r.height) }; }
canvas.addEventListener("mousedown", e => { const p = getPos(e); isDragging = true; dragOffsetX = p.x - clothX; dragOffsetY = p.y - clothY; });
canvas.addEventListener("mousemove", e => { if (!isDragging) return; const p = getPos(e); clothX = p.x - dragOffsetX; clothY = p.y - dragOffsetY; drawCanvas(); });
window.addEventListener("mouseup", () => { isDragging = false; });
canvas.addEventListener("touchstart", e => { const p = getPos(e); isDragging = true; dragOffsetX = p.x - clothX; dragOffsetY = p.y - clothY; });
canvas.addEventListener("touchmove", e => { if (!isDragging) return; const p = getPos(e); clothX = p.x - dragOffsetX; clothY = p.y - dragOffsetY; drawCanvas(); });
window.addEventListener("touchend", () => { isDragging = false; });

initBrandFilters();
render();

