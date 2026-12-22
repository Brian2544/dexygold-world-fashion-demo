const main = document.querySelector("#main"), nav = document.querySelector("#nav");
const menuBtn = document.querySelector(".menu-btn"), toastEl = document.querySelector(".toast");
const img = n => `assets/images/${n}.jpg`;
const gbp = n => "£" + n.toFixed(2);
const catName = id => CATEGORIES.find(c => c.id === id)?.name;
const price = p => p.sale ? `<s><span class="sr">Was </span>${gbp(p.price)}</s> <span class="now"><span class="sr">Now </span>${gbp(p.sale)}</span>` : gbp(p.price);

const card = p => `<article class="card">
  <a class="shot" href="#/product/${p.id}" tabindex="-1" aria-hidden="true"><img src="${img(p.image)}" alt="" width="900" height="1125" loading="lazy">
  ${p.sale ? '<em class="tag sale">Sale</em>' : p.isNew ? '<em class="tag">New Arrival</em>' : ""}</a>
  <h3>${p.name}</h3><p class="price">${price(p)}</p>
  <a class="btn line" href="#/product/${p.id}" aria-label="View ${p.name}">View Product</a></article>`;
const grid = list => `<div class="grid">${list.map(card).join("")}</div>`;
const row = (title, list) => `<section class="wrap sec"><div class="head"><h2>${title}</h2><a href="#/shop">Shop all</a></div>${grid(list)}</section>`;

const home = () => `
<section class="hero"><img src="${img("hero")}" alt="Woman in a burgundy coat and sunglasses carrying shopping bags" fetchpriority="high">
  <div class="wrap"><h1>Dressed for wherever the world takes you</h1><p>Clothing, bags, shoes and jewellery chosen for elegance, at prices you can enjoy.</p><a class="btn gold" href="#/shop">Shop Now</a></div></section>
<section class="wrap sec"><div class="head"><h2>Shop by category</h2></div><div class="cats">${CATEGORIES.map(c => `<a href="#/shop/${c.id}"><img src="${img(c.image)}" alt="" loading="lazy"><span>${c.name}</span></a>`).join("")}</div></section>
${row("New Arrivals", PRODUCTS.filter(p => p.isNew).slice(0, 4))}
<section class="brand"><img src="${img("lifestyle")}" alt="Clothing rail of ivory, cream and brown knitwear" loading="lazy"><div><h2>Luxury should feel like yours</h2><p>Dexygold brings together refined pieces for women and men: considered colours, graceful shapes and finishing touches that last beyond a season.</p><a class="btn line light" href="#/about">About Dexygold</a></div></section>
${row("Featured Products", PRODUCTS.filter(p => p.featured).slice(0, 4))}
<section class="news"><div class="wrap"><h2>First to see what's new</h2><p>New collections and private offers, sent to your inbox.</p><form data-toast="Sign-up is a visual demo only"><label class="sr" for="em">Email address</label><input id="em" type="email" placeholder="Email address" autocomplete="off"><button class="btn gold">Subscribe</button></form></div></section>`;

const shop = id => {
  const clothing = id === "clothing", title = !id ? "Shop All" : clothing ? "Clothing" : catName(id);
  if (!title) return missing();
  const list = PRODUCTS.filter(p => !id || (clothing ? p.category.endsWith("-clothing") : p.category === id));
  const chip = (to, name, on) => `<a href="#/shop${to}"${on ? ' aria-current="page"' : ""}>${name}</a>`;
  return `<section class="wrap sec"><h1>${title}</h1><div class="chips">${chip("", "All", !id)}${CATEGORIES.map(c => chip("/" + c.id, c.name, c.id === id)).join("")}</div>${grid(list)}</section>`;
};

const options = (label, list) => list ? `<fieldset><legend>${label}</legend>${list.map((v, i) => `<label class="opt"><input type="radio" name="${label}"${i ? "" : " checked"}><span>${v}</span></label>`).join("")}</fieldset>` : "";
const product = id => {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return missing();
  const related = [...PRODUCTS.filter(x => x.category === p.category), ...PRODUCTS.filter(x => x.category !== p.category && x.featured)].filter(x => x !== p).slice(0, 4);
  const views = ["Full view", "Close-up", "Detail"];
  return `<div class="wrap pdp"><div class="gallery"><div class="big v0"><img src="${img(p.image)}" alt="${p.name}"></div>
  <div class="thumbs">${views.map((v, i) => `<button class="v${i}" data-view="${i}" aria-label="${v}" aria-pressed="${!i}"><img src="${img(p.image)}" alt=""></button>`).join("")}</div></div>
  <div class="info"><a class="crumb" href="#/shop/${p.category}">${catName(p.category)}</a><h1>${p.name}</h1><p class="price">${price(p)}</p><p>${p.text}</p>
  ${options("Colour", p.colours)}${options("Size", p.sizes)}
  <div class="buy"><div class="qty"><button data-step="-1" aria-label="Decrease quantity">−</button><output aria-label="Quantity">1</output><button data-step="1" aria-label="Increase quantity">+</button></div><button class="btn dark" data-toast="Added to basket (demonstration only)">Add to Basket</button></div>
  <details open><summary>Product information</summary><p>Sample product for design preview. Confirmed materials, measurements and care instructions will appear here.</p></details>
  <details><summary>Delivery and returns</summary><p>Confirmed UK and international delivery options and the returns policy will appear here.</p></details></div></div>
  <section class="wrap sec"><div class="head"><h2>You may also like</h2></div>${grid(related)}</section>`;
};

const about = () => `<section class="brand first"><img src="${img("lifestyle")}" alt="Clothing rail of ivory, cream and brown knitwear"><div><h1>About Us</h1><p>Dexygold World Fashion &amp; Accessories is a fashion store for customers in the United Kingdom and around the world.</p><p>We believe elegance should be accessible: beautiful clothing, bags, shoes and jewellery, presented with care.</p><a class="btn line light" href="#/shop">Explore the collection</a></div></section>
${row("A few favourites", PRODUCTS.filter(p => p.featured).slice(0, 4))}`;
const contact = () => `<section class="wrap sec contact"><div><h1>Contact Us</h1><p>Questions about an order, a size or a style? We would love to help.</p><dl><dt>Email</dt><dd>Business email to be added</dd><dt>Phone</dt><dd>Business number to be added</dd><dt>Opening hours</dt><dd>To be confirmed</dd></dl></div>
<form data-toast="This form is a visual demo only"><label>Name<input autocomplete="off"></label><label>Email<input type="email" autocomplete="off"></label><label>Message<textarea rows="5"></textarea></label><button class="btn dark">Send Message</button></form></section>`;
const POLICIES = { delivery: "Delivery", returns: "Returns & Refunds", privacy: "Privacy Policy", terms: "Terms & Conditions" };
const policy = id => POLICIES[id] ? `<section class="wrap sec text"><h1>${POLICIES[id]}</h1><p>The approved policy text will be added here before the store launches.</p></section>` : missing();
const missing = () => `<section class="wrap sec text"><h1>Page not found</h1><p>This page isn't part of the preview.</p><a class="btn dark" href="#/shop">Shop All</a></section>`;

const pages = { "": home, shop, product, about, contact, policy };
function render(first) {
  const [page = "", id] = location.hash.replace(/^#\/?/, "").split("/");
  main.innerHTML = (Object.hasOwn(pages, page) ? pages[page] : missing)(id);
  const h1 = main.querySelector("h1").textContent;
  document.title = (page ? h1 + " | " : "") + "Dexygold World Fashion & Accessories";
  nav.querySelectorAll("a").forEach(a => a.getAttribute("href") === (location.hash || "#/") ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  toggleMenu(false);
  scrollTo(0, 0);
  if (first !== true) main.focus({ preventScroll: true });
}
function toggleMenu(open) { nav.classList.toggle("open", open); menuBtn.setAttribute("aria-expanded", open); }
let timer;
function toast(t) { toastEl.textContent = t; toastEl.classList.add("on"); clearTimeout(timer); timer = setTimeout(() => toastEl.classList.remove("on"), 2600); }

menuBtn.onclick = () => toggleMenu(!nav.classList.contains("open"));
document.addEventListener("submit", e => { e.preventDefault(); toast(e.target.dataset.toast); });
document.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.toast) toast(b.dataset.toast);
  if (b.dataset.step) { const o = b.parentNode.querySelector("output"); o.value = Math.max(1, +o.value + +b.dataset.step); }
  if (b.dataset.view) {
    main.querySelector(".big").className = "big v" + b.dataset.view;
    main.querySelectorAll(".thumbs button").forEach(t => t.setAttribute("aria-pressed", t === b));
  }
});
addEventListener("hashchange", render);
render(true);
