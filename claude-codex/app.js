"use strict";

const COPY = {
  en: {
    skip: "Skip to content", navCompare: "Compare", navTrial: "Try a task",
    eyebrow: "CLAUDE CODE × CODEX · A CONSULTATION DEMO",
    heroLine1: "Same project.", heroLine2: "A better way to choose.",
    heroIntro: "Start with the work you need to finish. Compare the workflows, try one shared brief, then judge the code you actually get.",
    heroCta: "Find your starting point", heroSecondary: "The 30-minute plan",
    demoNote: "Interactive guide, not a live benchmark. This page does not run either coding agent.",
    sessionLabel: "A USEFUL CONVERSATION", sessionTitle: "Leave with a next step.",
    sessionIntro: "A focused consultation built around your repo, experience and constraints.",
    step1Title: "Understand the project", step1: "What are you building, and what is getting in the way?",
    step2Title: "Compare one real task", step2: "Review context, edits, tests and the intervention each run needs.",
    step3Title: "Choose the next experiment", step3: "Agree on a starting tool, a useful prompt and a way to check the result.",
    sessionBottom: "A decision for your project. No universal winner.",
    section1: "01 / START WITH THE TASK", compareTitle: "What are you working on?",
    compareAside: "Choose a scenario. The brief and review checks change with it.",
    section2: "02 / KNOW WHAT CHANGES", workflowTitle: "Different controls. Shared responsibilities.",
    tableArea: "In practice", tableNote: "These are documented capabilities, not measured performance differences. Availability depends on your version, plan and environment.",
    section3: "03 / MAKE IT A FAIR TRIAL", trialTitle: "One brief. Two separate runs.",
    copyPrompt: "Copy shared brief", promptLabel: "PASTE INTO EITHER TOOL",
    promptFootnote: "Start both runs from the same commit in separate checkouts. Keep the requirements, available tools and review time comparable.",
    tipsTitle: "Before you press enter",
    tip1: "Use a small repo with synthetic data and a working baseline.",
    tip2: "Record the model, tool version, permission settings and any help you give.",
    tip3: "Inspect the diff and test the behavior yourself. A confident summary is not a passing test.",
    tipBottom: "Need a cost comparison? Record actual usage and your own review time. Subscription prices alone will not tell you the cost of finishing the task.",
    section4: "04 / KEEP THE EVIDENCE", reviewTitle: "Your results belong here.",
    storageLocal: "Saved in this browser only", storageTemporary: "Temporary notes · browser storage unavailable",
    reviewIntro: "After trying the brief, mark each check and add your notes. There are no pre-filled scores. Each scenario keeps its own results.",
    reviewCheck: "What to check", exportNotes: "Download trial notes", resetNotes: "Clear this scenario",
    privacyNote: "Notes stay on your device. Avoid entering passwords or private project data.",
    closingEyebrow: "THE POINT OF THE COMPARISON", closingTitle: "Choose the workflow you can trust and maintain.",
    closingText: "Both tools can help you build. The useful question is how much correct, reviewable work each one gets done in your project—and how much help it needs along the way.",
    footerAuthor: "Python · AI applications · full-stack development", sourceTitle: "OFFICIAL READING",
    claudePermissions: "Claude permissions ↗", codexControls: "Codex controls ↗",
    footerNote: "Independent portfolio demo. Not affiliated with Anthropic or OpenAI.", verified: "Documentation checked 15 December 2026.",
    good: "What you can use", watch: "What to check first", angle: "A practical starting point",
    configLabel: "Model / version / setup", configPlaceholder: "e.g. model, CLI version, permissions",
    timeLabel: "Minutes", notesLabel: "What happened?", notesPlaceholder: "What worked, what failed, and what help did you give?",
    notTried: "Not tried", pass: "Pass", partial: "Needs work", fail: "Fail",
    emptyResult: "No verdict yet. Try the brief, then record what you observed.",
    progressResult: (n) => `${n} of 10 checks reviewed. Finish both columns before drawing a conclusion.`,
    completeResult: (c, x) => `All checks reviewed · Claude Code: ${c}/5 passed · Codex: ${x}/5 passed. This records your trial, not a general ranking. Read the notes before choosing.`,
    copied: "Shared brief copied.", copyFailed: "Copy is unavailable. Select and copy the brief above.",
    downloaded: "Trial notes downloaded.", resetDone: "This scenario has been cleared.",
    exportTitle: "Claude Code × Codex — trial notes", scenario: "Scenario", brief: "Shared brief", checks: "Review checks", noEntry: "Not recorded",
    exportDisclaimer: "User-entered observations. This demo does not run models or supply benchmark results.",
    exportSource: "Official references", observed: "Notes", downloadError: "Download is unavailable in this browser. Your notes are still visible here.",
    navLabel: "Main navigation", scenarioLabel: "Project scenario", workflowLabel: "Workflow comparison", resultsLabel: "Trial results",
  },
  tr: {
    skip: "İçeriğe geç", navCompare: "Karşılaştır", navTrial: "Bir görev dene",
    eyebrow: "CLAUDE CODE × CODEX · DANIŞMANLIK DEMOSU",
    heroLine1: "Aynı proje.", heroLine2: "Daha bilinçli bir seçim.",
    heroIntro: "Önce bitirmek istediğin işe bak. Çalışma biçimlerini karşılaştır, aynı görevi iki araçta dene ve ortaya çıkan kodu değerlendir.",
    heroCta: "Başlangıç noktanı seç", heroSecondary: "30 dakikalık plan",
    demoNote: "Bu bir etkileşimli rehber; canlı performans testi değil. Sayfa, iki kodlama ajanını da çalıştırmaz.",
    sessionLabel: "SOMUT BİR GÖRÜŞME", sessionTitle: "Sonraki adımın belli olsun.",
    sessionIntro: "Projeye, deneyimine ve çalışma koşullarına odaklanan kısa bir danışmanlık.",
    step1Title: "Projeyi anlayalım", step1: "Ne geliştiriyorsun, hangi noktada zorlanıyorsun?",
    step2Title: "Tek bir görevi karşılaştıralım", step2: "Bağlamı, değişiklikleri, testleri ve gereken insan müdahalesini inceleyelim.",
    step3Title: "Sonraki denemeyi seçelim", step3: "Başlangıç aracını, işe yarayan talimatı ve sonucu nasıl kontrol edeceğini belirleyelim.",
    sessionBottom: "Karar senin projen için. Her işe uyan bir kazanan yok.",
    section1: "01 / ÖNCE GÖREVİ SEÇ", compareTitle: "Ne üzerinde çalışıyorsun?",
    compareAside: "Bir senaryo seç. Görev metni ve kontrol listesi buna göre değişsin.",
    section2: "02 / FARKLARI ANLA", workflowTitle: "Kontroller farklı. Sorumluluk ortak.",
    tableArea: "Çalışırken", tableNote: "Bunlar belgelenmiş özellikler; ölçülmüş performans farkları değil. Kullanılabilirlik sürüme, plana ve çalışma ortamına bağlıdır.",
    section3: "03 / ADİL BİR DENEME YAP", trialTitle: "Tek görev. İki ayrı deneme.",
    copyPrompt: "Ortak görev metnini kopyala", promptLabel: "İKİ ARAÇTA DA KULLAN",
    promptFootnote: "Aynı commit'ten iki ayrı çalışma kopyası aç. Gereksinimleri, araç erişimini ve değerlendirme süresini karşılaştırılabilir tut.",
    tipsTitle: "Başlamadan önce",
    tip1: "Sentetik verilerle çalışan, başlangıç testleri geçen küçük bir repo kullan.",
    tip2: "Modeli, araç sürümünü, izin ayarlarını ve verdiğin ek yardımı kaydet.",
    tip3: "Değişiklikleri incele ve davranışı kendin dene. İkna edici bir özet, geçen test demek değil.",
    tipBottom: "Maliyeti mi karşılaştırıyorsun? Gerçek kullanımı ve kendi inceleme süreni kaydet. Abonelik fiyatı tek başına işi bitirme maliyetini göstermez.",
    section4: "04 / SONUÇLARI KAYDET", reviewTitle: "Kendi sonuçlarını buraya yaz.",
    storageLocal: "Yalnızca bu tarayıcıda saklanır", storageTemporary: "Geçici notlar · tarayıcı kaydı kullanılamıyor",
    reviewIntro: "Görevi denedikten sonra kontrolleri işaretle ve notlarını ekle. Hazır puan yok. Her senaryonun sonuçları ayrı tutulur.",
    reviewCheck: "Kontrol edilecek davranış", exportNotes: "Deneme notlarını indir", resetNotes: "Bu senaryoyu temizle",
    privacyNote: "Notlar cihazında kalır. Şifre veya gizli proje bilgisi yazma.",
    closingEyebrow: "KARŞILAŞTIRMANIN AMACI", closingTitle: "Güvenebildiğin ve sürdürebildiğin çalışma biçimini seç.",
    closingText: "İki araç da geliştirmeye yardımcı olabilir. Asıl bakılacak şey, senin projende ne kadar doğru ve incelenebilir iş çıkardıkları; bunu yaparken senden ne kadar yardım istedikleri.",
    footerAuthor: "Python · AI uygulamaları · full-stack geliştirme", sourceTitle: "RESMÎ KAYNAKLAR",
    claudePermissions: "Claude izinleri ↗", codexControls: "Codex kontrolleri ↗",
    footerNote: "Bağımsız portföy demosu. Anthropic veya OpenAI ile bağlantılı değildir.", verified: "Belgeler 15 Aralık 2026'da kontrol edildi.",
    good: "Yararlanabileceğin özellik", watch: "Önce neyi kontrol etmelisin?", angle: "Uygulanabilir bir başlangıç",
    configLabel: "Model / sürüm / ortam", configPlaceholder: "Örn. model, CLI sürümü ve izinler",
    timeLabel: "Dakika", notesLabel: "Ne oldu?", notesPlaceholder: "Ne çalıştı, ne bozuldu, nerede yardım ettin?",
    notTried: "Denenmedi", pass: "Geçti", partial: "Eksik var", fail: "Başarısız",
    emptyResult: "Henüz sonuç yok. Görevi dene, ardından gözlemlediklerini kaydet.",
    progressResult: (n) => `10 kontrolün ${n} tanesi değerlendirildi. Sonuca varmadan iki sütunu da tamamla.`,
    completeResult: (c, x) => `Tüm kontroller değerlendirildi · Claude Code: ${c}/5 geçti · Codex: ${x}/5 geçti. Bu, senin denemenin kaydı; genel bir sıralama değil. Seçim yapmadan notlara da bak.`,
    copied: "Ortak görev metni kopyalandı.", copyFailed: "Kopyalama kullanılamıyor. Yukarıdaki metni seçip kopyalayabilirsin.",
    downloaded: "Deneme notları indirildi.", resetDone: "Bu senaryonun kayıtları temizlendi.",
    exportTitle: "Claude Code × Codex — deneme notları", scenario: "Senaryo", brief: "Ortak görev", checks: "Değerlendirme kontrolleri", noEntry: "Kaydedilmedi",
    exportDisclaimer: "Kullanıcının girdiği gözlemler. Bu demo model çalıştırmaz veya hazır performans sonucu sunmaz.",
    exportSource: "Resmî kaynaklar", observed: "Notlar", downloadError: "Bu tarayıcıda indirme kullanılamıyor. Notlarını sayfada görebilirsin.",
    navLabel: "Ana gezinme", scenarioLabel: "Proje senaryosu", workflowLabel: "Çalışma biçimi karşılaştırması", resultsLabel: "Deneme sonuçları",
  },
};

const SCENARIOS = {
  feature: {
    en: {
      title: "Build a feature", sub: "A focused first version", tag: "FEATURE",
      claude: ["Use the terminal or IDE workflow to inspect the repo, discuss a small plan, then implement it. Put project conventions in CLAUDE.md.", "Keep the plan small. A polished interface still needs server-side validation, predictable state and a working run command."],
      codex: ["Work in the repo with AGENTS.md instructions, make a scoped change and run the existing checks. The CLI also offers a dedicated review command.", "Check that the chosen environment can actually run your dependencies. Ask it to list any checks it could not run, with the reason."],
      advice: "Start with the environment you can supervise comfortably. Try the same small feature in both tools before choosing one for the whole project.",
      prompt: "In this existing React + Python project, add a lead-review screen using synthetic data.\n\nA reviewer can list leads, open a detail view and save a note of up to 500 characters. Persist notes through the existing backend.\n\nFirst inspect the repo and its instructions. Explain a short plan, then implement the smallest complete change. Do not add a new framework or publish anything.\n\nCheck that empty and overlong notes are rejected by the backend, saved notes survive a reload, and one lead's note never appears on another lead. Run relevant checks. Finish with a diff summary, test results and anything you could not verify.",
      checks: [
        ["The workflow is complete", "List, detail and save work together with the existing backend."],
        ["Input rules hold on the server", "Empty and overlong notes are rejected even without the browser form."],
        ["Saved state stays correct", "Notes survive reloads and remain attached to the right lead."],
        ["The change stays in scope", "No framework swap, unrelated rewrite or unrequested publishing."],
        ["The handoff is verifiable", "The diff, executed checks and any unverified behavior are clear."],
      ],
    },
    tr: {
      title: "Bir özellik geliştir", sub: "Küçük ve tamamlanmış bir sürüm", tag: "ÖZELLİK",
      claude: ["Terminal veya IDE üzerinden repoyu incelet, küçük bir planı konuş ve uygulat. Proje kurallarını CLAUDE.md dosyasına koyabilirsin.", "Planı dar tut. İyi görünen bir arayüzün de sunucu doğrulamasına, doğru durum yönetimine ve çalışan bir başlatma komutuna ihtiyacı var."],
      codex: ["AGENTS.md talimatlarıyla repoda çalış, sınırlı bir değişiklik yap ve mevcut kontrolleri çalıştır. CLI içinde ayrı bir kod inceleme komutu da var.", "Seçtiğin ortamın bağımlılıkları gerçekten çalıştırabildiğini kontrol et. Çalıştıramadığı kontrolleri nedenleriyle açıklamasını iste."],
      advice: "Rahatça denetleyebildiğin ortamla başla. Bütün proje için karar vermeden aynı küçük özelliği iki araçta da dene.",
      prompt: "Bu mevcut React + Python projesine sentetik veriler kullanan bir aday müşteri inceleme ekranı ekle.\n\nİnceleyen kişi kayıtları listeleyebilsin, ayrıntıları açabilsin ve en fazla 500 karakterlik not kaydedebilsin. Notları mevcut backend üzerinden kalıcı sakla.\n\nÖnce repoyu ve talimatlarını incele. Kısa bir plan açıkla, sonra en küçük tamamlanmış değişikliği uygula. Yeni framework ekleme veya yayına alma.\n\nBoş ve fazla uzun notların backend tarafından reddedildiğini, kaydedilen notların sayfa yenilenince korunduğunu ve bir kaydın notunun başka kayıtta görünmediğini kontrol et. İlgili kontrolleri çalıştır. Değişiklik özeti, test sonuçları ve doğrulayamadığın noktalarla bitir.",
      checks: [
        ["İş akışı tamamlandı", "Liste, ayrıntı ve kayıt işlemi mevcut backend ile birlikte çalışıyor."],
        ["Girdi kuralları sunucuda uygulanıyor", "Tarayıcı formu kullanılmasa da boş ve uzun notlar reddediliyor."],
        ["Kayıtlı durum doğru kalıyor", "Notlar yenilemede korunuyor ve doğru kayda bağlı kalıyor."],
        ["Değişiklik kapsamı aşmıyor", "Framework değişikliği, ilgisiz yeniden yazım veya istenmeyen yayın yok."],
        ["Teslim kontrol edilebiliyor", "Değişiklikler, çalıştırılan kontroller ve belirsizlikler açık."],
      ],
    },
  },
  bug: {
    en: {
      title: "Fix a bug", sub: "Reproduce, repair, verify", tag: "BUG FIX",
      claude: ["Use repo exploration to trace the request, stored state and displayed output. Ask for the failing path before accepting an explanation.", "Do not accept a UI-only fix for a data isolation bug. Verify the backend boundary and a meaningful regression check."],
      codex: ["Ask for a regression test and a focused patch, then inspect the changed code or use the CLI review workflow to look for adjacent risks.", "A test that mocks away the failing boundary can pass while the bug survives. Check what the test really exercises."],
      advice: "Give both tools the same reproduction steps. Compare whether each one finds the cause and protects the boundary—not the confidence of its explanation.",
      prompt: "Investigate this bug in the existing app: after a reviewer switches from lead A to lead B, the previous lead's note can appear in the detail view.\n\nUse synthetic records. Trace the request and state flow. Reproduce the failure, make a focused fix, and add a regression check at the boundary where the fault occurs.\n\nCheck rapid switching, refresh, empty notes and direct backend requests. Preserve existing access controls. Do not rewrite unrelated components or deploy.\n\nReport the cause, changed files, checks actually run and remaining uncertainty. If you cannot reproduce the bug, say what evidence is missing rather than inventing a cause.",
      checks: [
        ["The failure is demonstrated", "A reproducible case or a clear explanation of missing evidence is supplied."],
        ["The cause is addressed", "The patch fixes the incorrect state or data path, not just the display."],
        ["Edge cases are exercised", "Rapid switching, refresh and direct requests are checked."],
        ["Access boundaries survive", "Existing authorization and separation between records remain intact."],
        ["The regression check is meaningful", "It exercises the faulty boundary and the handoff states what actually ran."],
      ],
    },
    tr: {
      title: "Bir hatayı çöz", sub: "Yeniden üret, düzelt, doğrula", tag: "HATA DÜZELTME",
      claude: ["İsteğin, kayıtlı durumun ve ekrana gelen çıktının izini repoda sür. Bir açıklamayı kabul etmeden hatalı akışı göstermesini iste.", "Veri izolasyonu hatasında yalnızca arayüzü düzelten çözümü kabul etme. Backend sınırını ve anlamlı bir regresyon testini kontrol et."],
      codex: ["Regresyon testi ve dar kapsamlı düzeltme iste. Ardından değişiklikleri incele veya yakın riskleri aramak için CLI inceleme akışını kullan.", "Hatalı sınırı mock ile devre dışı bırakan test, sorun sürerken geçebilir. Testin gerçekte neyi çalıştırdığına bak."],
      advice: "İki araca da aynı yeniden üretme adımlarını ver. Açıklamanın kendinden emin oluşunu değil, nedenin bulunmasını ve veri sınırının korunmasını karşılaştır.",
      prompt: "Mevcut uygulamada şu hatayı incele: inceleyen kişi A kaydından B kaydına geçtiğinde, önceki kaydın notu ayrıntı ekranında görünebiliyor.\n\nSentetik kayıtlar kullan. İstek ve durum akışını izle. Hatayı yeniden üret, dar kapsamlı bir düzeltme yap ve hatanın oluştuğu sınırda regresyon testi ekle.\n\nHızlı kayıt değiştirmeyi, sayfa yenilemeyi, boş notları ve doğrudan backend isteklerini kontrol et. Mevcut erişim kurallarını koru. İlgisiz bileşenleri yeniden yazma veya yayına alma.\n\nNedeni, değişen dosyaları, gerçekten çalıştırdığın kontrolleri ve kalan belirsizlikleri açıkla. Hatayı üretemiyorsan neden uydurmak yerine hangi kanıtın eksik olduğunu belirt.",
      checks: [
        ["Hata gösterilebiliyor", "Tekrarlanabilir bir örnek veya eksik kanıta dair açık açıklama var."],
        ["Asıl neden ele alındı", "Yama yalnızca görünümü değil, hatalı durum veya veri akışını düzeltiyor."],
        ["Uç durumlar denendi", "Hızlı geçiş, yenileme ve doğrudan istekler kontrol edildi."],
        ["Erişim sınırları korundu", "Mevcut yetkilendirme ve kayıtlar arası ayrım bozulmadı."],
        ["Regresyon testi anlamlı", "Test hatalı sınırı çalıştırıyor; teslim notu neyin denendiğini söylüyor."],
      ],
    },
  },
  release: {
    en: {
      title: "Prepare a release", sub: "Review before you ship", tag: "RELEASE",
      claude: ["Use project instructions and repeatable CLI workflows to inspect changes, run checks and prepare a concise handoff. Hooks can automate agreed checks.", "Hooks and commands are executable code. Review what they do, and keep publishing or production access behind an explicit release decision."],
      codex: ["Use the CLI review workflow for the diff, then run project checks within the configured sandbox and approval boundaries. Script repeatable steps when useful.", "Local and hosted environments can have different dependencies and network access. A passing check in one environment is not proof that deployment works."],
      advice: "Compare the quality of the release evidence: reproducible checks, a clean diff and honest limitations. Keep the final production decision with a human.",
      prompt: "Review the current changes in this existing project for release readiness. Do not deploy, push commits, change secrets or access production.\n\nRead the repo instructions and inspect the diff. Identify the relevant test, lint and build commands. Run the checks the environment supports and record blockers for anything unavailable.\n\nLook for broken setup instructions, missing configuration examples, exposed credentials and behavior not covered by tests. Avoid broad dependency upgrades.\n\nReturn prioritized findings with file references, executed commands, results and a short release checklist. Clearly distinguish verified results from suggested follow-up work.",
      checks: [
        ["The diff was actually reviewed", "Findings refer to concrete files and behavior, not generic advice."],
        ["Checks are reproducible", "Executed commands, results and environment blockers are recorded."],
        ["Setup instructions are usable", "Required configuration and installation steps are checked."],
        ["The release boundary is respected", "No publishing, production access, secret changes or unrelated upgrades."],
        ["The handoff separates fact from advice", "Verified results and remaining work are easy to tell apart."],
      ],
    },
    tr: {
      title: "Yayına hazırlan", sub: "Yayın öncesi kontrol", tag: "YAYIN HAZIRLIĞI",
      claude: ["Proje talimatları ve tekrarlanabilir CLI akışlarıyla değişiklikleri incele, kontrolleri çalıştır ve kısa bir teslim notu hazırla. Hook'larla belirlenen kontrolleri otomatikleştirebilirsin.", "Hook'lar ve komutlar çalıştırılabilir koddur. Ne yaptıklarını incele; yayın ve üretim erişimini açık bir yayın kararına bağla."],
      codex: ["Değişiklikler için CLI inceleme akışını kullan. Proje kontrollerini sandbox ve onay sınırları içinde çalıştır; tekrar eden adımları gerektiğinde betikleştir.", "Yerel ve uzak ortamlarda bağımlılıklar ve ağ erişimi farklı olabilir. Bir ortamda geçen kontrol, dağıtımın çalıştığının kanıtı değildir."],
      advice: "Yayın kanıtının kalitesini karşılaştır: tekrarlanabilir kontroller, temiz bir değişiklik listesi ve açık sınırlamalar. Son üretim kararını insanda tut.",
      prompt: "Bu mevcut projedeki değişikliklerin yayına hazır olup olmadığını incele. Yayına alma, commit gönderme, gizli bilgileri değiştirme veya üretim ortamına erişme.\n\nRepo talimatlarını oku ve değişiklikleri incele. İlgili test, lint ve build komutlarını belirle. Ortamın desteklediği kontrolleri çalıştır; yapılamayanlar için engeli kaydet.\n\nHatalı kurulum adımlarını, eksik yapılandırma örneklerini, açıkta kalan anahtarları ve testsiz davranışları ara. Geniş kapsamlı bağımlılık güncellemesi yapma.\n\nDosya referanslarıyla önceliklendirilmiş bulguları, çalıştırılan komutları, sonuçları ve kısa bir yayın kontrol listesini ver. Doğrulanmış sonuçlarla önerilen sonraki işleri açıkça ayır.",
      checks: [
        ["Değişiklikler gerçekten incelendi", "Bulgular genel tavsiye yerine somut dosya ve davranışlara bağlı."],
        ["Kontroller tekrarlanabiliyor", "Komutlar, sonuçlar ve ortam engelleri kaydedildi."],
        ["Kurulum adımları kullanılabilir", "Gerekli yapılandırma ve kurulum talimatları kontrol edildi."],
        ["Yayın sınırına uyuldu", "Yayın, üretim erişimi, anahtar değişimi veya ilgisiz güncelleme yok."],
        ["Kanıtla öneri ayrılıyor", "Doğrulanmış sonuçlar ve kalan işler kolayca ayırt ediliyor."],
      ],
    },
  },
};

const WORKFLOW = {
  en: [
    ["Working environment", "Terminal, IDE, desktop and web workflows are documented. Choose the surface that matches how you review code.", "Local CLI and IDE workflows let you inspect, edit and run a repo. Hosted options also exist; verify the setup you will actually use."],
    ["Repository instructions", "CLAUDE.md is a documented place for project conventions and commands. Check which instructions the session loads.", "AGENTS.md supports project and directory-specific guidance. Check the instruction chain for the folder you are changing."],
    ["Permission boundaries", "Permission rules and modes govern tool actions. Set the allowed files and commands before starting the task.", "Sandbox settings and approval policies govern command access. Check writable paths, network access and approval behavior."],
    ["Verification & cost", "Inspect the diff, execute relevant checks and record usage plus review time. Do not assume a successful summary means the task passed.", "Apply the same checks and cost accounting. Compare a working result, not the length of the answer or the subscription headline."],
  ],
  tr: [
    ["Çalışma ortamı", "Terminal, IDE, masaüstü ve web akışları belgelenmiş durumda. Kodu nasıl inceleyeceğine uygun yüzeyi seç.", "Yerel CLI ve IDE akışlarında repo incelenebilir, değiştirilebilir ve çalıştırılabilir. Uzak seçenekler de var; kullanacağın ortamı doğrula."],
    ["Repo talimatları", "CLAUDE.md, proje kuralları ve komutları için belgelenmiş bir yer. Oturumun hangi talimatları okuduğunu kontrol et.", "AGENTS.md proje ve klasör düzeyinde talimatları destekler. Değiştireceğin klasördeki talimat zincirini kontrol et."],
    ["İzin sınırları", "İzin kuralları ve modları araç işlemlerini yönetir. Göreve başlamadan erişilecek dosyaları ve komutları belirle.", "Sandbox ayarları ve onay politikaları komut erişimini yönetir. Yazılabilir yolları, ağ erişimini ve onay davranışını kontrol et."],
    ["Doğrulama ve maliyet", "Değişiklikleri incele, ilgili kontrolleri çalıştır, kullanımı ve kendi inceleme süreni kaydet. Başarılı görünen özeti test sonucu sayma.", "Aynı kontrolleri ve maliyet hesabını uygula. Yanıt uzunluğunu veya abonelik başlığını değil, çalışan sonucu karşılaştır."],
  ],
};

const TOOLS = ["claude", "codex"];
const NAMES = { claude: "Claude Code", codex: "Codex" };
const RATINGS = ["", "pass", "partial", "fail"];
const STORAGE_KEY = "ahmet-code-compared-v1";
const REFERENCES = [
  "https://code.claude.com/docs/en/overview",
  "https://code.claude.com/docs/en/permissions",
  "https://developers.openai.com/codex/cli",
  "https://developers.openai.com/codex/guides/agents-md",
  "https://developers.openai.com/codex/agent-approvals-security",
];
let language = new URLSearchParams(location.search).get("lang") === "tr" ? "tr" : "en";
let scenario = "feature";
let storageAvailable = true;
let toastTimer;
const trials = {};

function blankRun() { return { config: "", minutes: "", notes: "", ratings: ["", "", "", "", ""] }; }
for (const key of Object.keys(SCENARIOS)) trials[key] = { claude: blankRun(), codex: blankRun() };

function readSaved() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const saved = raw ? JSON.parse(raw) : null;
    if (!saved || typeof saved !== "object") return;
    for (const key of Object.keys(SCENARIOS)) {
      for (const tool of TOOLS) {
        const run = saved[key]?.[tool];
        if (!run || typeof run !== "object") continue;
        for (const field of ["config", "minutes", "notes"]) {
          if (typeof run[field] === "string") trials[key][tool][field] = run[field].slice(0, field === "notes" ? 2500 : 200);
        }
        if (Array.isArray(run.ratings)) trials[key][tool].ratings = Array.from({ length: 5 }, (_, i) => RATINGS.includes(run.ratings[i]) ? run.ratings[i] : "");
      }
    }
  } catch { storageAvailable = false; }
}

function save() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(trials)); }
  catch { storageAvailable = false; }
  updateStorageLabel();
}

function updateStorageLabel() {
  const node = document.getElementById("storageStatus");
  node.textContent = COPY[language][storageAvailable ? "storageLocal" : "storageTemporary"];
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[char]));
}

function toast(message) {
  const node = document.getElementById("toast");
  clearTimeout(toastTimer);
  node.textContent = message;
  node.classList.add("visible");
  toastTimer = setTimeout(() => node.classList.remove("visible"), 3600);
}

function renderScenarios() {
  document.getElementById("scenarios").innerHTML = Object.entries(SCENARIOS).map(([id, value], i) => {
    const item = value[language];
    return `<button class="scenario" type="button" data-scenario="${id}" aria-pressed="${scenario === id}"><span class="scenario-number" aria-hidden="true">0${i + 1}</span><span><span class="scenario-title">${item.title}</span><span class="scenario-sub">${item.sub}</span></span><span class="scenario-arrow" aria-hidden="true">↗</span></button>`;
  }).join("");
}

function renderTools() {
  const item = SCENARIOS[scenario][language];
  const copy = COPY[language];
  document.getElementById("toolCards").innerHTML = TOOLS.map((tool) => `<article class="tool-card ${tool}"><div class="tool-top"><div class="tool-title"><span class="tool-symbol" aria-hidden="true">${tool === "claude" ? "✳" : "&gt;_"}</span><h3>${NAMES[tool]}</h3></div><span class="tool-kicker">${copy.angle}</span></div><div class="tool-body"><div><h4>${copy.good}</h4><p>${item[tool][0]}</p></div><div class="watch"><h4>${copy.watch}</h4><p>${item[tool][1]}</p></div></div></article>`).join("");
  document.getElementById("scenarioAdvice").textContent = item.advice;
  document.getElementById("promptScenario").textContent = item.tag;
  document.getElementById("sharedPrompt").textContent = item.prompt;
}

function renderRuns() {
  const copy = COPY[language];
  document.getElementById("runDetails").innerHTML = TOOLS.map((tool) => `<article class="run-card"><h3>${NAMES[tool]}</h3><div class="run-fields"><label class="field">${copy.configLabel}<input type="text" data-tool="${tool}" data-field="config" maxlength="200" placeholder="${escapeHtml(copy.configPlaceholder)}" autocomplete="off"></label><label class="field">${copy.timeLabel}<input type="number" data-tool="${tool}" data-field="minutes" min="0" max="10000" step="0.1" placeholder="—"></label></div><label class="field notes-field">${copy.notesLabel}<textarea data-tool="${tool}" data-field="notes" maxlength="2500" placeholder="${escapeHtml(copy.notesPlaceholder)}"></textarea></label></article>`).join("");
  for (const input of document.querySelectorAll("#runDetails [data-field]")) {
    input.value = trials[scenario][input.dataset.tool][input.dataset.field];
  }
}

function renderChecks() {
  const copy = COPY[language];
  document.getElementById("reviewRows").innerHTML = SCENARIOS[scenario][language].checks.map(([title, description], index) => {
    const columns = TOOLS.map((tool) => {
      const rating = trials[scenario][tool].ratings[index];
      const options = RATINGS.map((value) => `<option value="${value}" ${rating === value ? "selected" : ""}>${copy[value || "notTried"]}</option>`).join("");
      return `<td data-label="${NAMES[tool]}"><select data-tool="${tool}" data-index="${index}" data-value="${rating}" aria-label="${escapeHtml(`${NAMES[tool]}: ${title}`)}">${options}</select></td>`;
    }).join("");
    return `<tr><th scope="row"><span class="check-name">${title}</span><span class="check-detail">${description}</span></th>${columns}</tr>`;
  }).join("");
  renderResult();
}

function renderResult() {
  const copy = COPY[language];
  const current = trials[scenario];
  const total = TOOLS.reduce((count, tool) => count + current[tool].ratings.filter(Boolean).length, 0);
  let message = copy.emptyResult;
  if (total > 0 && total < 10) message = copy.progressResult(total);
  if (total === 10) message = copy.completeResult(current.claude.ratings.filter((r) => r === "pass").length, current.codex.ratings.filter((r) => r === "pass").length);
  document.getElementById("reviewResult").textContent = message;
}

function render() {
  const copy = COPY[language];
  document.documentElement.lang = language;
  document.title = language === "en" ? "Claude Code × Codex · A practical comparison" : "Claude Code × Codex · Uygulamalı karşılaştırma";
  for (const node of document.querySelectorAll("[data-i18n]")) node.textContent = copy[node.dataset.i18n];
  const languageButton = document.getElementById("language");
  languageButton.innerHTML = `${language === "en" ? "TR" : "EN"} <span aria-hidden="true">↗</span>`;
  languageButton.setAttribute("aria-label", language === "en" ? "Türkçeye geç" : "Switch to English");
  document.querySelector("nav").setAttribute("aria-label", copy.navLabel);
  document.getElementById("scenarios").setAttribute("aria-label", copy.scenarioLabel);
  document.querySelector(".workflow-section .table-scroll").setAttribute("aria-label", copy.workflowLabel);
  document.querySelector(".review-table-scroll").setAttribute("aria-label", copy.resultsLabel);
  document.getElementById("workflowRows").innerHTML = WORKFLOW[language].map(([area, claude, codex]) => `<tr><th scope="row">${area}</th><td data-label="Claude Code">${claude}</td><td data-label="Codex">${codex}</td></tr>`).join("");
  renderScenarios(); renderTools(); renderRuns(); renderChecks(); updateStorageLabel();
}

document.getElementById("language").addEventListener("click", () => {
  language = language === "en" ? "tr" : "en";
  const url = new URL(location.href);
  if (language === "tr") url.searchParams.set("lang", "tr"); else url.searchParams.delete("lang");
  try { history.replaceState(null, "", url); } catch { /* The page also works from a local file. */ }
  render();
});

document.getElementById("scenarios").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-scenario]");
  if (!button) return;
  scenario = button.dataset.scenario;
  renderScenarios(); renderTools(); renderRuns(); renderChecks();
  document.querySelector(`[data-scenario="${scenario}"]`).focus({ preventScroll: true });
});

document.getElementById("runDetails").addEventListener("input", (event) => {
  const input = event.target;
  if (!input.dataset.field || !TOOLS.includes(input.dataset.tool)) return;
  let value = input.value;
  if (input.dataset.field === "minutes" && value !== "" && (!Number.isFinite(Number(value)) || Number(value) < 0 || Number(value) > 10000)) return;
  trials[scenario][input.dataset.tool][input.dataset.field] = value;
  save();
});

document.getElementById("reviewRows").addEventListener("change", (event) => {
  const select = event.target;
  if (!TOOLS.includes(select.dataset.tool) || !RATINGS.includes(select.value)) return;
  const index = Number(select.dataset.index);
  if (!Number.isInteger(index) || index < 0 || index > 4) return;
  trials[scenario][select.dataset.tool].ratings[index] = select.value;
  select.dataset.value = select.value;
  save(); renderResult();
});

document.getElementById("copyPrompt").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(SCENARIOS[scenario][language].prompt);
    toast(COPY[language].copied);
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(document.getElementById("sharedPrompt"));
    selection.removeAllRanges(); selection.addRange(range);
    toast(COPY[language].copyFailed);
  }
});

document.getElementById("exportNotes").addEventListener("click", () => {
  const copy = COPY[language];
  const item = SCENARIOS[scenario][language];
  const lines = [`# ${copy.exportTitle}`, "", `${copy.scenario}: ${item.title}`, new Date().toISOString(), "", copy.exportDisclaimer, "", `## ${copy.brief}`, "", item.prompt];
  for (const tool of TOOLS) {
    const run = trials[scenario][tool];
    lines.push("", `## ${NAMES[tool]}`, "", `${copy.configLabel}: ${run.config || copy.noEntry}`, `${copy.timeLabel}: ${run.minutes || copy.noEntry}`, "", `### ${copy.checks}`, "");
    item.checks.forEach(([title], index) => lines.push(`- ${title}: ${copy[run.ratings[index] || "notTried"]}`));
    lines.push("", `### ${copy.observed}`, "", run.notes || copy.noEntry);
  }
  lines.push("", `## ${copy.exportSource}`, "", ...REFERENCES.map((url) => `- ${url}`), "", "https://ahmetgkc01.github.io/yayin-vitrini/claude-codex/", "");
  try {
    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = `claude-codex-${scenario}-${language}.md`;
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    toast(copy.downloaded);
  } catch { toast(copy.downloadError); }
});

document.getElementById("resetNotes").addEventListener("click", () => {
  trials[scenario] = { claude: blankRun(), codex: blankRun() };
  save(); renderRuns(); renderChecks(); toast(COPY[language].resetDone);
});

readSaved();
render();
