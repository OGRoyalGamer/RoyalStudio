// ===== ROYAL STUDIO - script.js (Dashboard + Settings) =====
// NOTE: Dashboard ka data abhi SAMPLE hai. Settings REAL hain aur
// browser ke LocalStorage mein save hoti hain (refresh ke baad bhi rehti hain).

/* =========================================================
   1. SAMPLE DATA (dashboard ke liye)
   ========================================================= */
function daysFromNow(n) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d;
}

const accounts = [
  { name: "Royal Gamer", platform: "YouTube", followers: 12400, color: "#ef4444" },
  { name: "Alpha Gamer", platform: "YouTube", followers: 3100, color: "#ef4444" },
  { name: "royal.minecraft", platform: "Instagram", followers: 5800, color: "#d946ef" },
  { name: "Royal Gamer FB", platform: "Facebook", followers: 8200, color: "#3b82f6" },
  { name: "@royalgamer", platform: "X", followers: 940, color: "#64748b" }
];

// time 24-hour format mein rakha hai, taaki Settings ke hisab se 12h/24h dikha sakein
const content = [
  { title: "Minecraft impossible glitch", platform: "YouTube Shorts", status: "Ready to Upload", date: daysFromNow(0), time: "18:30" },
  { title: "Funny villager moment", platform: "YouTube Shorts", status: "Editing", date: daysFromNow(0), time: "21:30" },
  { title: "Top 5 mods for 1.21", platform: "YouTube Long", status: "Recording", date: daysFromNow(2), time: "17:00" },
  { title: "Creeper trap reel", platform: "Instagram Reels", status: "Planning", date: daysFromNow(3), time: "19:00" },
  { title: "Old world tour", platform: "YouTube Long", status: "Published", date: daysFromNow(-2), time: "18:00" },
  { title: "Lifesteal SMP clip", platform: "Facebook Reels", status: "Published", date: daysFromNow(-1), time: "20:00" }
];

const ideasCount = 18;
const monthlyEarnings = [4200, 5100, 4800, 6300]; // INR mein (sample)

// Pehli baar ye sample tasks dikhenge. Uske baad aapke tasks LocalStorage se aayenge.
const defaultTasks = [
  { id: 1, text: "Minecraft glitch Short edit karna", done: false },
  { id: 2, text: "Thumbnail design - mods video", done: false },
  { id: 3, text: "Instagram caption likhna", done: true },
  { id: 4, text: "Comments ke reply dena", done: false }
];

function loadTasks() {
  try {
    const raw = localStorage.getItem("rs-tasks");
    if (raw) return JSON.parse(raw);
  } catch (e) { /* storage band ho to sample tasks chalenge */ }
  return JSON.parse(JSON.stringify(defaultTasks));
}
function saveTasks() {
  try { localStorage.setItem("rs-tasks", JSON.stringify(tasks)); } catch (e) { /* ignore */ }
}
let tasks = loadTasks();

const activities = [
  { text: "Published: Old world tour", when: "2 days ago" },
  { text: "Added idea: Zombie village challenge", when: "2 days ago" },
  { text: "Royal Gamer crossed 12K subscribers", when: "3 days ago" },
  { text: "Received payment: YouTube (Oct)", when: "1 week ago" }
];

const notifications = [
  { text: "Aaj ka Short upload karna hai", when: "Today" },
  { text: "2 tasks pending hain", when: "Today" },
  { text: "Facebook payment pending hai", when: "Yesterday" }
];

const sections = [
  { id: "dashboard", label: "Dashboard", icon: "dashboard", phase: 1 },
  { id: "social", label: "Social Accounts", icon: "users", phase: 3 },
  { id: "content", label: "Content Studio", icon: "film", phase: 4 },
  { id: "ideas", label: "Ideas Bank", icon: "bulb", phase: 5 },
  { id: "library", label: "Caption Library", icon: "book", phase: 6 },
  { id: "calendar", label: "Calendar", icon: "calendar", phase: 7 },
  { id: "earnings", label: "Earnings", icon: "money", phase: 8 },
  { id: "analytics", label: "Analytics", icon: "chart", phase: 9 },
  { id: "tools", label: "Creator Tools", icon: "wrench", phase: 10 },
  { id: "assets", label: "Asset Manager", icon: "folder", phase: 11 },
  { id: "tasks", label: "Tasks & Notes", icon: "check", phase: 12 },
  { id: "settings", label: "Settings", icon: "settings", phase: 0 }
];

/* =========================================================
   2. ICONS
   ========================================================= */
const ICONS = {
  dashboard: '<rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  film: '<rect x="2" y="2" width="20" height="20" rx="2"/><path d="M7 2v20M17 2v20M2 12h20M2 7h5M2 17h5M17 17h5M17 7h5"/>',
  bulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2.3h6c0-1.1.4-1.8 1-2.3A7 7 0 0 0 12 2z"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15z"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  money: '<path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>',
  chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.5-.5-.5-2.5z"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  check: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="M21 21l-4.3-4.3"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  tick: '<path d="M20 6L9 17l-5-5"/>',
  x: '<path d="M18 6L6 18M6 6l12 12"/>'
};
function icon(name) {
  return '<svg viewBox="0 0 24 24">' + (ICONS[name] || "") + "</svg>";
}

/* =========================================================
   3. SETTINGS - default values + load/save
   ========================================================= */
const DEFAULTS = {
  // General
  siteName: "Royal Studio",
  tagline: "Your Personal Creator Workspace",
  logo: "",                 // base64 image
  landing: "dashboard",
  // Appearance
  theme: "dark",            // dark | light | system
  accent: "blue",           // blue | purple | green | orange
  sidebar: "expanded",      // expanded | collapsed
  density: "comfortable",   // comfortable | compact
  fontSize: "medium",       // small | medium | large
  cols: "4",                // 2 | 3 | 4
  // Profile
  photo: "",
  displayName: "Rehan",
  creatorName: "Royal Gamer",
  bio: "",
  email: "",
  country: "India",
  website: "",
  // Regional
  language: "English",
  timezone: "Asia/Kolkata",
  dateFormat: "DD/MM/YYYY",
  timeFormat: "12",         // 12 | 24
  currency: "INR",          // INR | USD
  usdRate: "88",            // 1 USD = kitne INR (manual)
  numberFormat: "indian",   // indian | international
  // Creator preferences
  defPlatform: "YouTube",
  defAccount: "Royal Gamer",
  defContentType: "YouTube Shorts",
  defStatus: "Idea",
  hashtagFormat: "lower",   // lower | cap | comma
  descLang: "English",
  catsAll: ["Minecraft", "Gaming", "Funny", "Mods", "Glitches", "Trends"],
  categories: ["Minecraft", "Gaming", "Funny", "Mods"]
};

const ACCENTS = { blue: "#3b82f6", purple: "#8b5cf6", green: "#10b981", orange: "#f97316" };
const APPEARANCE_KEYS = ["theme", "accent", "sidebar", "density", "fontSize", "cols"];

function loadSettings() {
  const base = JSON.parse(JSON.stringify(DEFAULTS)); // copy
  try {
    const raw = localStorage.getItem("rs-settings");
    if (raw) Object.assign(base, JSON.parse(raw));
  } catch (e) { /* storage band ho to defaults chalenge */ }
  return base;
}
let settings = loadSettings();

function saveSettings() {
  try {
    localStorage.setItem("rs-settings", JSON.stringify(settings));
    return true;
  } catch (e) {
    toast("Save nahi hua - browser storage full hai. Chhoti image use karo.");
    return false;
  }
}

/* =========================================================
   4. HELPERS (date, time, money, text)
   ========================================================= */
const $ = (id) => document.getElementById(id);
const pad = (n) => String(n).padStart(2, "0");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const fmtNumber = (n) => (n >= 1000 ? (n / 1000).toFixed(1).replace(".0", "") + "K" : String(n));
let query = ""; // search box ka text

// Selected time zone ke hisab se date "YYYY-MM-DD" (comparison ke liye)
function dateKey(d) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: settings.timezone, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}
function sameDay(a, b) { return dateKey(a) === dateKey(b); }

// Date format Settings ke hisab se
function formatDate(d) {
  const [y, m, day] = dateKey(d).split("-");
  if (settings.dateFormat === "MM/DD/YYYY") return `${m}/${day}/${y}`;
  if (settings.dateFormat === "YYYY-MM-DD") return `${y}-${m}-${day}`;
  return `${day}/${m}/${y}`;
}

// "18:30" -> "6:30 PM" ya "18:30" (Settings ke hisab se)
function formatTime(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  if (settings.timeFormat === "24") return `${pad(h)}:${pad(m)}`;
  return `${h % 12 || 12}:${pad(m)} ${h >= 12 ? "PM" : "AM"}`;
}
function nowTime() {
  return new Intl.DateTimeFormat("en-GB", { timeZone: settings.timezone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date());
}

// Number format: Indian (12,34,567) ya International (1,234,567)
function numLocale() { return settings.numberFormat === "indian" ? "en-IN" : "en-US"; }
function formatNumber(n) { return Number(n).toLocaleString(numLocale()); }

// Base amounts INR mein hain. USD select ho to manual rate se convert hota hai.
function formatMoney(inr) {
  if (settings.currency === "USD") {
    const rate = parseFloat(settings.usdRate) || 88;
    return "$" + (inr / rate).toLocaleString(numLocale(), { maximumFractionDigits: 0 });
  }
  return "\u20B9" + inr.toLocaleString(numLocale());
}

function formatHashtags(words) {
  const clean = (w) => w.replace(/\s+/g, "");
  if (settings.hashtagFormat === "cap") return words.map((w) => "#" + clean(w).charAt(0).toUpperCase() + clean(w).slice(1)).join(" ");
  if (settings.hashtagFormat === "comma") return words.map((w) => "#" + clean(w).toLowerCase()).join(",");
  return words.map((w) => "#" + clean(w).toLowerCase()).join(" ");
}

function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove("show"), 1800);
}

/* =========================================================
   5. APPLY SETTINGS (page par asar dikhana)
   ========================================================= */
function applyTheme() {
  let t = settings.theme;
  if (t === "system") t = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  document.documentElement.dataset.theme = t;
  $("themeBtn").innerHTML = icon(t === "dark" ? "sun" : "moon");
}

function applyAppearance() {
  const color = ACCENTS[settings.accent] || ACCENTS.blue;
  const r = parseInt(color.slice(1, 3), 16), g = parseInt(color.slice(3, 5), 16), b = parseInt(color.slice(5, 7), 16);
  const root = document.documentElement;
  root.style.setProperty("--accent", color);
  root.style.setProperty("--accent-soft", `rgba(${r}, ${g}, ${b}, 0.15)`);
  root.style.setProperty("--cols", settings.cols);
  root.dataset.font = settings.fontSize;
  root.dataset.density = settings.density;
  $("app").classList.toggle("collapsed", settings.sidebar === "collapsed");
}

function applyBranding() {
  $("brandName").textContent = settings.siteName || "Royal Studio";
  $("brandTagline").textContent = settings.tagline;
  $("brandMark").innerHTML = settings.logo ? `<img src="${settings.logo}" alt="logo" />` : esc((settings.siteName || "R").charAt(0).toUpperCase());
  $("avatar").innerHTML = settings.photo ? `<img src="${settings.photo}" alt="profile" />` : esc((settings.displayName || "R").charAt(0).toUpperCase());
  $("profileName").textContent = settings.displayName;
  const s = sections.find((x) => x.id === currentView);
  document.title = (s ? s.label + " - " : "") + (settings.siteName || "Royal Studio");
  $("todayLabel").textContent =
    new Intl.DateTimeFormat("en-IN", { timeZone: settings.timezone, weekday: "long" }).format(new Date()) + ", " + formatDate(new Date());
}

function applyAll() {
  applyTheme();
  applyAppearance();
  applyBranding();
  renderDashboard();
}

/* =========================================================
   6. DASHBOARD RENDER
   ========================================================= */
function statusClass(status) {
  if (status === "Published") return "green";
  if (status === "Ready to Upload") return "amber";
  return "";
}
function matches(text) { return text.toLowerCase().includes(query); }

function renderNav(activeId) {
  $("nav").innerHTML = sections
    .map((s) => `<button class="nav-item ${s.id === activeId ? "active" : ""}" data-id="${s.id}" title="${s.label}">${icon(s.icon)}<span class="nav-label">${s.label}</span></button>`)
    .join("");
}

function renderStats() {
  const published = content.filter((c) => c.status === "Published").length;
  const pending = content.length - published;
  const today = dateKey(new Date());
  const upcoming = content.filter((c) => c.status !== "Published" && dateKey(c.date) >= today).length;
  const monthly = monthlyEarnings[monthlyEarnings.length - 1];
  const yearly = monthlyEarnings.reduce((a, b) => a + b, 0);

  const cards = [
    { label: "Social accounts", value: accounts.length, icon: "users" },
    { label: "Content ideas", value: ideasCount, icon: "bulb" },
    { label: "Published", value: published, icon: "tick" },
    { label: "Pending content", value: pending, icon: "film" },
    { label: "Upcoming uploads", value: upcoming, icon: "calendar" },
    { label: "This month", value: formatMoney(monthly), icon: "money" },
    { label: "This year", value: formatMoney(yearly), icon: "chart" },
    { label: "Pending tasks", value: tasks.filter((t) => !t.done).length, icon: "check" }
  ];
  $("stats").innerHTML = cards
    .map((c) => `<div class="stat"><div class="stat-top"><span>${c.label}</span><span class="stat-icon">${icon(c.icon)}</span></div><div class="stat-value">${c.value}</div></div>`)
    .join("");
}

function renderAccounts() {
  const list = accounts.filter((a) => matches(a.name + " " + a.platform));
  $("accCount").textContent = list.length + " accounts";
  $("accounts").innerHTML = list.length
    ? list.map((a) => `<div class="row"><div class="chip" style="background:${a.color}">${a.platform[0]}</div><div class="row-main"><div class="row-title">${a.name}</div><div class="row-sub">${a.platform}</div></div><strong>${fmtNumber(a.followers)}</strong></div>`).join("")
    : '<div class="empty">Koi account match nahi hua.</div>';
}

function renderUpcoming() {
  const list = content.filter((c) => c.status !== "Published" && matches(c.title + " " + c.platform)).sort((a, b) => a.date - b.date);
  $("upCount").textContent = list.length + " pending";
  $("upcoming").innerHTML = list.length
    ? list.map((c) => {
        const day = sameDay(c.date, new Date()) ? "Today" : formatDate(c.date);
        return `<div class="row"><div class="row-main"><div class="row-title">${c.title}</div><div class="row-sub">${c.platform} - ${day}, ${formatTime(c.time)}</div></div><span class="tag ${statusClass(c.status)}">${c.status}</span></div>`;
      }).join("")
    : '<div class="empty">Koi upcoming content nahi.</div>';
}

function renderTasks() {
  const list = tasks.filter((t) => matches(t.text));
  $("taskCount").textContent = tasks.filter((t) => !t.done).length + " pending";
  $("tasks").innerHTML = list.length
    ? list.map((t) => `<div class="row task ${t.done ? "done" : ""}" data-id="${t.id}"><div class="check">${icon("tick")}</div><div class="row-main"><div class="row-title">${esc(t.text)}</div></div><button class="task-del" type="button" title="Delete task" aria-label="Delete task">${icon("x")}</button></div>`).join("")
    : `<div class="empty">${tasks.length ? "Koi task match nahi hua." : "Koi task nahi hai. Upar naya task likho."}</div>`;
}

function renderActivity() {
  const list = activities.filter((a) => matches(a.text));
  $("activity").innerHTML = list.length
    ? list.map((a) => `<div class="row"><div class="row-main"><div class="row-title">${a.text}</div><div class="row-sub">${a.when}</div></div></div>`).join("")
    : '<div class="empty">Koi activity match nahi hui.</div>';
}

function renderDashboard() {
  renderStats(); renderAccounts(); renderUpcoming(); renderTasks(); renderActivity();
}

/* =========================================================
   7. SETTINGS PAGE (UI builders)
   ========================================================= */
let settingsTab = "general";

const TABS = [
  ["general", "General"],
  ["appearance", "Appearance"],
  ["profile", "Profile"],
  ["regional", "Regional"],
  ["creator", "Creator Preferences"]
];
const PLATFORMS = ["YouTube", "Facebook", "Instagram", "Threads", "X", "Snapchat", "Reddit"];
const CONTENT_TYPES = ["YouTube Shorts", "YouTube Long Videos", "Facebook Reels", "Instagram Reels", "Instagram Posts", "Threads Posts", "X Posts", "Community Posts"];
const STATUSES = ["Idea", "Planning", "Recording", "Editing", "Ready to Upload", "Published"];
const TIMEZONES = ["Asia/Kolkata", "Asia/Dubai", "Asia/Tokyo", "Europe/London", "America/New_York", "America/Los_Angeles", "Australia/Sydney", "UTC"];
const COUNTRIES = ["India", "United States", "United Kingdom", "UAE", "Canada", "Australia", "Other"];

// Chhote builders: har ek HTML string return karta hai
function field(label, hint, control) {
  return `<div class="field"><div class="field-label"><strong>${label}</strong>${hint ? `<span>${hint}</span>` : ""}</div><div>${control}</div></div>`;
}
function textInput(key, placeholder, type) {
  return `<input class="in" type="${type || "text"}" data-key="${key}" value="${esc(settings[key])}" placeholder="${esc(placeholder || "")}" />`;
}
function selectInput(key, options, disabledFrom) {
  return `<select class="in" data-key="${key}">` + options.map((o, i) => {
    const v = Array.isArray(o) ? o[0] : o, l = Array.isArray(o) ? o[1] : o;
    return `<option value="${esc(v)}" ${String(settings[key]) === v ? "selected" : ""} ${disabledFrom !== undefined && i >= disabledFrom ? "disabled" : ""}>${l}</option>`;
  }).join("") + `</select>`;
}
function seg(key, options) {
  return `<div class="seg" data-key="${key}">` + options.map(([v, l]) => `<button type="button" data-value="${v}" class="${String(settings[key]) === v ? "on" : ""}">${l}</button>`).join("") + `</div>`;
}
function uploadBox(kind, src, fallback, round) {
  return `<div class="upload">
    <div class="upload-preview ${round ? "round" : ""}">${src ? `<img src="${src}" alt="" />` : esc(fallback)}</div>
    <button class="btn" data-action="upload-${kind}">Upload / change</button>
    ${src ? `<button class="btn danger" data-action="remove-${kind}">Remove</button>` : ""}
  </div>`;
}

function tabGeneral() {
  return (
    field("Website name", "Sidebar aur browser tab mein dikhta hai", textInput("siteName", "Royal Studio")) +
    field("Tagline", "Naam ke neeche chhota text", textInput("tagline", "Your Personal Creator Workspace")) +
    field("Website logo", "Square image behtar rahegi (auto resize hogi)", uploadBox("logo", settings.logo, settings.siteName.charAt(0), false)) +
    field("Creator display name", "Aapka channel / brand naam", textInput("creatorName", "Royal Gamer")) +
    field("Default landing page", "Website khulte hi ye section dikhega", selectInput("landing", sections.map((s) => [s.id, s.label])))
  );
}

function tabAppearance() {
  const sw = Object.keys(ACCENTS).map((k) => `<button type="button" class="sw ${settings.accent === k ? "on" : ""}" data-value="${k}" title="${k}" style="background:${ACCENTS[k]}"></button>`).join("");
  return (
    field("Theme", "System = aapke Windows ki setting follow karega", seg("theme", [["dark", "Dark"], ["light", "Light"], ["system", "System"]])) +
    field("Accent color", "Buttons aur highlights ka rang", `<div class="swatches" data-key="accent">${sw}</div>`) +
    field("Sidebar", "Default sidebar state", seg("sidebar", [["expanded", "Expanded"], ["collapsed", "Collapsed"]])) +
    field("Layout density", "Compact mein spacing kam hoti hai", seg("density", [["comfortable", "Comfortable"], ["compact", "Compact"]])) +
    field("Font size", "Poori website ka text size", seg("fontSize", [["small", "Small"], ["medium", "Medium"], ["large", "Large"]])) +
    field("Dashboard card columns", "Badi screen par asar dikhega", seg("cols", [["2", "2"], ["3", "3"], ["4", "4"]])) +
    field("Reset", "Sirf appearance default par aayegi", `<button class="btn danger" data-action="reset-appearance">Reset appearance to default</button>`)
  );
}

function tabProfile() {
  return (
    field("Profile photo", "Top bar mein dikhegi", uploadBox("photo", settings.photo, settings.displayName.charAt(0), true)) +
    field("Display name", "Top bar mein ye naam dikhta hai", textInput("displayName", "Rehan")) +
    field("Creator name", "Channel / brand naam", textInput("creatorName", "Royal Gamer")) +
    field("Bio", "Short description (max 160 characters)", `<textarea class="in" data-key="bio" maxlength="160" placeholder="Minecraft content creator from Hyderabad...">${esc(settings.bio)}</textarea>`) +
    field("Email", "Optional", textInput("email", "name@example.com", "email")) +
    field("Country", "", selectInput("country", COUNTRIES)) +
    field("Website / profile link", "Optional", textInput("website", "https://"))
  );
}

function tabRegional() {
  const sample = new Date();
  const example = `${formatDate(sample)}, ${formatTime(nowTime())}`;
  const preview = `<div class="preview-box">Abhi ka time: <b>${example}</b><br>Number: <b>${formatNumber(1234567)}</b><br>Amount: <b>${formatMoney(100000)}</b> (base \u20B91,00,000)</div>`;
  return (
    field("Language", "Abhi sirf English available hai", selectInput("language", [["English", "English"], ["Hinglish", "Hinglish (coming soon)"], ["Urdu", "Urdu (coming soon)"]], 1)) +
    field("Country", "", selectInput("country", COUNTRIES)) +
    field("Time zone", "Dates aur times isi zone mein dikhenge", selectInput("timezone", TIMEZONES)) +
    field("Date format", "", seg("dateFormat", [["DD/MM/YYYY", "DD/MM/YYYY"], ["MM/DD/YYYY", "MM/DD/YYYY"], ["YYYY-MM-DD", "YYYY-MM-DD"]])) +
    field("Time format", "", seg("timeFormat", [["12", "12-hour"], ["24", "24-hour"]])) +
    field("Currency", "Dashboard ke amounts is currency mein dikhenge", seg("currency", [["INR", "INR (\u20B9)"], ["USD", "USD ($)"]])) +
    field("USD to INR rate", "Manual rate (1 USD = ? INR). Aap khud update karoge", textInput("usdRate", "88", "number")) +
    field("Number format", "", seg("numberFormat", [["indian", "Indian (12,34,567)"], ["international", "International (1,234,567)"]])) +
    field("Live preview", "", preview)
  );
}

function tabCreator() {
  const accNames = accounts.map((a) => a.name);
  if (!accNames.includes(settings.defAccount)) accNames.push(settings.defAccount);
  const chips = settings.catsAll.map((c) => `<button type="button" class="cat ${settings.categories.includes(c) ? "on" : ""}" data-action="toggle-cat" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  const catsBox = `<div class="cat-chips">${chips}</div><div class="inline"><input class="in" id="newCat" placeholder="Nayi category likho" /><button class="btn primary" data-action="add-cat">Add</button></div>`;
  const hashPreview = `<div class="preview-box" style="margin-top:8px">Preview: <b>${esc(formatHashtags(settings.categories.length ? settings.categories : ["minecraft", "gaming"]))}</b></div>`;
  return (
    field("Default platform", "Content Studio mein pehle se selected hoga", selectInput("defPlatform", PLATFORMS)) +
    field("Default account", "", selectInput("defAccount", accNames)) +
    field("Default content type", "", selectInput("defContentType", CONTENT_TYPES)) +
    field("Default content status", "", selectInput("defStatus", STATUSES)) +
    field("Default currency", "Regional wali setting se synced hai", seg("currency", [["INR", "INR (\u20B9)"], ["USD", "USD ($)"]])) +
    field("Default hashtag format", "", selectInput("hashtagFormat", [["lower", "#minecraft #gaming"], ["cap", "#Minecraft #Gaming"], ["comma", "#minecraft,#gaming"]]) + hashPreview) +
    field("Default description language", "", selectInput("descLang", ["English", "Hinglish", "Urdu", "Hindi"])) +
    field("Preferred content categories", "Jo categories use karte ho unhe select karo", catsBox)
  );
}

function renderSettings() {
  const y = window.scrollY; // scroll position yaad rakho
  const body = { general: tabGeneral, appearance: tabAppearance, profile: tabProfile, regional: tabRegional, creator: tabCreator }[settingsTab]();
  $("view-other").innerHTML = `
    <div class="page-head"><div><h1>Settings</h1><p>Har badlav turant apply aur save hota hai.</p></div></div>
    <div class="tabs">${TABS.map(([id, l]) => `<button class="tab ${id === settingsTab ? "on" : ""}" data-tab="${id}">${l}</button>`).join("")}</div>
    <div class="settings-panel">${body}</div>
    <p class="note">Settings aapke browser (LocalStorage) mein save hoti hain. Doosre browser ya device par alag hongi - cloud backup Phase 14 mein aayega.</p>
    <input type="file" id="logoFile" accept="image/*" hidden />
    <input type="file" id="photoFile" accept="image/*" hidden />`;
  window.scrollTo(0, y);
}

/* =========================================================
   8. SETTINGS - badlav handle karna
   ========================================================= */
function setSetting(key, value) {
  value = typeof value === "string" ? value.trim() : value;
  if (key === "email" && value && !/^\S+@\S+\.\S+$/.test(value)) { toast("Email sahi nahi hai"); renderSettings(); return; }
  if (key === "usdRate" && !(parseFloat(value) > 0)) { toast("Rate 0 se bada number hona chahiye"); renderSettings(); return; }
  if ((key === "siteName" || key === "displayName") && !value) { toast("Ye khaali nahi ho sakta"); renderSettings(); return; }
  settings[key] = value;
  if (saveSettings()) toast("Saved");
  applyAll();
  if (currentView === "settings") renderSettings();
}

// Image ko chhota (square) karke base64 banao, taaki storage full na ho
function readImage(file, size, type, done) {
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) { toast("Image 5MB se chhoti honi chahiye"); return; }
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = size;
      const s = Math.min(img.width, img.height);
      canvas.getContext("2d").drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
      done(canvas.toDataURL(type, 0.88));
    };
    img.onerror = () => toast("Ye image open nahi ho paayi");
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

const settingsView = $("view-other");

settingsView.addEventListener("click", (e) => {
  if (currentView !== "settings") return;

  const tab = e.target.closest("[data-tab]");
  if (tab) { settingsTab = tab.dataset.tab; renderSettings(); return; }

  // seg buttons aur color swatches
  const opt = e.target.closest(".seg button, .sw");
  if (opt) { setSetting(opt.closest("[data-key]").dataset.key, opt.dataset.value); return; }

  const btn = e.target.closest("[data-action]");
  if (!btn) return;
  const action = btn.dataset.action;

  if (action === "upload-logo") $("logoFile").click();
  if (action === "upload-photo") $("photoFile").click();
  if (action === "remove-logo") setSetting("logo", "");
  if (action === "remove-photo") setSetting("photo", "");

  if (action === "reset-appearance") {
    if (!confirm("Appearance default par reset karein?")) return;
    APPEARANCE_KEYS.forEach((k) => (settings[k] = DEFAULTS[k]));
    saveSettings(); applyAll(); renderSettings(); toast("Appearance reset ho gayi");
  }

  if (action === "toggle-cat") {
    const c = btn.dataset.cat, list = settings.categories;
    setSetting("categories", list.includes(c) ? list.filter((x) => x !== c) : [...list, c]);
  }
  if (action === "add-cat") {
    const name = $("newCat").value.trim();
    if (!name) { toast("Category ka naam likho"); return; }
    if (settings.catsAll.some((c) => c.toLowerCase() === name.toLowerCase())) { toast("Ye category pehle se hai"); return; }
    settings.catsAll = [...settings.catsAll, name];
    setSetting("categories", [...settings.categories, name]);
  }
});

// Input / select / textarea (change event: jab user field chhodta hai ya Enter dabata hai)
settingsView.addEventListener("change", (e) => {
  const t = e.target;
  if (t.id === "logoFile") { readImage(t.files[0], 128, "image/png", (data) => setSetting("logo", data)); return; }
  if (t.id === "photoFile") { readImage(t.files[0], 160, "image/jpeg", (data) => setSetting("photo", data)); return; }
  if (t.dataset && t.dataset.key && !t.closest(".seg")) setSetting(t.dataset.key, t.value);
});

/* =========================================================
   9. NAVIGATION + EVENTS
   ========================================================= */
let currentView = "dashboard";

function showView(id) {
  const s = sections.find((x) => x.id === id) || sections[0];
  currentView = s.id;
  renderNav(s.id);
  const isDash = s.id === "dashboard";
  $("view-dashboard").hidden = !isDash;
  $("view-other").hidden = isDash;

  if (s.id === "settings") renderSettings();
  else if (!isDash) {
    $("view-other").innerHTML = `<div class="page-head"><div><h1>${s.label}</h1></div></div>
      <div class="soon"><h2>Coming in Phase ${s.phase}</h2><p>Ye section hum aage ke phase mein step by step banayenge.</p></div>`;
  }
  applyBranding(); // browser tab title update
  $("app").classList.remove("mobile-open");
}

$("nav").addEventListener("click", (e) => {
  const btn = e.target.closest(".nav-item");
  if (btn) showView(btn.dataset.id);
});

// Task par click: tick/untick, ya X button se delete
$("tasks").addEventListener("click", (e) => {
  const row = e.target.closest(".task");
  if (!row) return;
  const id = Number(row.dataset.id);

  if (e.target.closest(".task-del")) {
    tasks = tasks.filter((t) => t.id !== id);
  } else {
    const task = tasks.find((t) => t.id === id);
    task.done = !task.done;
  }
  saveTasks();
  renderDashboard();
});

// Naya task: Enter dabane par form submit hota hai
$("taskForm").addEventListener("submit", (e) => {
  e.preventDefault(); // page reload na ho
  const input = $("taskInput");
  const text = input.value.trim();
  if (!text) return; // khaali text add nahi hoga

  const nextId = tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
  tasks.push({ id: nextId, text: text, done: false });
  saveTasks();

  input.value = "";       // box saaf
  query = "";             // search filter hatao, taaki naya task dikhe
  $("searchInput").value = "";
  renderDashboard();
  input.focus();          // seedha agla task likh sakte ho
});

$("searchInput").addEventListener("input", (e) => {
  query = e.target.value.trim().toLowerCase();
  if (currentView !== "dashboard") showView("dashboard");
  renderDashboard();
});

// Menu button: desktop par collapse/expand (aur setting mein save), mobile par slide-in
$("menuBtn").addEventListener("click", () => {
  if (window.innerWidth <= 760) { $("app").classList.toggle("mobile-open"); return; }
  settings.sidebar = settings.sidebar === "collapsed" ? "expanded" : "collapsed";
  saveSettings(); applyAppearance();
  if (currentView === "settings") renderSettings();
});
$("overlay").addEventListener("click", () => $("app").classList.remove("mobile-open"));

// Top bar theme button: dark <-> light
$("themeBtn").addEventListener("click", () => {
  const isDark = document.documentElement.dataset.theme === "dark";
  setSetting("theme", isDark ? "light" : "dark");
});
// System theme badle to follow karo
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
  if (settings.theme === "system") applyTheme();
});

$("bellBtn").addEventListener("click", (e) => {
  e.stopPropagation();
  $("notifBox").hidden = !$("notifBox").hidden;
  $("bellDot").style.display = "none";
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".dropdown-wrap")) $("notifBox").hidden = true;
});

/* =========================================================
   10. START
   ========================================================= */
function init() {
  $("menuBtn").innerHTML = icon("menu");
  $("searchIcon").innerHTML = icon("search");
  $("bellBtn").insertAdjacentHTML("afterbegin", icon("bell"));
  $("notifBox").innerHTML = notifications.map((n) => `<div class="notif"><div>${n.text}</div><small>${n.when}</small></div>`).join("");

  const start = sections.some((s) => s.id === settings.landing) ? settings.landing : "dashboard";
  showView(start);
  applyAll();
}
init();
