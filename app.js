const WA_NUM = "60186670610";
const PLACEHOLDER = "https://placehold.co";

const items = [
  {
    brand: "N.Hollywood",
    title: "N.HOOLYWOOD Collection Line 16SS MA-1 Blouson",
    category: "jackets",
    size: "Size M (Japan)",
    measure: 'Pit 20" • Length 24.5"',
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
    desc: "Minimalist MA-1 Flight Bomber Jacket / Blouson featuring a textured ribbed polyester shell and light polyester padding."
  },
  {
    brand: "Hysteric Glamour × CASBA",
    title: "2018 Limited Lip Graphic Tee",
    category: "tops",
    size: "Size XL",
    measure: 'Pit 21.5" • Length 28"',
    myr: 180,
    usd: 45,
    sold: false,
    images: ["images/item2.png"],
    desc: "Rare 2018 Daikanyama ThReY pop-up collaboration tee in true Men's XL."
  },
  {
    brand: "RNA SLANG",
    title: "Y2K Cowhide-Trim Distressed Denim",
    category: "bottoms",
    size: "Size S (Waist 29\")",
    measure: 'Waist 29" • Outseam 39"',
    myr: 110,
    usd: 30,
    sold: false,
    images: ["images/item3.png"],
    desc: "2000s Japanese punk/grunge denim featuring real cowhide pocket inserts."
  }
];

let currency = "MYR", currentFilter = "all", activeIdx = 0, photoIdx = 0;

function render() {
  const grid = document.getElementById("storeGrid");
  grid.innerHTML = "";
  items.forEach((item, idx) => {
    if (currentFilter !== "all" && item.category !== currentFilter) return;
    const price = currency === "MYR" ? `RM ${item.myr}` : `$${item.usd} USD`;
    const waLink = `https://wa.me{WA_NUM}?text=${encodeURIComponent(`Hi DAILYWEAR, is ${item.brand} - ${item.title} (${price}) available?`)}`;
    grid.innerHTML += `
      <div class="card">
        <div class="badge ${item.sold ? 'sold' : ''}">${item.sold ? 'Sold' : item.size}</div>
        <img src="${item.images[0]}" onclick="openModal(${idx})" onerror="this.src='${PLACEHOLDER}'">
        <div class="info">
          <div class="brand">${item.brand}</div>
          <div class="title">${item.title}</div>
          <div class="specs">${item.measure}</div>
          <div class="price">${price}</div>
          <div class="actions">
            <button class="btn btn-secondary" onclick="openModal(${idx})">Details (${item.images.length})</button>
            <a class="btn btn-primary" href="${waLink}" target="_blank">Buy</a>
          </div>
        </div>
      </div>`;
  });
}

function toggleCurrency() {
  currency = currency === "MYR" ? "USD" : "MYR";
  document.getElementById("currBtn").innerText = currency === "MYR" ? "Currency: MYR (RM)" : "Currency: USD ($)";
  render();
}

function filterItems(cat, btn) {
  currentFilter = cat;
  document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  render();
}

function changePhoto(dir) {
  const imgs = items[activeIdx].images;
  photoIdx = (photoIdx + dir + imgs.length) % imgs.length;
  document.getElementById("mImg").src = imgs[photoIdx];
  document.getElementById("gCount").innerText = `${photoIdx + 1} / ${imgs.length}`;
}

function openModal(idx) {
  activeIdx = idx; photoIdx = 0;
  const item = items[idx], imgs = item.images;
  const price = currency === "MYR" ? `RM ${item.myr}` : `$${item.usd} USD`;
  if (!document.getElementById("gNav")) {
    const mImg = document.getElementById("mImg");
    mImg.insertAdjacentHTML("afterend", `<div id="gNav" style="display:flex;justify-content:center;align-items:center;gap:12px;margin:8px 0;"><button class="btn btn-secondary" onclick="changePhoto(-1)">← Prev</button><span id="gCount" style="font-weight:bold;font-size:12px;"></span><button class="btn btn-secondary" onclick="changePhoto(1)">Next →</button></div>`);
  }
  document.getElementById("mImg").src = imgs[0];
  document.getElementById("gNav").style.display = imgs.length > 1 ? "flex" : "none";
  document.getElementById("gCount").innerText = `1 / ${imgs.length}`;
  document.getElementById("mBrand").innerText = `${item.brand} • ${item.size}`;
  document.getElementById("mTitle").innerText = item.title;
  document.getElementById("mPrice").innerText = `${price} (${item.measure})`;
  document.getElementById("mDesc").innerText = item.desc;
  document.getElementById("mBuy").href = `https://wa.me{WA_NUM}?text=${encodeURIComponent(`Hi DAILYWEAR, I want to buy ${item.brand} - ${item.title}`)}`;
  document.getElementById("itemModal").style.display = "flex";
}

function closeModal(id) { document.getElementById(id).style.display = "none"; }
render();
