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


initBrandFilters();
render();

