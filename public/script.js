// CodeFlow Diagnostic Center v3 - Frontend Logic

(function () {
  // ===================== i18n =====================
  const translations = {
    en: {
      title: "CodeFlow Diagnostic Center",
      tagline: "AI-Powered Vulnerability Scanner",
      heroDesc: "Upload Client and Server code snippets to scan for critical data validation mismatches and security gaps. Supports all programming languages -- paste code or upload entire project folders. You can submit one or both sides.",
      categoryLabel: "Project Type",
      catWebsite: "Website", catGame: "Game", catMobile: "Mobile App",
      catDesktop: "Desktop App", catApi: "API / Service", catIot: "IoT / Embedded",
      modeText: "Paste Code", modeFiles: "Upload Files",
      labelClient: "Patient 1: Client Code", hintClient: "e.g., game script, web frontend",
      labelServer: "Patient 2: Server Code", hintServer: "e.g., API handler, backend script",
      labelClientFiles: "Patient 1: Client Files", hintClientFiles: "Frontend / Client-side project",
      labelServerFiles: "Patient 2: Server Files", hintServerFiles: "Backend / Server-side project",
      uploadText: "Click to browse or drop folder here", uploadHint: "Supports all file types and languages",
      commentsLabel: "Additional Notes (optional)",
      scanBtn: "Perform Full Diagnostic Scan", scanBtnHover: "Launch Analysis",
      loadingText: "Scanning code pathways for vulnerabilities...",
      dataFlowLabel: "Data Flow Analysis", reportTitle: "Diagnostic Report",
      phClient: "Paste client-side code here...", phServer: "Paste server-side code here...",
      phComments: "Add context, describe expected behavior, or highlight specific areas of concern...",
      errBoth: "Please provide at least one code snippet before scanning.",
      errFiles: "Please upload at least one set of files before scanning.",
      fixTag: "Server-Side Fix Prescription",
      typeLabel: "Type", impactLabel: "Potential Impact", recsLabel: "Recommendations",
      issuesFound: " issue(s) detected", analysisComplete: "Analysis complete",
      noVulnTitle: "All Clear -- No Vulnerabilities Detected",
      noVulnDesc: "The analysis found no critical data validation mismatches or security gaps in the provided code. The communication logic between client and server appears secure."
    },
    ar: {
      title: "مركز تشخيص CodeFlow",
      tagline: "ماسح ثغرات مدعوم بالذكاء الاصطناعي",
      heroDesc: "قم بتحميل مقاطع كود العميل والخادم لمسح عدم تطابق التحقق من البيانات والثغرات الامنية في منطق الاتصال. يدعم جميع لغات البرمجة -- الصق الكود او ارفع مجلدات المشروع بالكامل. يمكنك ارسال جانب واحد او كلاهما.",
      categoryLabel: "نوع المشروع",
      catWebsite: "موقع ويب", catGame: "لعبة", catMobile: "تطبيق جوال",
      catDesktop: "تطبيق سطح المكتب", catApi: "واجهة برمجة / خدمة", catIot: "اجهزة مدمجة",
      modeText: "لصق الكود", modeFiles: "رفع الملفات",
      labelClient: "المريض 1: كود العميل", hintClient: "مثلا: سكربت لعبة، واجهة ويب",
      labelServer: "المريض 2: كود الخادم", hintServer: "مثلا: معالج API، سكربت خلفي",
      labelClientFiles: "المريض 1: ملفات العميل", hintClientFiles: "مشروع الواجهة الامامية",
      labelServerFiles: "المريض 2: ملفات الخادم", hintServerFiles: "مشروع الخادم الخلفي",
      uploadText: "اضغط للتصفح او اسحب المجلد هنا", uploadHint: "يدعم جميع انواع الملفات واللغات",
      commentsLabel: "ملاحظات اضافية (اختياري)",
      scanBtn: "اجراء فحص تشخيصي كامل", scanBtnHover: "بدء التحليل",
      loadingText: "جاري مسح مسارات الكود بحثا عن الثغرات...",
      dataFlowLabel: "تحليل تدفق البيانات", reportTitle: "التقرير التشخيصي",
      phClient: "الصق كود العميل هنا...", phServer: "الصق كود الخادم هنا...",
      phComments: "اضف سياقا، صف السلوك المتوقع، او حدد مناطق الاهتمام...",
      errBoth: "يرجى تقديم مقطع كود واحد على الاقل قبل المسح.",
      errFiles: "يرجى رفع مجموعة ملفات واحدة على الاقل قبل المسح.",
      fixTag: "وصفة اصلاح جانب الخادم",
      typeLabel: "النوع", impactLabel: "التاثير المحتمل", recsLabel: "التوصيات",
      issuesFound: " مشكلة مكتشفة", analysisComplete: "اكتمل التحليل",
      noVulnTitle: "كل شيء آمن -- لم يتم اكتشاف ثغرات",
      noVulnDesc: "لم يجد التحليل اي عدم تطابق في التحقق من البيانات او ثغرات امنية في الكود المقدم. يبدو منطق الاتصال بين العميل والخادم آمنا."
    },
    fr: {
      title: "Centre de Diagnostic CodeFlow",
      tagline: "Scanner de Vulnerabilites par IA",
      heroDesc: "Telechargez des extraits de code Client et Serveur pour analyser les incoherences de validation de donnees et les failles de securite dans la logique de communication. Prend en charge tous les langages de programmation -- collez du code ou importez des dossiers de projet complets.",
      categoryLabel: "Type de Projet",
      catWebsite: "Site Web", catGame: "Jeu", catMobile: "Application Mobile",
      catDesktop: "Application Bureau", catApi: "API / Service", catIot: "IoT / Embarque",
      modeText: "Coller le Code", modeFiles: "Importer des Fichiers",
      labelClient: "Patient 1 : Code Client", hintClient: "ex. : script de jeu, frontend web",
      labelServer: "Patient 2 : Code Serveur", hintServer: "ex. : gestionnaire API, script backend",
      labelClientFiles: "Patient 1 : Fichiers Client", hintClientFiles: "Projet Frontend / Client",
      labelServerFiles: "Patient 2 : Fichiers Serveur", hintServerFiles: "Projet Backend / Serveur",
      uploadText: "Cliquez pour parcourir ou deposez un dossier", uploadHint: "Tous types de fichiers et langages",
      commentsLabel: "Notes supplementaires (facultatif)",
      scanBtn: "Lancer le Scan Diagnostique", scanBtnHover: "Demarrer l'Analyse",
      loadingText: "Analyse des chemins de code en cours...",
      dataFlowLabel: "Analyse du Flux de Donnees", reportTitle: "Rapport Diagnostique",
      phClient: "Collez le code client ici...", phServer: "Collez le code serveur ici...",
      phComments: "Ajoutez du contexte, decrivez le comportement attendu...",
      errBoth: "Veuillez fournir au moins un extrait de code.",
      errFiles: "Veuillez importer au moins un ensemble de fichiers.",
      fixTag: "Prescription Correctif Serveur",
      typeLabel: "Type", impactLabel: "Impact Potentiel", recsLabel: "Recommandations",
      issuesFound: " probleme(s) detecte(s)", analysisComplete: "Analyse terminee",
      noVulnTitle: "Tout est en ordre -- Aucune vulnerabilite detectee",
      noVulnDesc: "L'analyse n'a trouve aucune incoherence de validation de donnees ni faille de securite dans le code fourni. La logique de communication entre le client et le serveur semble securisee."
    },
    zh: {
      title: "CodeFlow\u8BCA\u65AD\u4E2D\u5FC3",
      tagline: "AI\u9A71\u52A8\u7684\u6F0F\u6D1E\u626B\u63CF\u5668",
      heroDesc: "\u4E0A\u4F20\u5BA2\u6237\u7AEF\u548C\u670D\u52A1\u5668\u4EE3\u7801\u7247\u6BB5\uFF0C\u626B\u63CF\u5173\u952E\u6570\u636E\u9A8C\u8BC1\u4E0D\u5339\u914D\u548C\u901A\u4FE1\u903B\u8F91\u4E2D\u7684\u5B89\u5168\u6F0F\u6D1E\u3002\u652F\u6301\u6240\u6709\u7F16\u7A0B\u8BED\u8A00 -- \u7C98\u8D34\u4EE3\u7801\u6216\u4E0A\u4F20\u6574\u4E2A\u9879\u76EE\u6587\u4EF6\u5939\u3002",
      categoryLabel: "\u9879\u76EE\u7C7B\u578B",
      catWebsite: "\u7F51\u7AD9", catGame: "\u6E38\u620F", catMobile: "\u79FB\u52A8\u5E94\u7528",
      catDesktop: "\u684C\u9762\u5E94\u7528", catApi: "API / \u670D\u52A1", catIot: "\u7269\u8054\u7F51 / \u5D4C\u5165\u5F0F",
      modeText: "\u7C98\u8D34\u4EE3\u7801", modeFiles: "\u4E0A\u4F20\u6587\u4EF6",
      labelClient: "\u60A3\u80051: \u5BA2\u6237\u7AEF\u4EE3\u7801", hintClient: "\u4F8B\u5982\uFF1A\u6E38\u620F\u811A\u672C\u3001Web\u524D\u7AEF",
      labelServer: "\u60A3\u80052: \u670D\u52A1\u5668\u4EE3\u7801", hintServer: "\u4F8B\u5982\uFF1AAPI\u5904\u7406\u5668\u3001\u540E\u7AEF\u811A\u672C",
      labelClientFiles: "\u60A3\u80051: \u5BA2\u6237\u7AEF\u6587\u4EF6", hintClientFiles: "\u524D\u7AEF / \u5BA2\u6237\u7AEF\u9879\u76EE",
      labelServerFiles: "\u60A3\u80052: \u670D\u52A1\u5668\u6587\u4EF6", hintServerFiles: "\u540E\u7AEF / \u670D\u52A1\u5668\u9879\u76EE",
      uploadText: "\u70B9\u51FB\u6D4F\u89C8\u6216\u62D6\u653E\u6587\u4EF6\u5939", uploadHint: "\u652F\u6301\u6240\u6709\u6587\u4EF6\u7C7B\u578B\u548C\u8BED\u8A00",
      commentsLabel: "\u9644\u52A0\u8BF4\u660E\uFF08\u53EF\u9009\uFF09",
      scanBtn: "\u6267\u884C\u5168\u9762\u8BCA\u65AD\u626B\u63CF", scanBtnHover: "\u542F\u52A8\u5206\u6790",
      loadingText: "\u6B63\u5728\u626B\u63CF\u4EE3\u7801\u8DEF\u5F84\u67E5\u627E\u6F0F\u6D1E...",
      dataFlowLabel: "\u6570\u636E\u6D41\u5206\u6790", reportTitle: "\u8BCA\u65AD\u62A5\u544A",
      phClient: "\u5728\u6B64\u7C98\u8D34\u5BA2\u6237\u7AEF\u4EE3\u7801...", phServer: "\u5728\u6B64\u7C98\u8D34\u670D\u52A1\u5668\u4EE3\u7801...",
      phComments: "\u6DFB\u52A0\u80CC\u666F\u4FE1\u606F\uFF0C\u63CF\u8FF0\u9884\u671F\u884C\u4E3A...",
      errBoth: "\u8BF7\u5728\u626B\u63CF\u524D\u63D0\u4F9B\u81F3\u5C11\u4E00\u4E2A\u4EE3\u7801\u7247\u6BB5\u3002",
      errFiles: "\u8BF7\u5728\u626B\u63CF\u524D\u4E0A\u4F20\u81F3\u5C11\u4E00\u7EC4\u6587\u4EF6\u3002",
      fixTag: "\u670D\u52A1\u5668\u7AEF\u4FEE\u590D\u65B9\u6848",
      typeLabel: "\u7C7B\u578B", impactLabel: "\u6F5C\u5728\u5F71\u54CD", recsLabel: "\u5EFA\u8BAE",
      issuesFound: " \u4E2A\u95EE\u9898\u88AB\u68C0\u6D4B\u5230", analysisComplete: "\u5206\u6790\u5B8C\u6210",
      noVulnTitle: "\u5168\u90E8\u5B89\u5168 -- \u672A\u68C0\u6D4B\u5230\u6F0F\u6D1E",
      noVulnDesc: "\u5206\u6790\u672A\u53D1\u73B0\u4EFB\u4F55\u5173\u952E\u6570\u636E\u9A8C\u8BC1\u4E0D\u5339\u914D\u6216\u5B89\u5168\u6F0F\u6D1E\u3002\u5BA2\u6237\u7AEF\u548C\u670D\u52A1\u5668\u4E4B\u95F4\u7684\u901A\u4FE1\u903B\u8F91\u770B\u8D77\u6765\u662F\u5B89\u5168\u7684\u3002"
    }
  };

  let currentLang = 'en';
  let selectedCategory = 'website';
  let currentMode = 'text';
  let clientFiles = [];
  let serverFiles = [];

  // ===================== Elements =====================
  const scanBtn = document.getElementById('scan-btn');
  const clientCodeEl = document.getElementById('client-code');
  const serverCodeEl = document.getElementById('server-code');
  const clientLines = document.getElementById('client-lines');
  const serverLines = document.getElementById('server-lines');
  const commentsEl = document.getElementById('comments');
  const loadingSection = document.getElementById('loading-section');
  const errorSection = document.getElementById('error-section');
  const errorMsg = document.getElementById('error-msg');
  const resultsSection = document.getElementById('results-section');
  const resultsGrid = document.getElementById('results-grid');
  const vulnCount = document.getElementById('vuln-count');
  const connectionLines = document.getElementById('connection-lines');
  const rawOutput = document.getElementById('raw-output');
  const rawContent = document.getElementById('raw-content');
  const modeTextBtn = document.getElementById('mode-text-btn');
  const modeFilesBtn = document.getElementById('mode-files-btn');
  const textMode = document.getElementById('text-mode');
  const filesMode = document.getElementById('files-mode');
  const clientFilesInput = document.getElementById('client-files-input');
  const serverFilesInput = document.getElementById('server-files-input');
  const clientDropZone = document.getElementById('client-drop-zone');
  const serverDropZone = document.getElementById('server-drop-zone');
  const clientFileList = document.getElementById('client-file-list');
  const serverFileList = document.getElementById('server-file-list');
  const categoryGrid = document.getElementById('category-grid');
  const particles = document.getElementById('particles');

  // ===================== Particles =====================
  function createParticles() {
    for (let i = 0; i < 30; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDuration = (8 + Math.random() * 12) + 's';
      p.style.animationDelay = (Math.random() * 10) + 's';
      p.style.width = (1 + Math.random() * 2) + 'px';
      p.style.height = p.style.width;
      p.style.background = Math.random() > 0.5
        ? 'rgba(59,130,246,' + (0.2 + Math.random() * 0.3) + ')'
        : 'rgba(139,92,246,' + (0.15 + Math.random() * 0.2) + ')';
      particles.appendChild(p);
    }
  }
  createParticles();

  // ===================== i18n Logic =====================
  function applyLanguage(lang) {
    currentLang = lang;
    const t = translations[lang];
    const html = document.documentElement;

    html.lang = lang;
    html.dir = lang === 'ar' ? 'rtl' : 'ltr';

    // Update all data-i18n elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key]) el.textContent = t[key];
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (t[key]) el.placeholder = t[key];
    });

    // Update language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });
  }

  document.getElementById('lang-switcher').addEventListener('click', (e) => {
    if (e.target.classList.contains('lang-btn')) {
      applyLanguage(e.target.dataset.lang);
    }
  });

  // ===================== Category =====================
  categoryGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.cat-btn');
    if (!btn) return;
    categoryGrid.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    selectedCategory = btn.dataset.cat;
  });

  // ===================== Mode Toggle =====================
  modeTextBtn.addEventListener('click', () => switchMode('text'));
  modeFilesBtn.addEventListener('click', () => switchMode('files'));

  function switchMode(mode) {
    currentMode = mode;
    modeTextBtn.classList.toggle('active', mode === 'text');
    modeFilesBtn.classList.toggle('active', mode === 'files');
    textMode.classList.toggle('hidden', mode !== 'text');
    filesMode.classList.toggle('hidden', mode !== 'files');
  }

  // ===================== Line Numbers =====================
  function updateLineNumbers(textarea, lineEl) {
    const lines = textarea.value.split('\n').length;
    const nums = [];
    for (let i = 1; i <= Math.max(lines, 1); i++) nums.push(i);
    lineEl.textContent = nums.join('\n');
  }
  clientCodeEl.addEventListener('input', () => updateLineNumbers(clientCodeEl, clientLines));
  serverCodeEl.addEventListener('input', () => updateLineNumbers(serverCodeEl, serverLines));
  clientCodeEl.addEventListener('scroll', () => { clientLines.scrollTop = clientCodeEl.scrollTop; });
  serverCodeEl.addEventListener('scroll', () => { serverLines.scrollTop = serverCodeEl.scrollTop; });

  // ===================== File Upload =====================
  function setupFileUpload(input, dropZone, fileListEl, key) {
    dropZone.addEventListener('click', (e) => { if (e.target === input) return; input.click(); });
    input.addEventListener('change', () => {
      const files = Array.from(input.files);
      if (key === 'client') clientFiles = files; else serverFiles = files;
      renderFileList(files, fileListEl, key);
    });
    dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('drag-over'); });
    dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
    dropZone.addEventListener('drop', (e) => {
      e.preventDefault(); dropZone.classList.remove('drag-over');
      const files = Array.from(e.dataTransfer.files);
      if (key === 'client') clientFiles = files; else serverFiles = files;
      renderFileList(files, fileListEl, key);
    });
  }

  function renderFileList(files, container, key) {
    container.innerHTML = '';
    files.forEach((f, i) => {
      const item = document.createElement('div');
      item.className = 'file-item';
      const size = f.size < 1024 ? f.size + ' B' : (f.size / 1024).toFixed(1) + ' KB';
      item.innerHTML = `<span class="file-item-name">${esc(f.webkitRelativePath || f.name)}</span><span class="file-item-size">${size}</span><button class="file-item-remove" data-idx="${i}" data-key="${key}">x</button>`;
      container.appendChild(item);
    });
    container.querySelectorAll('.file-item-remove').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.dataset.idx);
        if (btn.dataset.key === 'client') { clientFiles.splice(idx, 1); renderFileList(clientFiles, clientFileList, 'client'); }
        else { serverFiles.splice(idx, 1); renderFileList(serverFiles, serverFileList, 'server'); }
      });
    });
  }

  setupFileUpload(clientFilesInput, clientDropZone, clientFileList, 'client');
  setupFileUpload(serverFilesInput, serverDropZone, serverFileList, 'server');

  // ===================== Helpers =====================
  function esc(text) { const d = document.createElement('div'); d.textContent = text; return d.innerHTML; }

  function showLoading() { loadingSection.classList.remove('hidden'); errorSection.classList.add('hidden'); resultsSection.classList.add('hidden'); scanBtn.disabled = true; }
  function hideLoading() { loadingSection.classList.add('hidden'); scanBtn.disabled = false; }
  function showError(msg) { hideLoading(); errorMsg.textContent = msg; errorSection.classList.remove('hidden'); }
  function clearResults() { resultsGrid.innerHTML = ''; connectionLines.innerHTML = ''; rawOutput.classList.add('hidden'); rawContent.textContent = ''; }

  function sevClass(s) { s = (s || '').toLowerCase(); if (s.includes('critical')) return 'critical'; if (s.includes('high')) return 'high'; return 'medium'; }
  function sevColor(c) { if (c === 'critical') return '#ef4444'; if (c === 'high') return '#f59e0b'; return '#eab308'; }

  // ===================== Results Cards =====================
  function createVulnCard(v, i) {
    const t = translations[currentLang];
    const sev = sevClass(v.severity);
    const card = document.createElement('div');
    card.className = `vuln-card sev-${sev}`;
    card.style.animationDelay = `${i * 0.12}s`;

    // Build recommendations list
    let recsHtml = '';
    const recs = v.recommendations || (v.fix ? [v.fix] : []);
    if (recs.length > 0) {
      recsHtml = '<ol class="vuln-recs-list">' + recs.map(r => `<li>${esc(r)}</li>`).join('') + '</ol>';
    }

    card.innerHTML = `
      <div class="vuln-card-header">
        <div class="vuln-card-title-area">
          <span class="vuln-name">${esc(v.name || 'Vulnerability')}</span>
          ${v.type ? `<span class="vuln-type-badge">${esc(v.type)}</span>` : ''}
        </div>
        <span class="sev-badge ${sev}">${esc(v.severity || 'Medium')}</span>
      </div>
      <p class="vuln-desc">${esc(v.description || '')}</p>
      ${v.impact ? `
        <div class="vuln-section-label">${t.impactLabel}</div>
        <div class="vuln-impact">${esc(v.impact)}</div>
      ` : ''}
      ${recsHtml ? `
        <div class="vuln-section-label">${t.recsLabel}</div>
        ${recsHtml}
      ` : ''}
    `;
    return card;
  }

  function createNoVulnCard() {
    const t = translations[currentLang];
    const card = document.createElement('div');
    card.className = 'no-vuln-card';
    card.innerHTML = `
      <div class="no-vuln-icon">
        <svg viewBox="0 0 48 48" width="56" height="56" fill="none">
          <circle cx="24" cy="24" r="20" stroke="#22c55e" stroke-width="2" opacity="0.3"/>
          <circle cx="24" cy="24" r="14" stroke="#22c55e" stroke-width="1.5" opacity="0.5"/>
          <path d="M16 24l5 5 11-11" stroke="#22c55e" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <h3>${esc(t.noVulnTitle)}</h3>
      <p>${esc(t.noVulnDesc)}</p>
    `;
    return card;
  }

  // ===================== Enhanced Schematic =====================
  function drawConnectionLines(vulns) {
    connectionLines.innerHTML = '';
    const count = Math.min(vulns.length, 5);
    // Map vulnerabilities to layers
    const layerYs = [87, 121, 155, 189, 223]; // Y center of each layer row

    for (let i = 0; i < count; i++) {
      const y = layerYs[i];
      const sev = sevClass(vulns[i].severity);
      const color = sevColor(sev);
      const name = (vulns[i].name || '').substring(0, 28);

      // Main connection line
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', '250'); line.setAttribute('y1', y);
      line.setAttribute('x2', '550'); line.setAttribute('y2', y);
      line.setAttribute('stroke', color);
      line.classList.add('conn-line');
      line.style.animationDelay = `${i * 0.25}s`;
      connectionLines.appendChild(line);

      // Pulsing dots at endpoints
      [250, 550].forEach((cx, di) => {
        const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        dot.setAttribute('cx', cx); dot.setAttribute('cy', y); dot.setAttribute('r', '4');
        dot.setAttribute('fill', color);
        dot.classList.add('conn-dot');
        dot.style.animationDelay = `${i * 0.25 + di * 0.12}s`;
        connectionLines.appendChild(dot);
      });

      // Vulnerability label box in the middle
      const boxW = 160, boxH = 22;
      const boxX = 400 - boxW / 2, boxY = y - boxH / 2;

      const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
      rect.setAttribute('x', boxX); rect.setAttribute('y', boxY);
      rect.setAttribute('width', boxW); rect.setAttribute('height', boxH);
      rect.setAttribute('rx', '4'); rect.setAttribute('fill', 'rgba(0,0,0,0.5)');
      rect.setAttribute('stroke', color); rect.setAttribute('stroke-width', '0.8');
      rect.classList.add('conn-vuln-box');
      rect.style.animationDelay = `${i * 0.25}s`;
      connectionLines.appendChild(rect);

      // Severity icon (small circle)
      const sevDot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      sevDot.setAttribute('cx', boxX + 10); sevDot.setAttribute('cy', y);
      sevDot.setAttribute('r', '3'); sevDot.setAttribute('fill', color);
      connectionLines.appendChild(sevDot);

      // Label text
      const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      label.setAttribute('x', boxX + 18); label.setAttribute('y', y + 4);
      label.setAttribute('fill', color); label.setAttribute('font-size', '8');
      label.setAttribute('font-family', 'Inter, sans-serif'); label.setAttribute('font-weight', '600');
      label.textContent = name;
      connectionLines.appendChild(label);

      // Warning triangles at intersections
      [250, 550].forEach(cx => {
        const tri = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
        const s = 6;
        tri.setAttribute('points', `${cx},${y - s} ${cx - s},${y + s} ${cx + s},${y + s}`);
        tri.setAttribute('fill', 'none'); tri.setAttribute('stroke', color);
        tri.setAttribute('stroke-width', '0.8'); tri.setAttribute('opacity', '0.6');
        connectionLines.appendChild(tri);
      });
    }
  }

  // ===================== Perform Scan =====================
  async function performScan() {
    const t = translations[currentLang];
    clearResults();

    if (currentMode === 'text') {
      const clientCode = clientCodeEl.value.trim();
      const serverCode = serverCodeEl.value.trim();
      if (!clientCode && !serverCode) { showError(t.errBoth); return; }
      showLoading();
      try {
        const res = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            clientCode, serverCode,
            category: selectedCategory,
            comments: commentsEl.value.trim(),
            lang: currentLang
          })
        });
        await handleResponse(res);
      } catch (err) { showError(err.message); }
    } else {
      if (clientFiles.length === 0 && serverFiles.length === 0) { showError(t.errFiles); return; }
      showLoading();
      const fd = new FormData();
      clientFiles.forEach(f => fd.append('clientFiles', f));
      serverFiles.forEach(f => fd.append('serverFiles', f));
      fd.append('category', selectedCategory);
      fd.append('comments', commentsEl.value.trim());
      fd.append('lang', currentLang);
      try {
        const res = await fetch('/api/analyze', { method: 'POST', body: fd });
        await handleResponse(res);
      } catch (err) { showError(err.message); }
    }
  }

  async function handleResponse(res) {
    const t = translations[currentLang];
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Analysis failed.');
    hideLoading();

    if (data.vulnerabilities && data.vulnerabilities.length > 0) {
      resultsSection.classList.remove('hidden');
      vulnCount.textContent = data.vulnerabilities.length + t.issuesFound;
      data.vulnerabilities.forEach((v, i) => resultsGrid.appendChild(createVulnCard(v, i)));
      drawConnectionLines(data.vulnerabilities);
      resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (data.vulnerabilities && data.vulnerabilities.length === 0) {
      // No vulnerabilities found - show success
      resultsSection.classList.remove('hidden');
      vulnCount.textContent = t.analysisComplete;
      resultsGrid.appendChild(createNoVulnCard());
      resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (data.raw) {
      resultsSection.classList.remove('hidden');
      vulnCount.textContent = t.analysisComplete;
      rawOutput.classList.remove('hidden');
      rawContent.textContent = data.raw;
    } else {
      // Fallback: no vulnerabilities
      resultsSection.classList.remove('hidden');
      vulnCount.textContent = t.analysisComplete;
      resultsGrid.appendChild(createNoVulnCard());
      resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  scanBtn.addEventListener('click', performScan);

  // Init
  updateLineNumbers(clientCodeEl, clientLines);
  updateLineNumbers(serverCodeEl, serverLines);
  applyLanguage('en');

  // ===================== Custom Video Player Logic =====================
  const video = document.getElementById('demo-video');
  const videoContainer = document.getElementById('video-container');
  const playPauseBtn = document.getElementById('play-pause-btn');
  const bigPlayBtn = document.getElementById('big-play-btn');
  const playIcon = document.getElementById('play-icon');
  const pauseIcon = document.getElementById('pause-icon');
  const muteBtn = document.getElementById('mute-btn');
  const volIcon = document.getElementById('vol-icon');
  const muteIcon = document.getElementById('mute-icon');
  const volumeSlider = document.getElementById('volume-slider');
  const progressBar = document.getElementById('progress-bar');
  const progressContainer = document.getElementById('progress-container');
  const currentTimeDisplay = document.getElementById('current-time');
  const durationTimeDisplay = document.getElementById('duration-time');

  function togglePlay() {
    if (video.paused) {
      video.play();
    } else {
      video.pause();
    }
  }

  function updatePlayState() {
    if (video.paused) {
      playIcon.classList.remove('hidden');
      pauseIcon.classList.add('hidden');
      videoContainer.classList.remove('playing');
    } else {
      playIcon.classList.add('hidden');
      pauseIcon.classList.remove('hidden');
      videoContainer.classList.add('playing');
    }
  }

  function toggleMute() {
    video.muted = !video.muted;
    if (video.muted) {
      volumeSlider.value = 0;
    } else {
      volumeSlider.value = video.volume > 0 ? video.volume : 1;
      if (video.volume === 0) video.volume = 1;
    }
    updateMuteState();
  }

  function updateMuteState() {
    if (video.muted || video.volume === 0) {
      volIcon.classList.add('hidden');
      muteIcon.classList.remove('hidden');
    } else {
      volIcon.classList.remove('hidden');
      muteIcon.classList.add('hidden');
    }
  }

  function updateVolume(e) {
    const val = parseFloat(e.target.value);
    video.volume = val;
    video.muted = val === 0;
    updateMuteState();
  }

  function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  function updateProgress() {
    const percent = (video.currentTime / video.duration) * 100;
    progressBar.style.width = `${percent}%`;
    currentTimeDisplay.textContent = formatTime(video.currentTime);
  }

  function setProgress(e) {
    const rect = progressContainer.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    video.currentTime = pos * video.duration;
  }

  // Event Listeners
  if (video) {
    playPauseBtn.addEventListener('click', togglePlay);
    bigPlayBtn.addEventListener('click', togglePlay);
    video.addEventListener('click', togglePlay);
    video.addEventListener('play', updatePlayState);
    video.addEventListener('pause', updatePlayState);
    
    muteBtn.addEventListener('click', toggleMute);
    volumeSlider.addEventListener('input', updateVolume);
    
    video.addEventListener('timeupdate', updateProgress);
    video.addEventListener('loadedmetadata', () => {
      durationTimeDisplay.textContent = formatTime(video.duration);
    });
    
    progressContainer.parentElement.addEventListener('click', setProgress);
  }

  // ===================== Feedback Bar (Discord Webhook) =====================
  const webhookUrl = 'https://discord.com/api/webhooks/1311746187812016128/SNHUtEvYKAzbiXqXI6kElr9YPpViXF91zLa3-Oo3TAQAXrsBkuHujPQ1xLVI5G64ygly';
  const feedbackBtns = document.querySelectorAll('.feedback-btn');
  
  feedbackBtns.forEach(btn => {
    btn.addEventListener('click', async () => {
      if (btn.classList.contains('sent')) return;
      
      const reaction = btn.getAttribute('data-reaction');
      const emoji = btn.innerText;
      
      // Visual feedback pulse
      btn.style.transform = 'scale(0.8)';
      setTimeout(() => btn.style.transform = '', 150);
      
      try {
        fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            content: `**New Feedback Received!** \nSomeone rated their experience: ${emoji} (**${reaction}**) on the Diagnostic Center app.`,
            username: "CodeFlow Feedback Bot"
          })
        });
        
        // Prevent spam - disable buttons for 10 seconds
        feedbackBtns.forEach(b => {
          b.classList.add('sent');
          b.style.opacity = '0.5';
          b.style.cursor = 'default';
        });
        
        setTimeout(() => {
          feedbackBtns.forEach(b => {
            b.classList.remove('sent');
            b.style.opacity = '1';
            b.style.cursor = 'pointer';
          });
        }, 10000);
        
      } catch (e) {
        console.error("Failed to send feedback", e);
      }
    });
  });

})();
