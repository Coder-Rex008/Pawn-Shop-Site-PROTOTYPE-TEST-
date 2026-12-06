const icons = {
  logo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12.5 10 17l9-10"/><path d="M12 2.8a9.2 9.2 0 1 0 9.2 9.2"/></svg>',
  home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m3.5 10 8.5-7 8.5 7v10a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z"/><path d="M9 21v-7h6v7"/></svg>',
  box: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m12 3 9 4.5v9L12 21l-9-4.5v-9z"/><path d="m3.5 7.7 8.5 4.5 8.5-4.5M12 12.2V21"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20 11.5a7.5 7.5 0 0 1-7.5 7.5H5l-2 2v-7.5A7.5 7.5 0 1 1 20 11.5Z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/></svg>',
  shop: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 10v10h16V10M3 4h18l1 5a2.5 2.5 0 0 1-4 2 2.5 2.5 0 0 1-4 0 2.5 2.5 0 0 1-4 0 2.5 2.5 0 0 1-4 0 2.5 2.5 0 0 1-4-2z"/><path d="M9 20v-6h6v6"/></svg>',
  receipt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 3h14v18l-3.5-2-3.5 2-3.5-2L5 21z"/><path d="M8.5 8h7M8.5 12h7M8.5 16h3"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20v-1a6.5 6.5 0 0 1 13 0v1zM16 4.8a3.5 3.5 0 0 1 0 6.5M18 14a5.2 5.2 0 0 1 3.5 5v1"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 3v18h18"/><path d="m7 14 4-4 3 3 6-7"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m12 3 10 18H2z"/><path d="M12 9v5M12 17.5v.01"/></svg>',
  pickup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 7h11v11H3zM14 11h4l3 3v4h-7z"/><circle cx="7.5" cy="19" r="1.5"/><circle cx="17.5" cy="19" r="1.5"/><path d="M6 10h5"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m5 12 4 4L19 6"/></svg>',
  shield: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11z"/><path d="m9 12 2 2 4-4"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  upload: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 15v5h16v-5"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m6 6 12 12M18 6 6 18"/></svg>',
  paperclip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m20.5 11.5-8.8 8.8a5 5 0 0 1-7.1-7.1l9.2-9.1a3.3 3.3 0 0 1 4.7 4.7l-9.2 9.1a1.7 1.7 0 0 1-2.4-2.4l8.4-8.4"/></svg>',
  send: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m22 2-7 20-4-9-9-4z"/><path d="M22 2 11 13"/></svg>',
  sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 16l1 2.5 2.5 1-2.5 1L19 23l-1-2.5-2.5-1 2.5-1z"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>'
};

const photos = {
  watch: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=700&q=80",
  camera: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=80",
  bag: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=700&q=80",
  ring: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=80",
  guitar: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=700&q=80",
  speakers: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=700&q=80"
};

const seedListings = [
  { id: "GF-2048", name: "Seamaster De Ville", brand: "Omega", category: "Watches", condition: "Good", status: "Under inspection", image: photos.watch, description: "Vintage automatic watch, circa 1968. Keeps time and winds smoothly.", location: "Palo Alto, CA", pickup: "2026-12-02", pickupTime: "10:30", transactionType: "Pawn loan", step: 3, offer: null },
  { id: "GF-2031", name: "M6 Rangefinder", brand: "Leica", category: "Cameras", condition: "Very good", status: "Offer ready", image: photos.camera, description: "Classic 35mm rangefinder camera with 50mm lens. Light signs of use.", location: "Mountain View, CA", pickup: "2026-11-28", pickupTime: "14:00", transactionType: "Sell outright", step: 4, offer: 1850 }
];
const inventory = [
  { id: "M-108", name: "Speedmaster Reduced", brand: "Omega", category: "Watches", condition: "Excellent", price: 2450, image: photos.watch, note: "Chronograph · 1998" },
  { id: "M-112", name: "Mamiya 7 II", brand: "Mamiya", category: "Cameras", condition: "Very good", price: 2180, image: photos.camera, note: "Medium format · Film tested" },
  { id: "M-119", name: "Classic flap shoulder bag", brand: "Chanel", category: "Accessories", condition: "Good", price: 3190, image: photos.bag, note: "Lambskin · Authenticated" },
  { id: "M-124", name: "Solitaire diamond ring", brand: "Tiffany & Co.", category: "Jewelry", condition: "Excellent", price: 1650, image: photos.ring, note: "18k gold · Certified" },
  { id: "M-127", name: "J-45 Studio acoustic", brand: "Gibson", category: "Instruments", condition: "Very good", price: 1290, image: photos.guitar, note: "Acoustic · Set up and tested" },
  { id: "M-132", name: "LS50 Wireless II", brand: "KEF", category: "Audio", condition: "Excellent", price: 1890, image: photos.speakers, note: "Wireless speakers · Paired set" }
];
const roles = {
  customer: {
    name: "Customer", person: "Jamie Morgan", initials: "JM",
    nav: [["dashboard", "Overview", "home"], ["items", "My items", "box"], ["negotiations", "Negotiations", "chat", "1"], ["marketplace", "Marketplace", "shop"], ["transactions", "Transactions", "receipt"]]
  },
  employee: {
    name: "Employee", person: "Alex Rivera", initials: "AR",
    nav: [["dashboard", "Overview", "home"], ["pickups", "Pickups", "pickup", "3"], ["inspections", "Inspections", "shield"], ["inventory", "Inventory", "box"], ["messages", "Messages", "chat"]]
  },
  administrator: {
    name: "Administrator", person: "Morgan Lee", initials: "ML",
    nav: [["dashboard", "Overview", "home"], ["listings", "Listings", "box", "8"], ["team", "Team & customers", "users"], ["analytics", "Analytics", "chart"], ["disputes", "Disputes", "alert", "2"]]
  }
};

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function money(value) { return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(value); }
function icon(name, className = "") { return `<span class="${className}">${icons[name] || ""}</span>`; }
function getListings() {
  const saved = localStorage.getItem("goodfind-listings");
  if (!saved) return seedListings.map(item => ({ ...item }));
  try {
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) throw new Error("Saved listings must be an array.");
    return parsed;
  } catch (error) {
    console.error("Could not load saved demo listings:", error);
    return seedListings.map(item => ({ ...item }));
  }
}
const state = {
  role: "customer",
  page: "dashboard",
  listings: getListings(),
  bought: [],
  messages: ["Thanks for bringing in the Leica. Our team finished the inspection and has an offer ready for you."],
  query: "",
  category: "All categories"
};
function saveListings() { localStorage.setItem("goodfind-listings", JSON.stringify(state.listings)); }
function listingStatusClass(status) {
  if (/offer|paid|published|sold|complete/i.test(status)) return "green";
  if (/inspection|scheduled|transit|pickup/i.test(status)) return "amber";
  if (/reject|return/i.test(status)) return "red";
  return "blue";
}
function button(label, action, options = {}) {
  const classes = ["button", options.secondary ? "secondary" : "", options.small ? "small" : "", options.danger ? "danger" : ""].filter(Boolean).join(" ");
  return `<button class="${classes}" type="button" data-action="${escapeHTML(action)}" ${options.id ? `data-id="${escapeHTML(options.id)}"` : ""}>${options.icon ? icons[options.icon] || "" : ""}${escapeHTML(label)}</button>`;
}
function pageTitle(title, subtitle, action) {
  return `<div class="page-heading"><div><div class="eyebrow">${escapeHTML(roles[state.role].name)} workspace</div><h1>${escapeHTML(title)}</h1><p class="subtitle">${escapeHTML(subtitle)}</p></div>${action || ""}</div>`;
}
function statCard(label, value, note, symbol, tint = "") {
  return `<div class="stat-card"><div class="stat-icon ${tint}">${icons[symbol]}</div><div><div class="stat-label">${escapeHTML(label)}</div><div class="stat-value">${escapeHTML(value)}</div><div class="stat-note">${escapeHTML(note)}</div></div></div>`;
}
function statusPill(status) { return `<span class="status ${listingStatusClass(status)}">${escapeHTML(status)}</span>`; }
function itemRow(item) {
  return `<article class="item-row"><img class="item-thumb" src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}"><div class="item-info"><h3 class="item-title">${escapeHTML(item.brand)} ${escapeHTML(item.name)}</h3><div class="item-meta">${escapeHTML(item.category)} · ${escapeHTML(item.condition)} · ${escapeHTML(item.transactionType || "Sell outright")} · #${escapeHTML(item.id)}</div><div class="item-footer">${statusPill(item.status)}<button class="text-button" data-action="item-detail" data-id="${escapeHTML(item.id)}">View details ${icons.arrow}</button></div></div></article>`;
}
function productCard(item, compact = false) {
  return `<article class="product-card"><div class="product-image-wrap"><img class="product-image" src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}"><span class="verified-tag">${icons.shield} Verified by Goodfind</span></div><div class="product-copy"><div class="product-category">${escapeHTML(item.category)} · ${escapeHTML(item.brand)}</div><h3 class="product-name">${escapeHTML(item.name)}</h3><div class="product-foot"><div><div class="product-price">${money(item.price)}</div><div class="product-condition">${escapeHTML(item.condition)} condition</div></div>${compact ? `<button class="text-button" data-action="product-detail" data-id="${escapeHTML(item.id)}">Details ${icons.arrow}</button>` : button("View item", "product-detail", { small: true, secondary: true, id: item.id })}</div></div></article>`;
}
function stepper(current) {
  const labels = ["Submitted", "Pickup", "Inspection", "Offer", "Paid"];
  return `<div class="steps">${labels.map((label, index) => {
    const stepNumber = index + 1;
    const cls = stepNumber < current ? "done" : stepNumber === current ? "current" : "";
    return `<div class="step ${cls}"><span class="step-dot">${stepNumber < current ? icons.check : stepNumber}</span>${label}</div>`;
  }).join("")}</div>`;
}
function mapBackendRoleToUi(role) {
  return role === "admin" ? "administrator" : role;
}
function getActiveIdentity() {
  const authUser = window.GoodfindAuth?.getUser?.() || null;
  const roleDef = roles[state.role];
  if (authUser && mapBackendRoleToUi(authUser.role) === state.role) {
    const fullName = `${authUser.firstName || ""} ${authUser.lastName || ""}`.trim() || roleDef.person;
    const firstName = authUser.firstName || fullName.split(" ")[0];
    const initials = ((authUser.firstName?.[0] || "") + (authUser.lastName?.[0] || "")).toUpperCase() || roleDef.initials;
    return { authUser, fullName, firstName, initials };
  }
  return { authUser, fullName: roleDef.person, firstName: roleDef.person.split(" ")[0], initials: roleDef.initials };
}
function customerDashboard() {
  const { firstName } = getActiveIdentity();
  const active = state.listings.filter(item => !/paid|published|sold/i.test(item.status));
  const offers = state.listings.filter(item => item.offer && item.status === "Offer ready");
  return `${pageTitle(`Good morning, ${firstName}`, "Your items are in good hands. Here’s where things stand today.", button("List an item", "new-listing", { icon: "plus" }))}
    <section class="hero"><div class="hero-copy"><div class="eyebrow">Good things deserve a second life</div><h2>Turn what you own into what’s next.</h2><p>We collect, authenticate and value your items with care. You stay in control at every step.</p>${button("Start a valuation", "new-listing", { icon: "arrow" })}</div><div class="hero-art"><img src="${photos.watch}" alt=""><span class="hero-stamp">${icons.shield} Professionally verified</span></div></section>
    <div class="stats-grid">${statCard("Items in progress", String(active.length).padStart(2, "0"), "Across pickup & inspection", "box")}${statCard("Offers to review", String(offers.length).padStart(2, "0"), offers.length ? "One needs your attention" : "You’re all caught up", "receipt", "amber")}${statCard("Total paid to you", money(state.listings.filter(i => i.status === "Paid").reduce((sum, i) => sum + (i.offer || 0), 0)), "From completed sales", "chart", "blue")}${statCard("Items sold", String(state.listings.filter(i => i.status === "Sold").length).padStart(2, "0"), "Helping good things find a home", "sparkle")}</div>
    <section><div class="section-head"><div><h2>Your items</h2><div class="section-note">A live look at your latest listings</div></div><button class="view-all" data-action="navigate" data-page="items">All items ${icons.arrow}</button></div>${active.length ? `<div class="items-grid">${active.slice(0, 2).map(itemRow).join("")}</div>` : emptyState("Nothing in progress yet", "List an item and our team will take it from here.", "new-listing", "List your first item")}</section>
    <section class="process-card"><div class="process-copy"><h3>From your home to its next chapter</h3><p>Our specialists verify every item in person before an offer is made. You’ll always know what happens next.</p></div>${stepper(4)}</section>
    <section class="market-strip"><div class="section-head"><div><h2>Verified finds</h2><div class="section-note">Thoughtful pieces, checked by our specialists</div></div><button class="view-all" data-action="navigate" data-page="marketplace">Explore marketplace ${icons.arrow}</button></div><div class="product-grid">${inventory.slice(0, 3).map(item => productCard(item, true)).join("")}</div></section>
    <div class="demo-note">A Goodfind demo workspace · Example listings and offers are for preview only</div>`;
}
function emptyState(title, text, action, label) {
  return `<div class="empty-state"><div class="empty-icon">${icons.box}</div><h3>${escapeHTML(title)}</h3><p>${escapeHTML(text)}</p>${action ? button(label, action, { small: true }) : ""}</div>`;
}
function customerItems() {
  return `${pageTitle("My items", "Follow each item from doorstep pickup through to its next owner.", button("List an item", "new-listing", { icon: "plus" }))}
    <div class="items-grid">${state.listings.length ? state.listings.map(itemRow).join("") : ""}</div>
    ${state.listings.length ? `<section class="process-card"><div class="process-copy"><h3>Every step, accounted for</h3><p>All listings follow the same trusted path: physical pickup, professional inspection and your approval before payment.</p></div>${stepper(4)}</section>` : emptyState("No items listed yet", "Start with a few details. We’ll arrange collection and handle the rest.", "new-listing", "Create a listing")}`;
}
function marketplacePage() {
  let items = inventory.filter(item => !state.bought.includes(item.id));
  if (state.query) items = items.filter(item => `${item.name} ${item.brand} ${item.category}`.toLowerCase().includes(state.query.toLowerCase()));
  if (state.category !== "All categories") items = items.filter(item => item.category === state.category);
  return `${pageTitle("The Goodfind edit", "Every piece is collected, authenticated and professionally tested before it reaches you.", "")}
    <div class="toolbar"><label class="search-box">${icons.search}<input id="market-search" type="search" placeholder="Search watches, cameras, brands…" value="${escapeHTML(state.query)}" aria-label="Search marketplace"></label><select class="filter-select" id="category-filter" aria-label="Filter by category"><option>All categories</option>${[...new Set(inventory.map(item => item.category))].map(category => `<option ${state.category === category ? "selected" : ""}>${escapeHTML(category)}</option>`).join("")}</select><span class="section-note">${items.length} verified ${items.length === 1 ? "find" : "finds"}</span></div>
    ${items.length ? `<div class="market-list-grid">${items.map(item => productCard(item)).join("")}</div>` : emptyState("No finds match that search", "Try another search or choose a different category.", "")}
    <div class="demo-note">All marketplace prices shown are demo prices. Every item includes a professional verification report.</div>`;
}
function negotiationPage() {
  const item = state.listings.find(listing => listing.status === "Offer ready" || listing.status === "Negotiating") || state.listings.find(listing => listing.offer);
  if (!item) return `${pageTitle("Your negotiations", "Discuss valuation offers directly with our specialist team.", "")}${emptyState("No active negotiations", "When an item has completed inspection, the conversation will appear here.", "items", "View my items")}`;
  const messages = state.messages.map((message, index) => `<div class="bubble ${index % 2 ? "mine" : ""}">${escapeHTML(message)}<span class="bubble-time">${index % 2 ? "You · just now" : "Alex · today"}</span></div>`).join("");
  return `${pageTitle("Your negotiations", `A specialist has completed the inspection for ${item.brand} ${item.name}.`, "")}
    <div class="negotiation-layout"><section class="conversation"><header class="conversation-head"><div class="avatar">AR</div><div><strong>Alex Rivera · Item specialist</strong><span>Typically replies within a few hours</span></div>${statusPill(item.status)}</header><div class="chat-messages"><div class="chat-date">Today</div>${messages}</div><form class="chat-compose" id="message-form">${icon("paperclip", "icon-button")}<input name="message" placeholder="Write a message…" aria-label="Write a message"><button class="icon-button" aria-label="Send message">${icons.send}</button></form></section>
    <aside class="offer-panel"><div class="eyebrow">Inspection complete</div><h3>${escapeHTML(item.brand)} ${escapeHTML(item.name)}</h3><p>${escapeHTML(item.description)}</p><div class="offer-total"><span>${item.status === "Negotiating" ? "Your counter-offer" : "Our offer to you"}</span><strong>${money(item.status === "Negotiating" ? item.counterOffer || item.offer || 1850 : item.offer || 1850)}</strong><small>${item.status === "Negotiating" ? "Awaiting a response from your specialist" : "Based on condition, authenticity and current market demand"}</small></div><div class="offer-actions">${item.status === "Offer ready" ? `${button("Accept offer", "accept-offer", { icon: "check", id: item.id })}${button("Request a different amount", "counter-offer", { secondary: true, id: item.id })}${button("Decline & request return", "reject-offer", { secondary: true, id: item.id })}` : `<p class="section-note">${item.status === "Negotiating" ? "Your counter-offer is with our specialist. Continue the conversation here." : "Your offer is being processed. We’ll notify you when payment is complete."}</p>`}</div><div class="audit-line"><span class="audit-dot"></span><div class="audit-copy"><strong>Verification completed</strong><br>Authenticity, function and condition checked in person.</div></div></aside></div>
    <div class="demo-note">Messages are stored locally in this demo and are not sent to a support team.</div>`;
}
function transactionsPage() {
  const completed = state.listings.filter(item => ["Paid", "Sold"].includes(item.status));
  return `${pageTitle("Transactions", "Your payout history and completed sales, all in one place.", "")}
    ${completed.length ? `<div class="table-wrap"><table><thead><tr><th>Item</th><th>Reference</th><th>Completed</th><th>Amount</th><th>Status</th></tr></thead><tbody>${completed.map(item => `<tr><td><div class="table-item"><img src="${escapeHTML(item.image)}" alt=""><strong>${escapeHTML(item.brand)} ${escapeHTML(item.name)}</strong></div></td><td>#${escapeHTML(item.id)}</td><td>Today</td><td><strong>${money(item.offer || 0)}</strong></td><td>${statusPill(item.status)}</td></tr>`).join("")}</tbody></table></div>` : emptyState("Your story starts here", "Accepted offers and completed payouts will show here.", "items", "Explore my items")}
    <div class="demo-note">Payouts shown in this prototype are illustrative; connect a payment provider for real transactions.</div>`;
}
const pickupTasks = [
  { id: "GF-2048", item: "Omega Seamaster De Ville", customer: "Jamie Morgan", location: "Palo Alto, CA", time: "Today · 10:30 AM", status: "Pickup scheduled", image: photos.watch },
  { id: "GF-2052", item: "Tiffany solitaire ring", customer: "Taylor Reed", location: "Menlo Park, CA", time: "Today · 1:00 PM", status: "Pickup scheduled", image: photos.ring },
  { id: "GF-2059", item: "Gibson J-45 acoustic", customer: "Sam Chen", location: "Redwood City, CA", time: "Tomorrow · 9:00 AM", status: "Assigned", image: photos.guitar }
];
function employeeDashboard() {
  const { firstName } = getActiveIdentity();
  return `${pageTitle(`Good morning, ${firstName}`, "Here’s your field and inspection schedule for today.", "")}
    <div class="stats-grid">${statCard("Pickups today", "03", "Across 3 nearby locations", "pickup")}${statCard("Awaiting inspection", "05", "2 items arrived today", "shield", "amber")}${statCard("Reports submitted", "12", "This week", "receipt", "blue")}${statCard("Offers approved", "08", "Ready for negotiation", "check")}</div>
    <div class="split-grid"><section class="panel"><div class="section-head"><div><h3>Today’s pickup route</h3><div class="panel-subtitle">Assigned collections · South Bay</div></div><button class="view-all" data-action="navigate" data-page="pickups">See route ${icons.arrow}</button></div>${pickupTasks.slice(0, 3).map(task => `<div class="task-row"><img class="item-thumb" style="width:44px;height:44px" src="${task.image}" alt=""><div class="task-copy"><strong>${escapeHTML(task.item)}</strong><span>${escapeHTML(task.customer)} · ${escapeHTML(task.location)}</span></div><span class="task-time">${escapeHTML(task.time)}</span></div>`).join("")}</section>
    <section class="panel"><h3>Inspection queue</h3><p class="panel-subtitle">Items ready for your assessment</p><div class="task-row"><div class="stat-icon amber">${icons.shield}</div><div class="task-copy"><strong>Leica M6 Rangefinder</strong><span>Authenticity & function test</span></div><button class="text-button" data-action="navigate" data-page="inspections">Open ${icons.arrow}</button></div><div class="task-row"><div class="stat-icon">${icons.box}</div><div class="task-copy"><strong>Vintage Omega watch</strong><span>Condition report pending</span></div><button class="text-button" data-action="navigate" data-page="inspections">Open ${icons.arrow}</button></div></section></div>
    <div class="demo-note">Employee workspace · Demo assignments are sample data</div>`;
}
function pickupsPage() {
  return `${pageTitle("Pickup schedule", "Manage collections and keep customers updated.", "")}<div class="table-wrap"><table><thead><tr><th>Item & customer</th><th>Collection location</th><th>Scheduled</th><th>Status</th><th>Update</th></tr></thead><tbody>${pickupTasks.map(task => `<tr><td><div class="table-item"><img src="${task.image}" alt=""><div><strong>${escapeHTML(task.item)}</strong><div class="item-meta">${escapeHTML(task.customer)}</div></div></div></td><td>${escapeHTML(task.location)}</td><td>${escapeHTML(task.time)}</td><td>${statusPill(task.status)}</td><td><button class="text-button" data-action="pickup-update" data-id="${escapeHTML(task.id)}">Mark collected ${icons.arrow}</button></td></tr>`).join("")}</tbody></table></div><div class="demo-note">Pickup status updates are local demo actions. No customer notification is sent.</div>`;
}
function inspectionsPage() {
  return `${pageTitle("Item inspections", "Record verification findings and recommend a fair market valuation.", "")}
    <div class="split-grid"><section class="panel"><div class="eyebrow">Inspection report · #GF-2031</div><h3>Leica M6 Rangefinder</h3><p class="panel-subtitle">Submitted by Jamie Morgan · Collected Nov 28</p><div class="report-form" id="inspection-form"><div class="field"><label for="authenticity">Authenticity check</label><select id="authenticity"><option>Verified authentic</option><option>Unable to verify</option><option>Requires escalation</option></select></div><div class="field"><label for="grade">Condition grade</label><select id="grade"><option>Very good</option><option>Excellent</option><option>Good</option><option>Fair</option></select></div><div class="field"><label for="function">Functional test</label><select id="function"><option>Passed</option><option>Passed with notes</option><option>Failed</option></select></div><div class="field"><label for="recommendation">Recommended offer</label><input id="recommendation" type="number" value="1850" min="0"></div><div class="field full"><label for="inspection-notes">Inspection notes</label><textarea id="inspection-notes">Serial number verified. Shutter speeds, rangefinder alignment and light meter tested. Minor wear consistent with age.</textarea></div><div class="field full">${button("Submit verification report", "submit-report", { icon: "check" })}</div></div></section>
    <aside class="panel"><h3>Verification checklist</h3><p class="panel-subtitle">Complete every check before submitting</p>${["Serial number & provenance reviewed", "Physical condition documented", "Core functions tested", "Market comparables reviewed"].map((item, index) => `<div class="task-row"><div class="stat-icon ${index < 3 ? "" : "amber"}">${icons[index < 3 ? "check" : "clock"]}</div><div class="task-copy"><strong>${item}</strong><span>${index < 3 ? "Completed" : "Recommended before valuation"}</span></div></div>`).join("")}<div class="disclaimer">${icons.info}Reports are retained in the item’s audit history and can be reviewed by an administrator.</div></aside></div>`;
}
function employeeInventory() {
  const items = state.listings.filter(item => /paid|published|sold/i.test(item.status));
  return `${pageTitle("Inventory", "Items ready for marketplace listing and sale.", "")}${items.length ? `<div class="items-grid">${items.map(itemRow).join("")}</div>` : emptyState("No items in inventory yet", "Once an offer is accepted and payment is confirmed, the item is ready to publish.", "")}`;
}
function messagesPage() {
  return `${pageTitle("Customer messages", "Conversations connected to active listings.", "")}<div class="panel"><div class="task-row"><div class="avatar">JM</div><div class="task-copy"><strong>Jamie Morgan · Leica M6 Rangefinder</strong><span>Thanks for the update — I’ve reviewed the offer.</span></div>${statusPill("Offer ready")}<button class="text-button" data-action="navigate" data-page="negotiations">Open ${icons.arrow}</button></div><div class="demo-note">This preview links to the customer negotiation conversation.</div></div>`;
}
function adminDashboard() {
  const { firstName } = getActiveIdentity();
  return `${pageTitle(`Good morning, ${firstName}`, "A live overview of marketplace operations and decisions.", "")}
    <div class="stats-grid">${statCard("Active listings", "128", "Across all lifecycle stages", "box")}${statCard("Awaiting review", String(state.listings.filter(item => item.status === "Under inspection").length + 7).padStart(2, "0"), "Reports need your approval", "clock", "amber")}${statCard("Marketplace value", "$84.2k", "Current published inventory", "chart", "blue")}${statCard("Open disputes", "02", "One needs attention today", "alert")}</div>
    <div class="split-grid"><section class="panel"><div class="section-head"><div><h3>Needs your attention</h3><div class="panel-subtitle">Pending decisions across the platform</div></div><button class="view-all" data-action="navigate" data-page="listings">All listings ${icons.arrow}</button></div>${[...state.listings.filter(item => item.status === "Under inspection").slice(0, 2), ...state.listings.filter(item => item.status === "Offer ready").slice(0, 1)].map(item => `<div class="task-row"><img class="item-thumb" style="width:42px;height:42px" src="${escapeHTML(item.image)}" alt=""><div class="task-copy"><strong>${escapeHTML(item.brand)} ${escapeHTML(item.name)}</strong><span>${escapeHTML(item.id)} · ${escapeHTML(item.status)}</span></div><button class="text-button" data-action="navigate" data-page="listings">Review ${icons.arrow}</button></div>`).join("")}</section>
    <section class="panel"><h3>Marketplace snapshot</h3><p class="panel-subtitle">Items by lifecycle stage</p><div class="analytics-bars">${[["Submitted", 62, "62"], ["Inspection", 38, "38"], ["Negotiation", 24, "24"], ["Published", 78, "128"]].map(row => `<div class="bar-row"><span>${row[0]}</span><div class="bar-track"><div class="bar-fill" style="width:${row[1]}%"></div></div><strong>${row[2]}</strong></div>`).join("")}</div></section></div>
    <div class="demo-note">Administrator overview · Operational metrics are illustrative demo data</div>`;
}
function adminListings() {
  return `${pageTitle("Listing review", "Review verification status and approve valuations before items move forward.", "")}<div class="toolbar"><label class="search-box">${icons.search}<input id="admin-search" type="search" placeholder="Search item or reference…" aria-label="Search listings"></label><select class="filter-select" id="listing-status-filter"><option>All statuses</option>${[...new Set(state.listings.map(item => item.status))].map(status => `<option>${escapeHTML(status)}</option>`).join("")}</select></div><div class="table-wrap"><table><thead><tr><th>Item</th><th>Reference</th><th>Status</th><th>Offer</th><th>Decision</th></tr></thead><tbody>${state.listings.map(item => `<tr><td><div class="table-item"><img src="${escapeHTML(item.image)}" alt=""><strong>${escapeHTML(item.brand)} ${escapeHTML(item.name)}</strong></div></td><td>#${escapeHTML(item.id)}</td><td>${statusPill(item.status)}</td><td>${item.offer ? money(item.offer) : "—"}</td><td><div class="table-actions">${item.status === "Under inspection" ? button("Approve report", "approve-report", { small: true, id: item.id }) : button("View", "item-detail", { small: true, secondary: true, id: item.id })}</div></td></tr>`).join("")}</tbody></table></div>`;
}
function teamPage() {
  return `${pageTitle("Team & customers", "Manage the people who make every Goodfind transaction possible.", "")}<div class="stats-grid">${statCard("Active employees", "24", "Across 4 service areas", "users")}${statCard("Verified customers", "1,842", "KYC optional", "shield", "blue")}${statCard("Pickup partners", "08", "Available this week", "pickup")}${statCard("Support conversations", "16", "3 need a response", "chat", "amber")}</div><div class="panel"><h3>Recently active team</h3><p class="panel-subtitle">Employee accounts and assignment status</p>${[["AR", "Alex Rivera", "Item specialist", "On route"], ["KS", "Kris Singh", "Verification lead", "At headquarters"], ["MP", "Mia Park", "Customer support", "Available"]].map(person => `<div class="task-row"><div class="avatar">${person[0]}</div><div class="task-copy"><strong>${person[1]}</strong><span>${person[2]}</span></div>${statusPill(person[3])}</div>`).join("")}</div>`;
}
function analyticsPage() {
  return `${pageTitle("Analytics", "A snapshot of transaction health and marketplace performance.", "")}<div class="stats-grid">${statCard("Items collected", "316", "↑ 12% this month", "pickup")}${statCard("Offers accepted", "74%", "Across verified valuations", "check", "blue")}${statCard("Average time to offer", "2.4 days", "From HQ arrival", "clock", "amber")}${statCard("Customer satisfaction", "4.9 / 5", "From 238 reviews", "sparkle")}</div><div class="split-grid"><section class="panel"><h3>Listings by stage</h3><p class="panel-subtitle">Current active inventory pipeline</p><div class="analytics-bars">${[["Submitted", 70, "36"], ["Pickup scheduled", 48, "24"], ["Inspection", 59, "31"], ["Negotiation", 43, "22"], ["Published", 90, "128"]].map(row => `<div class="bar-row"><span>${row[0]}</span><div class="bar-track"><div class="bar-fill" style="width:${row[1]}%"></div></div><strong>${row[2]}</strong></div>`).join("")}</div></section><section class="panel"><h3>Trust, built in person</h3><p class="panel-subtitle">All items are physically verified before resale.</p><div class="offer-total"><span>Verified before publish</span><strong>100%</strong><small>Payment confirmation is required before marketplace publication.</small></div><div class="disclaimer">${icons.shield}The resale catalog excludes items that have not completed inspection and payment.</div></section></div>`;
}
function disputesPage() {
  return `${pageTitle("Disputes & escalations", "Review and resolve customer issues with a complete audit trail.", "")}<div class="panel"><div class="task-row"><div class="stat-icon amber">${icons.alert}</div><div class="task-copy"><strong>Pickup condition disagreement</strong><span>GF-1982 · Customer response requested · 2 hours ago</span></div>${statusPill("Needs review")}<button class="text-button" data-action="resolve-dispute">Review ${icons.arrow}</button></div><div class="task-row"><div class="stat-icon amber">${icons.chat}</div><div class="task-copy"><strong>Offer valuation question</strong><span>GF-1977 · Waiting for specialist notes · Yesterday</span></div>${statusPill("Open")}<button class="text-button" data-action="resolve-dispute">Review ${icons.arrow}</button></div></div><div class="demo-note">Dispute actions are illustrative and do not contact customers.</div>`;
}
const pages = {
  customer: { dashboard: customerDashboard, items: customerItems, negotiations: negotiationPage, marketplace: marketplacePage, transactions: transactionsPage },
  employee: { dashboard: employeeDashboard, pickups: pickupsPage, inspections: inspectionsPage, inventory: employeeInventory, messages: messagesPage },
  administrator: { dashboard: adminDashboard, listings: adminListings, team: teamPage, analytics: analyticsPage, disputes: disputesPage }
};
function render() {
  const role = roles[state.role];
  if (!pages[state.role][state.page]) state.page = "dashboard";
  const { authUser, fullName, initials } = getActiveIdentity();
  const authButtons = authUser
    ? `<button class="button secondary small" type="button" data-action="sign-out">Sign out</button>`
    : `<button class="button secondary small" type="button" data-action="go-auth" data-route="/login">Sign in</button>
       <button class="button small" type="button" data-action="go-auth" data-route="/register">Create account</button>`;

  document.getElementById("app").innerHTML = `<div class="app-shell"><aside class="sidebar"><div class="brand"><div class="brand-mark">${icons.logo}</div><div class="brand-name">good<span>find</span></div></div><div class="workspace-label">${escapeHTML(role.name)} portal</div><nav class="nav-list" aria-label="Main navigation">${role.nav.map(([page, label, symbol, count]) => `<button class="nav-item ${state.page === page ? "active" : ""}" data-action="navigate" data-page="${page}">${icons[symbol]}<span>${escapeHTML(label)}</span>${count ? `<span class="nav-count">${count}</span>` : ""}</button>`).join("")}</nav><div class="sidebar-bottom"><div class="support-card"><div class="support-icon">${icons.chat}</div><strong>Need a hand?</strong><p>Our team is here to make things easy, every step of the way.</p><button class="support-link" data-action="support">Talk to support ${icons.arrow}</button></div><div class="profile-mini"><div class="avatar">${escapeHTML(initials)}</div><div><div class="profile-name">${escapeHTML(fullName)}</div><div class="profile-role">${escapeHTML(role.name)} account</div></div></div></div></aside><main class="main-column"><header class="topbar"><div class="mobile-brand"><div class="brand-mark">${icons.logo}</div>goodfind</div><div class="crumbs">Goodfind <span>›</span> <strong>${escapeHTML(role.nav.find(row => row[0] === state.page)?.[1] || "Overview")}</strong></div><div class="top-actions">${authUser ? "" : `<div class="role-wrap"><label for="role-select">Preview as</label><select id="role-select" class="role-select" aria-label="Preview as role">${Object.entries(roles).map(([key, item]) => `<option value="${key}" ${state.role === key ? "selected" : ""}>${escapeHTML(item.name)}</option>`).join("")}</select></div>`}${authButtons}<button class="icon-button" aria-label="Notifications" data-action="notifications">${icons.bell}<span class="notification-dot"></span></button></div></header><div class="content">${pages[state.role][state.page]()}</div></main></div><div id="overlay-root"></div>`;
}
function showToast(message) {
  document.querySelector(".toast")?.remove();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3200);
}
function showModal(title, subtitle, body) {
  document.getElementById("overlay-root").innerHTML = `<div class="modal-backdrop" data-action="backdrop-close"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title"><header class="modal-head"><div><h2 id="modal-title">${escapeHTML(title)}</h2><p>${escapeHTML(subtitle)}</p></div><button class="modal-close" type="button" data-action="close-modal" aria-label="Close dialog">${icons.close}</button></header><div class="modal-body">${body}</div></section></div>`;
  document.querySelector(".modal-backdrop").addEventListener("click", event => {
    if (event.target.classList.contains("modal-backdrop")) closeModal();
  });
  document.querySelector(".modal-close").focus();
}
function closeModal() { document.getElementById("overlay-root").innerHTML = ""; }
function listingForm() {
  showModal("Tell us about your item", "A few details help our specialists prepare for a smooth pickup.", `<form id="listing-form"><div class="form-grid"><div class="field"><label for="item-name">Item name *</label><input id="item-name" name="name" required placeholder="e.g. Seamaster De Ville"></div><div class="field"><label for="item-brand">Brand *</label><input id="item-brand" name="brand" required placeholder="e.g. Omega"></div><div class="field"><label for="item-category">Category *</label><select id="item-category" name="category" required><option value="">Choose a category</option><option>Watches</option><option>Cameras</option><option>Accessories</option><option>Jewelry</option><option>Instruments</option><option>Audio</option><option>Other</option></select></div><div class="field"><label for="item-condition">Condition *</label><select id="item-condition" name="condition" required><option value="">Choose condition</option><option>Excellent</option><option>Very good</option><option>Good</option><option>Fair</option></select></div><div class="field"><label for="transaction-type">I’d like to *</label><select id="transaction-type" name="transactionType" required><option value="">Choose an option</option><option>Pawn loan</option><option>Sell outright</option></select></div><div class="field"><label for="item-photos">Item photos</label><div class="upload-box">${icons.upload}<input id="item-photos" name="photos" type="file" accept="image/*" multiple><span class="item-meta" id="photo-count">Add clear photos of your item</span></div></div><div class="field full"><label for="item-description">Description & model details *</label><textarea id="item-description" name="description" required placeholder="Tell us about the model, age, included accessories and any wear…"></textarea></div><div class="field"><label for="pickup-location">Preferred pickup location *</label><input id="pickup-location" name="location" required placeholder="City or ZIP code"></div><div class="field"><label for="pickup-date">Preferred pickup date *</label><input id="pickup-date" name="pickup" type="date" min="${new Date().toISOString().slice(0, 10)}" required></div><div class="field"><label for="pickup-time">Preferred pickup time *</label><input id="pickup-time" name="pickupTime" type="time" required></div></div><div class="disclaimer" style="margin-top:14px">${icons.shield}Your item is only listed for sale after our team verifies it and you accept an offer.</div><div class="form-actions"><button class="button secondary" type="button" data-action="close-modal">Cancel</button><button class="button" type="submit">${icons.arrow} Submit for review</button></div></form>`);
  document.getElementById("item-photos").addEventListener("change", event => {
    const count = event.target.files.length;
    document.getElementById("photo-count").textContent = count ? `${count} photo${count === 1 ? "" : "s"} selected` : "Add clear photos of your item";
  });
}
function itemDetail(id) {
  const item = state.listings.find(listing => listing.id === id);
  if (!item) { showToast("That listing is no longer available."); return; }
  showModal("Listing details", `Reference #${item.id} · submitted for review`, `<div class="detail-hero"><img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}"><div class="detail-copy">${statusPill(item.status)}<h3>${escapeHTML(item.brand)} ${escapeHTML(item.name)}</h3><p>${escapeHTML(item.description)}</p><div class="item-meta">${escapeHTML(item.category)} · ${escapeHTML(item.condition)}</div></div></div><div class="audit-line" style="margin-top:20px"><span class="audit-dot"></span><div class="audit-copy"><strong>Current stage: ${escapeHTML(item.status)}</strong><br>${item.status === "Under inspection" ? "Our specialists are checking authenticity, function and condition at headquarters." : item.status === "Offer ready" ? "Your item has been verified. Review the offer and chat with your specialist." : "We’ll keep your listing status up to date here."}</div></div>${item.offer ? `<div class="offer-total"><span>Current offer</span><strong>${money(item.offer)}</strong></div>` : ""}`);
}
function productDetail(id) {
  const item = inventory.find(product => product.id === id);
  if (!item) return;
  showModal("Verified marketplace find", "Professionally authenticated and tested by our team.", `<div class="detail-hero"><img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.name)}"><div class="detail-copy"><span class="status green">Verified & tested</span><h3>${escapeHTML(item.brand)} ${escapeHTML(item.name)}</h3><p>${escapeHTML(item.note)}. Includes a 7-day return window.</p><div class="detail-price">${money(item.price)}</div></div></div><div class="disclaimer" style="margin-top:17px">${icons.shield}Every item is physically inspected before listing. This demo does not process payments.</div><div class="form-actions">${button("Continue to checkout", "purchase-item", { id: item.id })}</div>`);
}
function navigate(page) {
  state.page = page;
  render();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function changeListingStatus(id, status) {
  const item = state.listings.find(listing => listing.id === id);
  if (!item) return;
  item.status = status;
  saveListings();
  render();
}

document.addEventListener("click", event => {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;
  const id = target.dataset.id;
  if (action === "go-auth" && window.GoodfindAuth) {
    GoodfindAuth.navigate(target.dataset.route || "/login");
  } else if (action === "sign-out" && window.GoodfindAuth) {
    const role = GoodfindAuth.getUser()?.role;
    const targetRoute = role === "admin" ? "/admin/login" : role === "employee" ? "/employee/login" : "/login";
    GoodfindAuth.logout(targetRoute);
  } else if (action === "navigate") navigate(target.dataset.page);
  else if (action === "new-listing") listingForm();
  else if (action === "close-modal") closeModal();
  else if (action === "item-detail") itemDetail(id);
  else if (action === "product-detail") productDetail(id);
  else if (action === "accept-offer") {
    const item = state.listings.find(listing => listing.id === id);
    if (item) { item.status = "Paid"; saveListings(); closeModal(); state.page = "transactions"; render(); showToast("Offer accepted. Your demo payout is marked as paid."); }
  } else if (action === "reject-offer") {
    const item = state.listings.find(listing => listing.id === id);
    if (item) { item.status = "Return requested"; saveListings(); render(); showToast("Return request recorded in this demo."); }
  } else if (action === "counter-offer") {
    showModal("Make a counter-offer", "Your specialist will review this amount with the inspection report.", `<form id="counter-form" data-id="${escapeHTML(id)}"><div class="field"><label for="counter-amount">Your preferred amount (USD)</label><input id="counter-amount" name="amount" type="number" min="1" required value="2000"></div><div class="form-actions"><button class="button secondary" type="button" data-action="close-modal">Cancel</button><button class="button" type="submit">Send counter-offer</button></div></form>`);
  } else if (action === "purchase-item") {
    const item = inventory.find(product => product.id === id);
    if (item) showModal("Demo checkout", "No payment will be collected in this preview.", `<div class="offer-total"><span>Item</span><strong>${escapeHTML(item.name)}</strong><small>Total due · ${money(item.price)}</small></div><div class="field"><label for="payment-method">Payment method</label><select id="payment-method"><option>Card ending in 4242</option><option>UPI</option><option>Online wallet</option></select></div><div class="form-actions"><button class="button secondary" type="button" data-action="close-modal">Cancel</button><button class="button" data-action="confirm-purchase" data-id="${escapeHTML(id)}">Place demo order</button></div>`);
  } else if (action === "confirm-purchase") {
    state.bought.push(id); closeModal(); render(); showToast("Demo order placed. No payment was collected.");
  } else if (action === "pickup-update") {
    const task = pickupTasks.find(row => row.id === id);
    if (task) task.status = "Collected";
    const listing = state.listings.find(row => row.id === id);
    if (listing) { listing.status = "Collected"; saveListings(); }
    render(); showToast("Pickup marked as collected. Receipt is available in this demo.");
  } else if (action === "submit-report") {
    const listing = state.listings.find(row => row.id === "GF-2031");
    if (listing) listing.status = "Offer ready";
    saveListings(); showToast("Verification report saved to the demo listing.");
  } else if (action === "approve-report") {
    const listing = state.listings.find(row => row.id === id);
    if (listing) listing.status = "Offer ready";
    saveListings(); render(); showToast("Report approved. The item is ready for customer negotiation.");
  } else if (action === "resolve-dispute") showToast("Dispute opened for administrator review.");
  else if (action === "support") { state.page = state.role === "employee" ? "messages" : "negotiations"; render(); }
  else if (action === "notifications") showToast("You’re all caught up on notifications.");
});
document.addEventListener("change", event => {
  if (event.target.id === "role-select") {
    state.role = event.target.value;
    state.page = "dashboard";
    render();
  } else if (event.target.id === "category-filter") {
    state.category = event.target.value;
    render();
  } else if (event.target.id === "listing-status-filter") {
    const status = event.target.value;
    document.querySelectorAll(".table-wrap tbody tr").forEach(row => row.hidden = status !== "All statuses" && !row.innerText.includes(status));
  }
});
document.addEventListener("input", event => {
  if (event.target.id === "market-search") {
    state.query = event.target.value;
    const selection = event.target.selectionStart;
    render();
    const input = document.getElementById("market-search");
    input.focus();
    input.setSelectionRange(selection, selection);
  } else if (event.target.id === "admin-search" || event.target.id === "listing-status-filter") {
    const query = document.getElementById("admin-search")?.value.toLowerCase() || "";
    const status = document.getElementById("listing-status-filter")?.value || "All statuses";
    document.querySelectorAll(".table-wrap tbody tr").forEach(row => {
      row.hidden = !row.innerText.toLowerCase().includes(query) || (status !== "All statuses" && !row.innerText.includes(status));
    });
  }
});
document.addEventListener("submit", event => {
  if (!["listing-form", "message-form", "counter-form"].includes(event.target.id)) return;
  event.preventDefault();
  if (event.target.id === "listing-form") {
    const form = new FormData(event.target);
    const listing = {
      id: `GF-${Math.floor(2100 + Math.random() * 700)}`,
      name: form.get("name").trim(), brand: form.get("brand").trim(), category: form.get("category"),
      condition: form.get("condition"), transactionType: form.get("transactionType"), description: form.get("description").trim(), location: form.get("location").trim(),
      pickup: form.get("pickup"), pickupTime: form.get("pickupTime"), image: photos.watch, status: "Submitted", step: 1, offer: null
    };
    state.listings.unshift(listing);
    saveListings(); closeModal(); state.page = "items"; render();
    showToast(`Listing ${listing.id} submitted. We’ll be in touch to arrange pickup.`);
  } else if (event.target.id === "message-form") {
    const input = event.target.elements.message;
    const text = input.value.trim();
    if (!text) return;
    state.messages.push(text);
    render();
    document.querySelector(".chat-messages")?.scrollTo(0, document.querySelector(".chat-messages").scrollHeight);
  } else if (event.target.id === "counter-form") {
    const item = state.listings.find(listing => listing.id === event.target.dataset.id);
    if (item) {
      item.status = "Negotiating";
      item.counterOffer = Number(new FormData(event.target).get("amount"));
      state.messages.push(`I’d like to propose ${money(item.counterOffer)} based on the item’s condition.`);
    }
    saveListings(); closeModal(); render(); showToast("Counter-offer sent to your specialist in this demo.");
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

async function handleAppRoute() {
  const path = window.location.pathname;
  const auth = window.GoodfindAuth;

  if (auth && auth.isAuthRoute(path)) {
    auth.renderRoute(path, document.getElementById("app"));
    return;
  }

  if (auth) {
    if (path.startsWith("/customer/dashboard")) {
      const user = await auth.requireAuth("customer");
      if (!user) return;
      state.role = "customer";
      state.page = "dashboard";
    } else if (path.startsWith("/employee/dashboard")) {
      const user = await auth.requireAuth("employee");
      if (!user) return;
      state.role = "employee";
      state.page = "dashboard";
    } else if (path.startsWith("/admin/dashboard")) {
      const user = await auth.requireAuth("admin");
      if (!user) return;
      state.role = "administrator";
      state.page = "dashboard";
    } else {
      const existingUser = await auth.restoreSession();
      if (existingUser) {
        state.role = mapBackendRoleToUi(existingUser.role);
      }
    }
  }

  render();
}

window.addEventListener("popstate", handleAppRoute);
window.addEventListener("goodfind:navigate", handleAppRoute);
handleAppRoute();