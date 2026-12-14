"use strict";
let language = new URLSearchParams(location.search).get('lang') === 'tr' ? 'tr' : 'en';
const text = {
en: {
 title: 'Claude Code × Codex · Quality and cost', language: 'Türkçe',
 eyebrow: 'CLAUDE CODE × CODEX / A QUICK WAY TO READ THE COMPARISON',
 headline: 'When results are close,<br><em>what justifies the extra cost?</em>',
 intro: 'Claude Code and Codex can both inspect a repo, edit code and run checks. More token spend alone is not a reason to prefer either one.',
 flow: 'repo → edit → test',
 firstLabel: '01 / READ THE COST', firstTitle: 'Model price is only part of the bill.',
 firstText: 'Read input and output rates alongside total token use. More context, longer answers and repeated attempts can raise the cost without improving the final result.',
 firstFooter: '<strong>Compare:</strong> total spend for the same task and an acceptable result.',
 headers: 'English headings: Model · Provider · Input / output ($ per 1M tokens) · 2,500 cases · Relative to Opus.',
 secondLabel: '02 / READ THE RESULT', secondTitle: 'A leaderboard is not your project.',
 secondText: 'Benchmark scores reflect a particular set of tasks and test conditions. A small score difference does not, by itself, justify a much higher token bill.',
 secondFooter: '<strong>Ask:</strong> does the extra spend buy fewer errors, less repair work or a result you actually need?',
 conclusionLabel: 'THE DECISION',
 conclusion: 'For comparable, acceptable results, favor the lower total cost. Pay more when a clear improvement in quality or saved work justifies it.',
 context: 'The images illustrate model pricing and benchmark results; they are not a direct Claude Code–Codex test. The supplied prices and 2,500-case estimates are unverified snapshots with unspecified token assumptions.',
 foot: 'Ahmet Gökçe · Visual comparison · No model runs', source: 'Benchmark source ↗',
 image1: 'Supplied model pricing screenshot, with providers, input and output rates and an Opus comparison.',
 image2: 'The benchmark article shown in the second reference, including its cost-performance chart and leaderboard.'
},
tr: {
 title: 'Claude Code × Codex · Kalite ve maliyet', language: 'English',
 eyebrow: 'CLAUDE CODE × CODEX / KARŞILAŞTIRMAYA KISA BİR BAKIŞ',
 headline: 'Sonuçlar yakınsa,<br><em>ek maliyet ne kazandırıyor?</em>',
 intro: 'Claude Code ve Codex repoyu inceleyebilir, kod değiştirebilir ve kontrolleri çalıştırabilir. Sırf daha çok token harcıyor diye bir araç daha iyi sayılmaz.',
 flow: 'repo → düzenleme → test',
 firstLabel: '01 / MALİYETİ OKU', firstTitle: 'Model fiyatı, faturanın yalnızca bir parçası.',
 firstText: 'Girdi ve çıktı fiyatlarına toplam token kullanımıyla birlikte bak. Daha fazla bağlam, uzun yanıtlar ve tekrarlı denemeler sonucu iyileştirmeden maliyeti artırabilir.',
 firstFooter: '<strong>Karşılaştır:</strong> aynı görevde kabul edilebilir sonuca ulaşmanın toplam maliyeti.',
 headers: 'İngilizce başlıklar: Model · Provider · Input / output ($ per 1M tokens) · 2,500 cases · Relative to Opus.',
 secondLabel: '02 / SONUCU OKU', secondTitle: 'Bir sıralama, senin projen değildir.',
 secondText: 'Benchmark puanları belirli görevleri ve test koşullarını yansıtır. Küçük bir puan farkı, tek başına çok daha yüksek token maliyetini haklı çıkarmaz.',
 secondFooter: '<strong>Sor:</strong> ek harcama daha az hata, daha az düzeltme işi veya gerçekten ihtiyaç duyduğun bir sonuç sağlıyor mu?',
 conclusionLabel: 'TERCİH',
 conclusion: 'Sonuçlar yakın ve kabul edilebilirse toplam maliyeti düşük olanı tercih et. Daha fazla ödeme, kaliteyi veya iş yükünü somut biçimde iyileştirdiğinde anlamlıdır.',
 context: 'Görseller model fiyatlarını ve benchmark sonuçlarını anlatır; doğrudan Claude Code–Codex testi değildir. Verilen fiyatlar ve 2.500 vaka tahminleri, token varsayımları belirtilmemiş ve doğrulanmamış kaynak görüntüleridir.',
 foot: 'Ahmet Gökçe · Görsel karşılaştırma · Model çalıştırılmaz', source: 'Benchmark kaynağı ↗',
 image1: 'Verilen model fiyat tablosu: sağlayıcılar, girdi ve çıktı fiyatları, Opus karşılaştırması.',
 image2: 'İkinci referansta gösterilen benchmark makalesinin maliyet-performans grafiği ve sıralaması.'
}
};
function render() {
 const d=text[language]; document.documentElement.lang=language; document.title=d.title;
 document.getElementById('app').innerHTML=`
 <header><div class="brand">Claude Code <span>×</span> Codex</div><button id="language" type="button" aria-label="${d.language}">${d.language} ↗</button></header>
 <section class="intro"><p class="eyebrow">${d.eyebrow}</p><h1>${d.headline}</h1><p>${d.intro}</p></section>
 <div class="workflow"><span><b>Claude Code</b> ${d.flow}</span><span><b>Codex</b> ${d.flow}</span></div>
 <section class="visuals" aria-label="${language==='en'?'Two reference visuals':'İki referans görsel'}">
 <article class="card"><div class="card-top"><p class="number">${d.firstLabel}</p><h2>${d.firstTitle}</h2><p class="explanation">${d.firstText}</p></div><div class="image-frame"><img src="assets/model-cost-reference.png" alt="${d.image1}"></div><div class="card-bottom"><p>${d.firstFooter}</p><p class="translation">${d.headers}</p></div></article>
 <article class="card"><div class="card-top"><p class="number">${d.secondLabel}</p><h2>${d.secondTitle}</h2><p class="explanation">${d.secondText}</p></div><div class="image-frame"><img src="assets/benchmark-reference.png" alt="${d.image2}"></div><div class="card-bottom"><p>${d.secondFooter}</p></div></article>
 </section><aside class="takeaway"><span class="label">${d.conclusionLabel}</span><p>${d.conclusion}</p></aside><p class="context">${d.context}</p>
 <footer><span>${d.foot}</span><div class="links"><a href="https://danluu.com/exercise-7/" target="_blank" rel="noopener noreferrer">${d.source}</a></div></footer>`;
 document.getElementById('language').onclick=()=>{language=language==='en'?'tr':'en'; const url=new URL(location.href);url.searchParams.set('lang',language);history.replaceState(null,'',url);render()};
}
render();
