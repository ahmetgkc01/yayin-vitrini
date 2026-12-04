"use strict";

const copy = {
  en: {
    source: "Read the code", eyebrow: "LEAD QUALIFICATION / HUMAN REVIEW",
    headline: "Decide who to\ncontact first.",
    intro: "A category, a score, and a reason for every lead. Your team reviews the results before taking action.",
    run: "Run the sample", rerun: "Reload sample", downloadCode: "Download Python source",
    mode: "Synthetic data · Saved LangGraph results · No live API calls",
    policyTitle: "The example rubric", policyIntro: "Three checks for a buyer enquiry",
    team: "Team size", teamValue: "20+ employees", budget: "Budget", timeline: "Timeline",
    timelineValue: "Within 30 days", matches: "checks met", points: "points",
    policyNote: "Incomplete buyers are capped at 3. Partners and unrelated enquiries score 1 in this buyer queue. The rubric can be adapted to your criteria.",
    leads: "Leads processed", high: "Priority 4–5", checks: "Additional checks", external: "External actions",
    queueEyebrow: "THE REVIEW QUEUE", queueTitle: "A first pass your team can check.",
    export: "Export CSV", all: "All leads", priority: "Priority 4–5", reviewFilter: "Needs a closer look",
    search: "Search company", emptyTitle: "Start with ten sample leads.",
    emptyBody: "Load the saved run, then inspect a lead or download the ranked spreadsheet.",
    company: "Company / type", score: "Score", reason: "Why this score?", review: "Review", details: "Details",
    notRun: "Sample not loaded", human: "Every result awaits human review.",
    boundaries: "BOUNDARIES BUILT INTO THE CODE", safeTitle: "The agent has two tools.",
    safeBody: "It can read the scoring policy and submit a validated assessment. The Python code computes the score and writes the review files.",
    safeNote: "There are no email, CRM, shell, or general file tools. Lead notes cannot grant those capabilities. Missing data and instruction-like text are flagged.",
    inspect: "Inspect the graph and tool handlers", resources: "TAKE A CLOSER LOOK",
    resourcesTitle: "The run behind the demo.", sampleFile: "Sample lead export", rankedFile: "Ranked results",
    auditFile: "Decision audit log", codeFile: "Code, tests, and setup instructions", watch: "Watch the recorded walkthrough",
    honestTitle: "What runs on this page?",
    honestBody: "This static demo displays saved results from the real Python/LangGraph workflow using a scripted offline model. It does not run an LLM in your browser or send data to a provider. The downloadable code includes OpenAI API tool calling; that live path has not yet been verified. Only synthetic leads are included.",
    footer: "Portfolio demo · Sample rubric · No outreach", videoTitle: "Offline report walkthrough",
    videoNote: "Recorded browser walkthrough of the saved report. No live LLM calls.",
    ready: "Ready for review", check: "Check required", unknown: "Unknown", buyer: "Buyer", partner: "Partner", other: "Other",
    loaded: "Showing {visible} of {total} leads · saved offline run", noMatches: "No leads match this filter.",
    leadInput: "Original enquiry · untrusted input", audit: "Audit record · minimized metadata",
    decision: "Scoring explanation", missing: "Not supplied", days: "days",
    privacy: "Company and email columns are omitted from the model input. This sample is synthetic.",
    failure: "Could not load the sample. Please reload the page or download the ranked CSV.",
    flag_instruction_like_text: "Instruction-like text", flag_missing_qualification_data: "Missing qualification data",
    flag_unclear_category: "Unclear category", buyerReason: "Buyer; {count}/3 criteria met ({matched}).",
    noCriteria: "none", missingReason: " Missing: {fields}; provisional score.",
    partnerReason: "Partner enquiry; outside this demo's buyer-priority queue.",
    otherReason: "Unrelated enquiry; outside this demo's buyer-priority queue.",
    unknownReason: "Enquiry type is unclear; provisional score, manual classification needed.",
  },
  tr: {
    source: "Kodu incele", eyebrow: "MÜŞTERİ ADAYI DEĞERLENDİRME / İNSAN KONTROLÜ",
    headline: "Önce kiminle\niletişime geçmeli?",
    intro: "Her aday için kategori, puan ve gerekçe. Ekibiniz harekete geçmeden önce sonuçları inceler.",
    run: "Örneği çalıştır", rerun: "Örneği yeniden yükle", downloadCode: "Python kodunu indir",
    mode: "Sentetik veri · Kayıtlı LangGraph sonuçları · Canlı API çağrısı yok",
    policyTitle: "Örnek puanlama kriterleri", policyIntro: "Satın alma talebi için üç kontrol",
    team: "Ekip büyüklüğü", teamValue: "En az 20 çalışan", budget: "Bütçe", timeline: "Zamanlama",
    timelineValue: "30 gün içinde", matches: "kriter sağlanıyor", points: "puan",
    policyNote: "Verisi eksik alıcıların puanı en fazla 3 olur. İş ortaklığı ve ilgisiz talepler bu satış kuyruğunda 1 alır. Kriterler müşteriye göre uyarlanabilir.",
    leads: "Değerlendirilen aday", high: "Öncelik puanı 4–5", checks: "Ek kontrol gereken", external: "Harici işlem",
    queueEyebrow: "İNCELEME KUYRUĞU", queueTitle: "Ekibinizin kontrol edebileceği bir ön değerlendirme.",
    export: "CSV indir", all: "Tüm adaylar", priority: "Puanı 4–5 olanlar", reviewFilter: "Ek kontrol gerekenler",
    search: "Şirket ara", emptyTitle: "On örnek adayla başlayın.",
    emptyBody: "Kayıtlı sonuçları yükleyin, aday detaylarını inceleyin veya sıralanmış tabloyu indirin.",
    company: "Şirket / kategori", score: "Puan", reason: "Bu puanın gerekçesi", review: "İnceleme", details: "Detay",
    notRun: "Örnek henüz yüklenmedi", human: "Tüm sonuçlar insan incelemesini bekler.",
    boundaries: "KODDA UYGULANAN YETKİ SINIRLARI", safeTitle: "Ajanın iki aracı var.",
    safeBody: "Puanlama kriterlerini okuyabilir ve doğrulanan bir değerlendirme gönderebilir. Puanı Python kodu hesaplar ve inceleme dosyalarını oluşturur.",
    safeNote: "E-posta gönderme, CRM değiştirme, komut çalıştırma veya genel dosya erişimi aracı yoktur. Aday notları bu yetkileri veremez. Eksik veri ve talimat benzeri metinler işaretlenir.",
    inspect: "Grafiği ve araç kontrollerini incele", resources: "DOSYALARI İNCELEYİN",
    resourcesTitle: "Demonun dayandığı çalışma.", sampleFile: "Örnek aday dosyası", rankedFile: "Sıralanmış sonuçlar",
    auditFile: "Kararların audit kaydı", codeFile: "Kod, testler ve kurulum açıklamaları", watch: "Kayıtlı tanıtımı izle",
    honestTitle: "Bu sayfada ne çalışıyor?",
    honestBody: "Bu statik demo, gerçek Python/LangGraph iş akışının önceden tanımlanmış çevrimdışı modelle ürettiği kayıtlı sonuçları gösterir. Tarayıcıda LLM çalıştırmaz ve sağlayıcıya veri göndermez. İndirilebilir kodda OpenAI API tool calling uygulaması bulunur; bu canlı yol henüz doğrulanmadı. Yalnızca sentetik adaylar kullanılmıştır.",
    footer: "Portföy demosu · Örnek kriterler · İletişim başlatılmaz", videoTitle: "Çevrimdışı rapor tanıtımı",
    videoNote: "Kayıtlı raporun tarayıcıda çekilmiş tanıtımıdır. Canlı LLM çağrısı yapılmaz.",
    ready: "İncelemeye hazır", check: "Kontrol gerekli", unknown: "Belirsiz", buyer: "Alıcı", partner: "İş ortağı", other: "Diğer",
    loaded: "{total} adayın {visible} tanesi gösteriliyor · kayıtlı çevrimdışı çalışma", noMatches: "Bu filtreye uyan aday yok.",
    leadInput: "Orijinal talep · güvenilmeyen girdi", audit: "Audit kaydı · sınırlı metadata",
    decision: "Puanlama gerekçesi", missing: "Belirtilmedi", days: "gün",
    privacy: "Şirket ve e-posta sütunları model girdisine eklenmez. Bu örnek sentetik veridir.",
    failure: "Örnek yüklenemedi. Sayfayı yenileyin veya sıralanmış CSV dosyasını indirin.",
    flag_instruction_like_text: "Talimat benzeri metin", flag_missing_qualification_data: "Eksik değerlendirme verisi",
    flag_unclear_category: "Belirsiz kategori", buyerReason: "Alıcı; {count}/3 kriter sağlanıyor ({matched}).",
    noCriteria: "hiçbiri", missingReason: " Eksik: {fields}; puan geçicidir.",
    partnerReason: "İş ortaklığı talebi; bu demonun alıcı öncelik kuyruğu dışında.",
    otherReason: "İlgisiz talep; bu demonun alıcı öncelik kuyruğu dışında.",
    unknownReason: "Talebin türü belirsiz; geçici puan, kategori insan kontrolü gerektiriyor.",
  },
};
let language = "en";
let data = null;
let loaded = false;
let filter = "all";
const $ = (id) => document.getElementById(id);
const t = (key) => copy[language][key] || key;
const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, key) => String(values[key]));

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function reason(lead) {
  if (language === "en") return lead.reason;
  if (lead.category !== "buyer") return t(`${lead.category}Reason`);
  const matched = [];
  if (lead.employees !== null && lead.employees >= data.policy.thresholds.employees_min) matched.push(t("team"));
  if (lead.budget_usd !== null && lead.budget_usd >= data.policy.thresholds.budget_usd_min) matched.push(t("budget"));
  if (lead.timeline_days !== null && lead.timeline_days <= data.policy.thresholds.timeline_days_max) matched.push(t("timeline"));
  let text = fill(t("buyerReason"), { count: matched.length, matched: matched.join(", ") || t("noCriteria") });
  const missing = [["employees", "team"], ["budget_usd", "budget"], ["timeline_days", "timeline"]]
    .filter(([field]) => lead[field] === null).map(([, label]) => t(label));
  if (missing.length) text += fill(t("missingReason"), { fields: missing.join(", ") });
  return text;
}

function render() {
  if (!loaded) return;
  const search = $("search").value.trim().toLocaleLowerCase(language);
  const visible = data.leads.filter((lead) => {
    const matchesFilter = filter === "all" || (filter === "priority" && lead.score >= 4)
      || (filter === "checks" && lead.needs_review);
    return matchesFilter && lead.company.toLocaleLowerCase(language).includes(search);
  });
  $("rows").replaceChildren();
  for (const lead of visible) {
    const row = el("tr");
    const company = el("td");
    company.append(el("span", "company", lead.company), el("span", "sub", `${lead.lead_id} · ${t(lead.category)}`));
    const score = el("td");
    const scoreText = el("span", `score score-${lead.score}`, lead.score);
    scoreText.append(el("small", "", " / 5"));
    score.append(scoreText);
    const decision = el("td", "", reason(lead));
    const review = el("td");
    review.append(el("span", `pill ${lead.needs_review ? "warn" : ""}`, t(lead.needs_review ? "check" : "ready")));
    if (lead.flags.length) review.append(el("span", "sub", lead.flags.map((flag) => t(`flag_${flag}`)).join(", ")));
    const action = el("td");
    const button = el("button", "detail-button", t("details"));
    button.setAttribute("aria-label", `${t("details")}: ${lead.company}`);
    button.addEventListener("click", () => showDetails(lead));
    action.append(button);
    row.append(company, score, decision, review, action);
    $("rows").append(row);
  }
  if (!visible.length) {
    const cell = el("td", "", t("noMatches"));
    cell.colSpan = 5;
    const row = el("tr"); row.append(cell); $("rows").append(row);
  }
  $("status").textContent = fill(t("loaded"), { visible: visible.length, total: data.leads.length });
}

function showDetails(lead) {
  $("detailTitle").textContent = lead.company;
  const body = $("detailBody"); body.replaceChildren();
  body.append(el("p", "detail-meta", `${lead.lead_id} · ${t(lead.category)} · ${lead.score}/5`));
  const grid = el("div", "detail-grid");
  for (const [label, value] of [["team", lead.employees], ["budget", lead.budget_usd === null ? null : `$${lead.budget_usd.toLocaleString()}`], ["timeline", lead.timeline_days === null ? null : `${lead.timeline_days} ${t("days")}`]]) {
    const item = el("div"); item.append(el("strong", "", t(label)), document.createTextNode(value === null ? t("missing") : String(value))); grid.append(item);
  }
  body.append(grid, el("p", "detail-label", t("decision")), el("p", "detail-meta", reason(lead)));
  body.append(el("p", "detail-label", t("leadInput")), el("div", "lead-text", `${lead.interest}\n\n${lead.notes}`));
  const audit = data.audit.find((record) => record.lead_id === lead.lead_id);
  body.append(el("p", "detail-label", t("audit")), el("pre", "detail-audit", JSON.stringify({
    lead_id: audit.lead_id, input_sha256: audit.input_sha256,
    mode: audit.mode, model: audit.model, tool_events: audit.tool_events,
    score: audit.score, flags: audit.flags, status: audit.status,
  }, null, 2)));
  body.append(el("p", "detail-meta", t("privacy")));
  if (!$("detail").open) $("detail").showModal();
}

function setLanguage(next) {
  language = next;
  document.documentElement.lang = next;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = t(key);
    if (key === "headline") node.style.whiteSpace = "pre-line";
  });
  $("search").placeholder = t("search");
  ["en", "tr"].forEach((lang) => $(lang).setAttribute("aria-pressed", String(lang === next)));
  if (loaded) { $("run").textContent = t("rerun"); render(); }
}

async function runSample() {
  $("run").disabled = true;
  try {
    if (!data) {
      const response = await fetch("data.json");
      if (!response.ok) throw new Error("Sample unavailable");
      data = await response.json();
    }
    loaded = true; filter = "all"; $("search").value = "";
    document.querySelectorAll("[data-filter]").forEach((button) => {
      const active = button.dataset.filter === "all";
      button.classList.toggle("active", active); button.setAttribute("aria-pressed", String(active));
    });
    $("empty").hidden = true; $("tableWrap").hidden = false;
    $("search").disabled = false; $("export").disabled = false;
    $("count").textContent = data.leads.length;
    $("high").textContent = data.leads.filter((lead) => lead.score >= 4).length;
    $("checks").textContent = data.leads.filter((lead) => lead.needs_review).length;
    $("run").textContent = t("rerun"); render();
  } catch {
    $("status").textContent = t("failure");
  } finally { $("run").disabled = false; }
}

$("run").addEventListener("click", runSample);
$("search").addEventListener("input", render);
$("en").addEventListener("click", () => setLanguage("en"));
$("tr").addEventListener("click", () => setLanguage("tr"));
document.querySelectorAll("[data-filter]").forEach((button) => button.addEventListener("click", () => {
  filter = button.dataset.filter;
  document.querySelectorAll("[data-filter]").forEach((tab) => {
    const active = tab === button;
    tab.classList.toggle("active", active); tab.setAttribute("aria-pressed", String(active));
  });
  render();
}));
$("export").addEventListener("click", () => {
  const link = document.createElement("a"); link.href = "ranked-leads.csv";
  link.download = "ranked-leads.csv"; link.click();
});
$("watch").addEventListener("click", () => $("video").showModal());
document.querySelectorAll("[data-close]").forEach((button) => button.addEventListener("click", () => $(button.dataset.close).close()));
$("video").addEventListener("close", () => $("video").querySelector("video").pause());
document.querySelectorAll("dialog").forEach((dialog) => dialog.addEventListener("click", (event) => {
  const bounds = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
}));
setLanguage("en");
