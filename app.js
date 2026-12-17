const WA_NUM = "60186670610";
const PLACEHOLDER = "https://placehold.co";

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

let currency = "MYR";
let currentCategory = "all";
let activeIdx = 0;
let photoIdx = 0;

function makeWaUrl(text) {
  return `https://wa.me{WA_NUM}?text=${encodeURIComponent(text)}`;
}

function initBrandFilters() {
  const container = document.getElementById("brandFilters");
  const brands = [...new Set(items.map(i => i.brand))];
  container.innerHTML = brands.map(b => `
    <label class="filter-option">
      <input type="checkbox" class="brand-cb" value="${b}" onchange="render()"> ${b}
    </label>
  `).join("");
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
  if (document.getElementById("itemModal").style.display === "flex") {
    openModal(activeIdx);
  }
}

function resetAll() {
  currentCategory = "all";
  document.querySelectorAll(".cat-tab").forEach((t, i) => t.classList.toggle("active", i === 0));
  document.getElementById("searchInput").value = "";
  document.querySelectorAll(".sidebar input[type='checkbox']").forEach(cb => cb.checked = false);
  document.getElementById("sortSelect").value = "newest";
  render();
}
