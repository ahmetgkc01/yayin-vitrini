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

Object.assign(text.en, {
 eyebrow:'CLAUDE CODE × CODEX / CHOOSING FOR THE PROJECT',
 headline:'Which model fits<br><em>the work you need to do?</em>',
 intro:'I have already researched model pricing, benchmark limitations and cost–accuracy tradeoffs. These references show why the right choice depends on the project—not just the highest score.',
 research:'FROM MY EARLIER RESEARCH', researchTitle:'The same study. Very different tradeoffs.',
 researchNote:'The supplied figure reports 98.28% for GLM 5.3 Flash and 100% for Opus 5.5, alongside a roughly 61× cost difference. That extra accuracy needs to matter for your task.',
 metric1:'reported cost multiple', metric2:'percentage-point accuracy gap', metric3:'longer runtime for DeepSeek',
 metricNote:'DeepSeek V4.1 Flash: 99.75% reported accuracy, but 314 vs 111 minutes for GLM 5.3 Flash.',
 studyContext:'Figures are specific to the supplied study. Its labels mix measured and estimated costs; the dataset and definition of accuracy were not supplied. They do not establish a universal winner.',
 projectTitle:'Start with the project, then choose the tradeoff.',
 projectIntro:'Candidates below come from the research references. Validate them on your own tasks before choosing.',
 projects:[
  ['Frequent, time-sensitive automation','Explore a low-cost, fast baseline.','GLM 5.3 Flash is the low-cost baseline in this study. Check that its error rate is acceptable for your workflow.'],
  ['Accuracy-sensitive batch processing','Ask whether fewer errors justify extra time.','DeepSeek V4.1 Flash reports higher accuracy here, with a 2.8× runtime penalty. This may fit a batch job better than an instant response.'],
  ['Complex software development','Compare the coding workflow and the chosen model.','Evaluate Claude Code and Codex on your repo: correct changes, tests and review effort. These screenshots do not determine which coding agent wins.']
 ],
 galleryTitle:'The research behind the question.', enlarge:'Click to enlarge',
 zoom:'Image viewer', close:'Close', zoomIn:'Zoom in', zoomOut:'Zoom out', fit:'Fit', original:'Open full image ↗',
 redraw:'Redrawn from the supplied research screenshot; numbers and measured/estimated labels retained.',
 photo:'Supplied research screenshot.',
 conclusion:'Choose the model that meets the project’s quality and response-time needs at a reasonable total cost. Pay more when the improvement is useful.'
});
Object.assign(text.tr, {
 eyebrow:'CLAUDE CODE × CODEX / PROJEYE GÖRE SEÇİM',
 headline:'Hangi model,<br><em>hangi işe daha uygun?</em>',
 intro:'Model fiyatları, benchmark sınırları ve maliyet–doğruluk dengesi üzerine daha önce araştırma yaptım. Bu referanslar, seçimin neden yalnızca en yüksek puana değil projeye bağlı olduğunu gösteriyor.',
 research:'ÖNCEKİ ARAŞTIRMALARIMDAN', researchTitle:'Aynı çalışma. Farklı ödünleşimler.',
 researchNote:'Verilen grafik GLM 5.3 Flash için %98,28, Opus 5.5 için %100 doğruluk ve yaklaşık 61 kat maliyet farkı bildiriyor. Ek doğruluğun senin işinde karşılığı olmalı.',
 metric1:'bildirilen maliyet katı', metric2:'yüzde puan doğruluk farkı', metric3:'DeepSeek için daha uzun süre',
 metricNote:'DeepSeek V4.1 Flash: bildirilen doğruluk %99,75; ancak GLM 5.3 Flash’a göre süre 314 / 111 dakika.',
 studyContext:'Rakamlar verilen çalışmaya özgüdür. Kaynak, ölçülmüş ve tahmini maliyet etiketlerini birlikte kullanıyor; veri seti ve doğruluğun tanımı paylaşılmadı. Genel bir kazanan göstermez.',
 projectTitle:'Önce proje, sonra ödünleşim.',
 projectIntro:'Aşağıdaki adaylar araştırma referanslarından geliyor. Seçmeden önce kendi görevlerinde doğrula.',
 projects:[
  ['Sık çalışan, hızlı yanıt isteyen otomasyon','Düşük maliyetli ve hızlı bir başlangıç adayını incele.','GLM 5.3 Flash bu çalışmanın düşük maliyetli referansı. Hata oranının senin iş akışın için kabul edilebilir olup olmadığını kontrol et.'],
  ['Doğruluğa duyarlı toplu işleme','Daha az hatanın ek süreye değip değmediğine bak.','DeepSeek V4.1 Flash burada daha yüksek doğruluk bildiriyor; süre ise 2,8 kat uzun. Anlık yanıttan çok toplu işleme için değerlendirilebilir.'],
  ['Karmaşık yazılım geliştirme','Kodlama akışını ve seçilen modeli birlikte karşılaştır.','Claude Code ve Codex’i kendi reponda değerlendir: doğru değişiklik, test ve inceleme emeği. Bu görseller hangi kodlama ajanının kazandığını belirlemiyor.']
 ],
 galleryTitle:'Sorunun arkasındaki araştırma.', enlarge:'Büyütmek için tıkla',
 zoom:'Görsel inceleme', close:'Kapat', zoomIn:'Yakınlaştır', zoomOut:'Uzaklaştır', fit:'Sığdır', original:'Tam boy aç ↗',
 redraw:'Verilen araştırma görselinden yeniden çizildi; rakamlar ve ölçüm/tahmin etiketleri korundu.',
 photo:'Verilen araştırma görseli.',
 conclusion:'Projenin kalite ve yanıt süresi ihtiyacını makul toplam maliyetle karşılayan modeli seç. Daha fazla ödeme, işe yarayan bir iyileşme sağladığında anlamlıdır.'
});
let lastTrigger, scale=1;
text.en.headers='English translation of the supplied table; figures retained as provided.';text.tr.headers='Verilen tablonun İngilizce çevirisi; sayısal değerler korundu.';
function render(){
 const d=text[language];document.documentElement.lang=language;document.title=d.title;
 const researchImage='assets/cost-accuracy-redraw.svg';
 document.getElementById('app').innerHTML=`
 <header><div class="brand">Claude Code <span>×</span> Codex</div><button id="language" type="button">${d.language} ↗</button></header>
 <section class="intro"><p class="eyebrow">${d.eyebrow}</p><h1>${d.headline}</h1><p>${d.intro}</p></section>
 <section class="featured"><div><p class="number">${d.research}</p><h2>${d.researchTitle}</h2><button class="zoom-trigger featured-image" data-image="${researchImage}" data-title="Model comparison: cost and accuracy" aria-label="${d.enlarge}: cost and accuracy"><img src="${researchImage}" alt="Research chart comparing model cost, reported accuracy and runtime"><span>${d.enlarge} ⤢</span></button><p class="source-note">${d.redraw}</p></div>
 <aside class="research-summary"><p>${d.researchNote}</p><div class="research-metrics"><div><strong>61×</strong><span>${d.metric1}</span></div><div><strong>1.72</strong><span>${d.metric2}</span></div><div><strong>2.8×</strong><span>${d.metric3}</span></div></div><p class="runtime">${d.metricNote}</p><p class="source-note">${d.studyContext}</p></aside></section>
 <section class="project-section"><h2>${d.projectTitle}</h2><p class="section-note">${d.projectIntro}</p><div class="project-grid">${d.projects.map((p,i)=>`<article><p class="number">0${i+1}</p><h3>${p[0]}</h3><p class="project-choice">${p[1]}</p><p>${p[2]}</p></article>`).join('')}</div></section>
 <section class="reference-section"><h2>${d.galleryTitle}</h2><div class="visuals"><article class="card"><div class="card-top"><p class="number">${d.firstLabel}</p><h2>${d.firstTitle}</h2><p class="explanation">${d.firstText}</p></div><button class="zoom-trigger image-frame" data-image="assets/model-cost-reference-en.svg" data-title="Model pricing" aria-label="${d.enlarge}: model pricing"><img src="assets/model-cost-reference-en.svg" alt="${d.image1}"><span>${d.enlarge} ⤢</span></button><div class="card-bottom"><p>${d.firstFooter}</p><p class="translation">${d.headers}</p></div></article>
 <article class="card"><div class="card-top"><p class="number">${d.secondLabel}</p><h2>${d.secondTitle}</h2><p class="explanation">${d.secondText}</p></div><button class="zoom-trigger image-frame" data-image="assets/benchmark-reference.png" data-title="Benchmark reference" aria-label="${d.enlarge}: benchmark"><img src="assets/benchmark-reference.png" alt="${d.image2}"><span>${d.enlarge} ⤢</span></button><div class="card-bottom"><p>${d.secondFooter}</p></div></article></div></section>
 <aside class="takeaway"><span class="label">${d.conclusionLabel}</span><p>${d.conclusion}</p></aside><p class="context">${d.context}</p><footer><span>${d.foot}</span><div class="links"><a href="https://danluu.com/exercise-7/" target="_blank" rel="noopener noreferrer">${d.source}</a></div></footer>
 <dialog id="viewer" aria-labelledby="viewerTitle"><div class="viewer-shell"><div class="viewer-toolbar"><strong id="viewerTitle"></strong><div class="viewer-controls"><button id="zoomOut" aria-label="${d.zoomOut}">−</button><output id="zoomLevel"></output><button id="zoomIn" aria-label="${d.zoomIn}">+</button><button id="fit">${d.fit}</button><a id="original" target="_blank" rel="noopener noreferrer">${d.original}</a><button id="closeViewer">${d.close} ×</button></div></div><div id="imageViewport"><img id="viewerImage" alt=""></div></div></dialog>`;
 document.getElementById('language').onclick=()=>{language=language==='en'?'tr':'en';const u=new URL(location.href);u.searchParams.set('lang',language);history.replaceState(null,'',u);render()};
 const dialog=document.getElementById('viewer'),img=document.getElementById('viewerImage'),viewport=document.getElementById('imageViewport');
 function updateScale(){img.style.width=Math.round(img.naturalWidth*scale)+'px';document.getElementById('zoomLevel').textContent=Math.round(scale*100)+'%'}
 function fit(){scale=Math.min((viewport.clientWidth-32)/img.naturalWidth,(viewport.clientHeight-32)/img.naturalHeight,1);updateScale();viewport.scrollTo(0,0)}
 function resize(factor){scale=Math.min(5,Math.max(.1,scale*factor));updateScale()}
 document.querySelectorAll('[data-image]').forEach(button=>button.onclick=()=>{lastTrigger=button;document.getElementById('viewerTitle').textContent=button.dataset.title;document.getElementById('original').href=button.dataset.image;img.alt=button.querySelector('img').alt;img.onload=fit;img.src=button.dataset.image;dialog.showModal();document.body.style.overflow='hidden';if(img.complete&&img.naturalWidth)fit()});
 document.getElementById('zoomIn').onclick=()=>resize(1.35);document.getElementById('zoomOut').onclick=()=>resize(1/1.35);document.getElementById('fit').onclick=fit;document.getElementById('closeViewer').onclick=()=>dialog.close();
 dialog.addEventListener('close',()=>{document.body.style.overflow='';lastTrigger?.focus({preventScroll:true})});dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 dialog.addEventListener('keydown',e=>{if(e.key==='+'||e.key==='='){e.preventDefault();resize(1.35)}if(e.key==='-'){e.preventDefault();resize(1/1.35)}if(e.key==='0'){e.preventDefault();fit()}});
}
render();
