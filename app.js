const WHATSAPP_NUMBER = "60186670610";
const WA_BASE = ["https://", "wa.me/"].join("");
const PLACEHOLDER = ["https://", "placehold.co/400x500/eeeeee/999999?text=Upload+Photo"].join("");

const items = [
  {
    brand: "N.Hollywood",
    title: "N.HOOLYWOOD Collection Line 16SS MA-1 Blouson",
    category: "jackets",
    size: "Size M (Japan)",
    measure: "Pit 20\" • Length 24.5\"",
    myr: 835.50,
    usd: 200,
    sold: false,
    img: "images/nhollywood1.png.jpg",
    desc: "Minimalist MA-1 Flight Bomber Jacket / Blouson featuring a textured ribbed polyester shell and light polyester padding."
  },
  {
    brand: "Hysteric Glamour × CASBA",
    title: "2018 Limited Lip Graphic Tee",
    category: "tops",
    size: "Size XL",
    measure: "Pit 21.5\" • Length 28\"",
    myr: 180,
    usd: 45,
    sold: false,
    img: "images/item2.png",
    desc: "Rare 2018 Daikanyama ThReY pop-up collaboration tee in true Men's XL. Heavyweight Japanese cotton with glossy lip print."
  },
  {
    brand: "RNA SLANG",
    title: "Y2K Cowhide-Trim Distressed Denim",
    category: "bottoms",
    size: "Size S (Waist 29\")",
    measure: "Waist 29\" • Outseam 39\"",
    myr: 110,
    usd: 30,
    sold: false,
    img: "images/item3.png",
    desc: "2000s Japanese punk/grunge denim featuring real cowhide pocket inserts, custom unicorn brass buttons, and paint splatter distressing."
  }
];

let currency = "MYR";
let currentFilter = "all";

function makeWaUrl(text) {
  return WA_BASE + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(text);
}

function render() {
  const grid = document.getElementById("storeGrid");
  grid.innerHTML = "";
  items.forEach(function(item, idx) {
    if (currentFilter !== "all" && item.category !== currentFilter) return;
    const priceText = currency === "MYR" ? "RM " + item.myr : "$" + item.usd + " USD";

    const card = document.createElement("div");
    card.className = "card";

    const badge = document.createElement("div");
    badge.className = "badge" + (item.sold ? " sold" : "");
    badge.innerText = item.sold ? "Sold" : item.size;

    const img = document.createElement("img");
    img.src = item.img;
    img.alt = item.title;
    img.onclick = function() { openModal(idx); };
    img.onerror = function() { this.src = PLACEHOLDER; };

    const info = document.createElement("div");
    info.className = "info";

    const brandEl = document.createElement("div");
    brandEl.className = "brand";
    brandEl.innerText = item.brand;

    const titleEl = document.createElement("div");
    titleEl.className = "title";
    titleEl.innerText = item.title;

    const specsEl = document.createElement("div");
    specsEl.className = "specs";
    specsEl.innerText = item.measure;

    const priceEl = document.createElement("div");
    priceEl.className = "price";
    priceEl.innerText = priceText;

    const actions = document.createElement("div");
    actions.className = "actions";

    const detBtn = document.createElement("button");
    detBtn.className = "btn btn-secondary";
    detBtn.innerText = "Details";
    detBtn.onclick = function() { openModal(idx); };

    const tryBtn = document.createElement("button");
    tryBtn.className = "btn btn-try";
    tryBtn.innerText = "Try On";
    tryBtn.onclick = function() { openTryOn(idx); };

    const buyBtn = document.createElement("a");
    buyBtn.className = "btn btn-primary" + (item.sold ? " disabled" : "");
    buyBtn.innerText = item.sold ? "Sold" : "Buy";
    buyBtn.href = makeWaUrl("Hi DAILYWEAR, is the " + item.brand + " - " + item.title + " (" + priceText + ") available?");
    buyBtn.target = "_blank";

    actions.append(detBtn, tryBtn, buyBtn);
    info.append(brandEl, titleEl, specsEl, priceEl, actions);
    card.append(badge, img, info);
    grid.appendChild(card);
  });
}

function toggleCurrency() {
  currency = currency === "MYR" ? "USD" : "MYR";
  document.getElementById("currBtn").innerText = currency === "MYR" ? "Currency: MYR (RM)" : "Currency: USD ($)";
  render();
}

function filterItems(cat, btn) {
  currentFilter = cat;
  document.querySelectorAll(".filter-btn").forEach(function(b) { b.classList.remove("active"); });
  btn.classList.add("active");
  render();
}

function openModal(idx) {
  const item = items[idx];
  const priceText = currency === "MYR" ? "RM " + item.myr : "$" + item.usd + " USD";
  document.getElementById("mImg").src = item.img;
  document.getElementById("mBrand").innerText = item.brand + " • " + item.size;
  document.getElementById("mTitle").innerText = item.title;
  document.getElementById("mPrice").innerText = priceText + " (" + item.measure + ")";
  document.getElementById("mDesc").innerText = item.desc;
  document.getElementById("mBuy").href = makeWaUrl("Hi DAILYWEAR, I want to buy the " + item.brand + " - " + item.title);
  document.getElementById("itemModal").style.display = "flex";
}

function closeModal(id) { document.getElementById(id).style.display = "none"; }

const canvas = document.getElementById("tryCanvas");
const ctx = canvas.getContext("2d");
let userImg = null;
let clothImg = new Image();
let clothX = 190, clothY = 210;
let isDragging = false, dragOffsetX = 0, dragOffsetY = 0;

function openTryOn(idx) {
  const item = items[idx];
  document.getElementById("tryTitle").innerText = item.brand + " — " + item.title;
  document.getElementById("tryBuyBtn").href = makeWaUrl("Hi DAILYWEAR, I tried on the " + item.brand + " - " + item.title + " and want to buy it!");
  document.getElementById("scaleSlider").value = 0.65;
  document.getElementById("rotateSlider").value = 0;
  clothX = 190; clothY = 210;
  clothImg = new Image();
  clothImg.crossOrigin = "anonymous";
  clothImg.onload = function() { drawCanvas(); };
  clothImg.src = item.img;
  document.getElementById("tryModal").style.display = "flex";
  drawCanvas();
}

function loadUserPhoto(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(ev) {
    userImg = new Image();
    userImg.onload = function() { drawCanvas(); };
    userImg.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function drawCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (userImg) {
    const ratio = Math.min(canvas.width / userImg.width, canvas.height / userImg.height);
    const w = userImg.width * ratio;
    const h = userImg.height * ratio;
    ctx.drawImage(userImg, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
  } else {
    ctx.fillStyle = "#e5e7eb";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#6b7280";
    ctx.font = "13px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Upload your photo above to preview fit", canvas.width / 2, 42);
  }
  if (clothImg && clothImg.complete && clothImg.naturalWidth > 0) {
    const scale = parseFloat(document.getElementById("scaleSlider").value);
    const angle = parseFloat(document.getElementById("rotateSlider").value) * Math.PI / 180;
    const w = 260 * scale;
    const h = (clothImg.naturalHeight / clothImg.naturalWidth) * w;
    ctx.save();
    ctx.translate(clothX, clothY);
    ctx.rotate(angle);
    ctx.drawImage(clothImg, -w / 2, -h / 2, w, h);
    ctx.restore();
  }
}

function getPos(e) {
  const rect = canvas.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return {
    x: (clientX - rect.left) * (canvas.width / rect.width),
    y: (clientY - rect.top) * (canvas.height / rect.height)
  };
}

canvas.addEventListener("mousedown", function(e) { const p = getPos(e); isDragging = true; dragOffsetX = p.x - clothX; dragOffsetY = p.y - clothY; });
canvas.addEventListener("mousemove", function(e) { if (!isDragging) return; const p = getPos(e); clothX = p.x - dragOffsetX; clothY = p.y - dragOffsetY; drawCanvas(); });
window.addEventListener("mouseup", function() { isDragging = false; });
canvas.addEventListener("touchstart", function(e) { const p = getPos(e); isDragging = true; dragOffsetX = p.x - clothX; dragOffsetY = p.y - clothY; });
canvas.addEventListener("touchmove", function(e) { if (!isDragging) return; e.preventDefault(); const p = getPos(e); clothX = p.x - dragOffsetX; clothY = p.y - dragOffsetY; drawCanvas(); }, { passive: false });
window.addEventListener("touchend", function() { isDragging = false; });

render();

function toggleCurrency() {
  currency = currency === "MYR" ? "USD" : "MYR";
  document.getElementById("currBtn").innerText = currency === "MYR" ? "Currency: MYR (RM)" : "Currency: USD ($)";
  render();
}

function filterItems(cat, btn) {
  currentFilter = cat;
  document.querySelectorAll(".filter-btn").forEach(function(b) { b.classList.remove("active"); });
  btn.classList.add("active");
  render();
}

function changePhoto(dir) {
  const gallery = items[activeItemIdx].images;
  activePhotoIdx = (activePhotoIdx + dir + gallery.length) % gallery.length;
  document.getElementById("mImg").src = gallery[activePhotoIdx];
  document.getElementById("galleryCounter").innerText = (activePhotoIdx + 1) + " / " + gallery.length;
}

function openModal(idx) {
  activeItemIdx = idx;
  activePhotoIdx = 0;
  const item = items[idx];
  const gallery = item.images;
  const priceText = currency === "MYR" ? "RM " + item.myr : "$" + item.usd + " USD";

  if (!document.getElementById("galleryNav")) {
    const mImg = document.getElementById("mImg");
    const nav = document.createElement("div");
    nav.id = "galleryNav";
    nav.style.cssText = "display:flex;align-items:center;justify-content:center;gap:12px;margin:8px 0 12px 0;";
    nav.innerHTML = '<button type="button" class="btn btn-secondary" style="padding:4px 10px" onclick="changePhoto(-1)">← Prev</button>' +
      '<span id="galleryCounter" style="font-size:12px;font-weight:600;color:#4b5563;"></span>' +
      '<button type="button" class="btn btn-secondary" style="padding:4px 10px" onclick="changePhoto(1)">Next →</button>';
    mImg.parentNode.insertBefore(nav, mImg.nextSibling);
  }

  document.getElementById("mImg").src = gallery[0];
  document.getElementById("galleryNav").style.display = gallery.length > 1 ? "flex" : "none";
  document.getElementById("galleryCounter").innerText = "1 / " + gallery.length;
  document.getElementById("mBrand").innerText = item.brand + " • " + item.size;
  document.getElementById("mTitle").innerText = item.title;
  document.getElementById("mPrice").innerText = priceText + " (" + item.measure + ")";
  document.getElementById("mDesc").innerText = item.desc;
  document.getElementById("mBuy").href = makeWaUrl("Hi DAILYWEAR, I want to buy the " + item.brand + " - " + item.title);
  document.getElementById("itemModal").style.display = "flex";
}

function closeModal(id) { document.getElementById(id).style.display = "none"; }

const canvas = document.getElementById("tryCanvas");
const ctx = canvas.getContext("2d");
let userImg = null;
let clothImg = new Image();
let clothX = 190, clothY = 210;
let isDragging = false, dragOffsetX = 0, dragOffsetY = 0;

function openTryOn(idx) {
  const item = items[idx];
  document.getElementById("tryTitle").innerText = item.brand + " — " + item.title;
  document.getElementById("tryBuyBtn").href = makeWaUrl("Hi DAILYWEAR, I tried on the " + item.brand + " - " + item.title + " and want to buy it!");
  document.getElementById("scaleSlider").value = 0.65;
  document.getElementById("rotateSlider").value = 0;
  clothX = 190; clothY = 210;
  clothImg = new Image();
  clothImg.crossOrigin = "anonymous";
  clothImg.onload = function() { drawCanvas(); };
  clothImg.src = item.images[0];
  document.getElementById("tryModal").style.display = "flex";
  drawCanvas();
}

function loadUserPhoto(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = function(ev) {
    userImg = new Image();
    userImg.onload = function() { drawCanvas(); };
    userImg.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function drawCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  if (userImg) {
    const ratio = Math.min(canvas.width / userImg.width, canvas.height / userImg.height);
    const w = userImg.width * ratio;
    const h = userImg.height * ratio;
    ctx.drawImage(userImg, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
  } else {
    ctx.fillStyle = "#e5e7eb";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "#6b7280";
    ctx.font = "13px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Upload your photo above to preview fit", canvas.width / 2, 42);
  }
  if (clothImg && clothImg.complete && clothImg.naturalWidth > 0) {
    const scale = parseFloat(document.getElementById("scaleSlider").value);
    const angle = parseFloat(document.getElementById("rotateSlider").value) * Math.PI / 180;
    const w = 260 * scale;
    const h = (clothImg.naturalHeight / clothImg.naturalWidth) * w;
    ctx.save();
    ctx.translate(clothX, clothY);
    ctx.rotate(angle);
    ctx.drawImage(clothImg, -w / 2, -h / 2, w, h);
    ctx.restore();
  }
}

function getPos(e) {
  const rect = canvas.getBoundingClientRect();
  const clientX = e.touches ? e.touches[0].clientX : e.clientX;
  const clientY = e.touches ? e.touches[0].clientY : e.clientY;
  return { x: (clientX - rect.left) * (canvas.width / rect.width), y: (clientY - rect.top) * (canvas.height / rect.height) };
}

canvas.addEventListener("mousedown", function(e) { const p = getPos(e); isDragging = true; dragOffsetX = p.x - clothX; dragOffsetY = p.y - clothY; });
canvas.addEventListener("mousemove", function(e) { if (!isDragging) return; const p = getPos(e); clothX = p.x - dragOffsetX; clothY = p.y - dragOffsetY; drawCanvas(); });
window.addEventListener("mouseup", function() { isDragging = false; });
canvas.addEventListener("touchstart", function(e) { const p = getPos(e); isDragging = true; dragOffsetX = p.x - clothX; dragOffsetY = p.y - clothY; });
canvas.addEventListener("touchmove", function(e) { if (!isDragging) return; e.preventDefault(); const p = getPos(e); clothX = p.x - dragOffsetX; clothY = p.y - dragOffsetY; drawCanvas(); }, { passive: false });
window.addEventListener("touchend", function() { isDragging = false; });

render();

