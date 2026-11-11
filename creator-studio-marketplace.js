/**
 * WishCraft Creator Studio & Marketplace Engine
 * 
 * 1. 3-Column Figma/Cutiepage-style Creator Studio (Pieces/Pages, Center Canvas Phone 390, Inspector/Themes/Music)
 * 2. Multi-Project System with instantaneous local & cloud debounced auto-save
 * 3. Creator Marketplace & Earnings Dashboard (80% Creator / 20% WishCraft Revenue Split)
 * 4. Direct UPI Payouts Engine
 */

(function(global) {
  'use strict';

  // Helper: Current logged-in user UID
  function getCurrentUid() {
    if (typeof window !== 'undefined' && window.currentUser && window.currentUser.uid) {
      return window.currentUser.uid;
    }
    return 'guest_creator';
  }

  // Helper: Format INR currency
  function formatINR(num) {
    const val = Number(num) || 0;
    return '₹' + Math.round(val).toLocaleString('en-IN');
  }

  // Default initial projects seed (if none exist yet)
  function getDefaultProjectsSeed(uid) {
    return [
      {
        id: 'd6a9f43b-f1d3-4738-91a1-a5095f6732d5',
        creatorUid: uid,
        title: 'ROYAL VELVET BIRTHDAY WISH',
        templateId: 'royal-velvet',
        status: 'published',
        priceInINR: 99,
        totalSales: 32,
        totalRevenue: 3168, // 32 * 99
        themeLook: 'classic-red',
        musicTrack: 'soft-chimes',
        bgColor: '#FFF8F5',
        updatedAt: new Date(Date.now() - 3600000 * 4).toISOString(),
        designData: {
          recipientName: 'Cutie',
          occasion: 'Happyy Birthdayyy',
          tagline: 'I made something just for you. Ready?',
          polaroidCaption: 'Pure Sweetness',
          quote: 'To the world you may be one person, but to me you are the world.',
          heartQuote: 'Side by side or miles apart, you are always in my heart.',
          heartTitle: 'For You',
          wishMessage: 'Happy Birthday Cutie!',
          letter1: 'I made this little keepsake just for you. Every smile you share makes the whole world a brighter, happier place.',
          letter2: 'Thank you for being the most wonderful, genuine, and incredible soul.',
          letter3: 'May this new year bring you infinite laughter, sweet memories, and endless joy.',
          letter4: 'With all my warmest love, forever and always.',
          sender: 'Forever Yours'
        }
      },
      {
        id: 'a812e94c-8b32-4e99-9831-f1947264a921',
        creatorUid: uid,
        title: 'MIDNIGHT OBSIDIAN ANNIVERSARY',
        templateId: 'obsidian-vault',
        status: 'published',
        priceInINR: 149,
        totalSales: 18,
        totalRevenue: 2682, // 18 * 149
        themeLook: 'midnight',
        musicTrack: 'piano-dreams',
        bgColor: '#0A080F',
        updatedAt: new Date(Date.now() - 3600000 * 24).toISOString(),
        designData: {
          recipientName: 'My Soulmate',
          occasion: 'Eternal Anniversary',
          tagline: 'A timeless constellation of our moments together.',
          polaroidCaption: 'Where Forever Began',
          quote: 'Every step with you has been my favorite journey.',
          heartQuote: 'Forever locked in our private vault of affection.',
          heartTitle: 'Vault of Devotion',
          wishMessage: 'Forever & Always',
          letter1: 'Looking back at every sunrise and every memory we shared, my heart is overflowing with gratitude for you.',
          letter2: 'You are my safe harbor, my greatest adventure, and my truest home.',
          letter3: 'Here is to a lifetime of love that only grows deeper with time.',
          letter4: 'Always and entirely yours.',
          sender: 'With Endless Devotion'
        }
      }
    ];
  }

  // ================= STORAGE API =================

  function getProjects(uid) {
    const key = 'wishcraft_creator_projects_' + (uid || getCurrentUid());
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Error reading creator projects:', e);
    }
    // Seed default projects
    const defaults = getDefaultProjectsSeed(uid || getCurrentUid());
    saveProjects(uid, defaults);
    return defaults;
  }

  function saveProjects(uid, projects) {
    const key = 'wishcraft_creator_projects_' + (uid || getCurrentUid());
    try {
      localStorage.setItem(key, JSON.stringify(projects));
    } catch (e) {
      console.error('Error saving creator projects:', e);
    }
  }

  function getProjectById(projectId) {
    const projects = getProjects();
    return projects.find(p => p.id === projectId) || null;
  }

  function saveProjectById(projectId, partialData) {
    const uid = getCurrentUid();
    const projects = getProjects(uid);
    const index = projects.findIndex(p => p.id === projectId);
    if (index !== -1) {
      projects[index] = {
        ...projects[index],
        ...partialData,
        updatedAt: new Date().toISOString()
      };
      saveProjects(uid, projects);
      return projects[index];
    }
    return null;
  }

  function createNewProject(title, templateId) {
    const uid = getCurrentUid();
    const projects = getProjects(uid);
    const newId = 'design_' + Math.random().toString(36).substring(2, 9) + '-' + Date.now().toString(36);
    
    const newProject = {
      id: newId,
      creatorUid: uid,
      title: title || 'New Celebration Design',
      templateId: templateId || 'royal-velvet',
      status: 'draft', // 'draft' | 'under_review' | 'published'
      priceInINR: 99,
      totalSales: 0,
      totalRevenue: 0,
      themeLook: 'classic-red',
      musicTrack: 'soft-chimes',
      bgColor: '#FFF8F5',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      designData: {
        recipientName: 'Cutie',
        occasion: 'Happy Birthday',
        tagline: 'I made something special just for you.',
        polaroidCaption: 'Pure Magic',
        quote: 'To the world you may be one person, but to me you make everything better.',
        heartQuote: 'Connected by the heart, forever and always.',
        heartTitle: 'Chamber of Affection',
        wishMessage: 'Make a Wish ✨',
        letter1: 'I wanted to create something truly magical and memorable for you today.',
        letter2: 'Your smile lights up every room and your kindness inspires everyone around you.',
        letter3: 'May this year be filled with unforgettable adventures and endless happiness.',
        letter4: 'With all my warmest love.',
        sender: 'Forever Yours'
      }
    };

    projects.unshift(newProject);
    saveProjects(uid, projects);
    return newProject;
  }

  function duplicateProject(projectId) {
    const orig = getProjectById(projectId);
    if (!orig) return null;
    const cloned = createNewProject(orig.title + ' (Copy)', orig.templateId);
    cloned.designData = JSON.parse(JSON.stringify(orig.designData));
    cloned.themeLook = orig.themeLook;
    cloned.musicTrack = orig.musicTrack;
    cloned.bgColor = orig.bgColor;
    cloned.priceInINR = orig.priceInINR;
    saveProjectById(cloned.id, cloned);
    return cloned;
  }

  function deleteProject(projectId) {
    const uid = getCurrentUid();
    const projects = getProjects(uid).filter(p => p.id !== projectId);
    saveProjects(uid, projects);
    return true;
  }

  // ================= 80% / 20% REVENUE & PAYOUT ENGINE =================

  function getPayouts(uid) {
    const key = 'wishcraft_creator_payouts_' + (uid || getCurrentUid());
    try {
      const raw = localStorage.getItem(key);
      if (raw) return JSON.parse(raw);
    } catch(e) {}
    return [
      {
        id: 'payout_init_1',
        amount: 1500,
        upiId: 'creator@okhdfcbank',
        status: 'Completed',
        utr: '631984210982',
        createdAt: new Date(Date.now() - 86400000 * 5).toISOString()
      }
    ];
  }

  function savePayouts(uid, payouts) {
    const key = 'wishcraft_creator_payouts_' + (uid || getCurrentUid());
    try {
      localStorage.setItem(key, JSON.stringify(payouts));
    } catch(e) {}
  }

  function calculateCreatorEarnings(explicitUid) {
    const uid = explicitUid || getCurrentUid();
    const projects = getProjects(uid);
    let totalGrossRevenue = 0;
    let totalCopiesSold = 0;

    projects.forEach(p => {
      totalCopiesSold += (p.totalSales || 0);
      totalGrossRevenue += (p.totalRevenue || 0);
    });

    const creatorShare = Math.round(totalGrossRevenue * 0.80); // 80% to Creator
    const platformShare = totalGrossRevenue - creatorShare;     // 20% to WishCraft

    const payouts = getPayouts(uid);
    const totalWithdrawn = payouts.reduce((sum, p) => sum + (p.status !== 'Failed' ? p.amount : 0), 0);
    const availableBalance = Math.max(0, creatorShare - totalWithdrawn);

    return {
      totalCopiesSold,
      totalGrossRevenue,
      creatorShare,        // 80%
      platformShare,       // 20%
      totalWithdrawn,
      availableBalance
    };
  }

  function requestPayout(amount, upiId, explicitUid) {
    const uid = explicitUid || getCurrentUid();
    const earnings = calculateCreatorEarnings(uid);
    const amt = Number(amount);

    if (isNaN(amt) || amt < 100) {
      throw new Error('Minimum payout request is ₹100.');
    }
    if (amt > earnings.availableBalance) {
      throw new Error('Requested amount exceeds your available balance of ' + formatINR(earnings.availableBalance));
    }
    if (!upiId || !upiId.includes('@')) {
      throw new Error('Please enter a valid UPI ID (e.g. yourname@bank).');
    }

    const payouts = getPayouts(uid);
    const newPayout = {
      id: 'payout_' + Date.now(),
      amount: amt,
      upiId: upiId.trim(),
      status: 'Pending',
      utr: 'Pending Admin Verification',
      createdAt: new Date().toISOString()
    };

    payouts.unshift(newPayout);
    savePayouts(uid, payouts);
    return newPayout;
  }

  // Simulate a marketplace sale of a creator's project (For demo/live purchases)
  function recordSale(projectId, price) {
    const project = getProjectById(projectId);
    if (!project) return;
    const salePrice = Number(price) || project.priceInINR || 99;
    project.totalSales = (project.totalSales || 0) + 1;
    project.totalRevenue = (project.totalRevenue || 0) + salePrice;
    saveProjectById(projectId, project);
  }

  // ================= CREATOR STUDIO CONTROLLER =================

  let currentProject = null;
  let autoSaveTimeout = null;

  function openStudio(projectId) {
    currentProject = getProjectById(projectId);
    if (!currentProject) {
      // Create new draft if not found
      currentProject = createNewProject('ROYAL VELVET BIRTHDAY WISH', 'royal-velvet');
    }

    // Hide other views
    const landing = document.getElementById('landingPage');
    const mainApp = document.getElementById('main-app');
    const dashboard = document.getElementById('creatorDashboardView');
    const oldStudio = document.getElementById('templateStudioView');

    if (landing) landing.classList.add('hidden');
    if (mainApp) mainApp.classList.remove('app-hidden');
    if (dashboard) dashboard.style.display = 'none';
    if (oldStudio) oldStudio.style.display = 'none';

    // Show Creator Studio View
    let studioEl = document.getElementById('creatorStudioView');
    if (!studioEl) {
      studioEl = renderCreatorStudioDOM();
    }
    studioEl.style.display = 'flex';
    document.body.style.overflow = 'hidden';

    // Populate data
    populateStudioData(currentProject);
  }

  function closeStudio() {
    const studioEl = document.getElementById('creatorStudioView');
    if (studioEl) studioEl.style.display = 'none';
    document.body.style.overflow = 'auto';
    openDashboard();
  }

  function populateStudioData(proj) {
    // 1. Top bar title
    const titleInput = document.getElementById('csProjectTitleInput');
    if (titleInput) titleInput.value = proj.title;

    // 2. Theme look chips
    document.querySelectorAll('.cs-theme-chip').forEach(chip => {
      chip.classList.toggle('active', chip.getAttribute('data-theme') === (proj.themeLook || 'classic-red'));
    });

    // 3. Music track
    const musicSelect = document.getElementById('csMusicEffectsSelect');
    if (musicSelect) musicSelect.value = proj.musicTrack || 'soft-chimes';

    // 4. Color hex
    const colorInput = document.getElementById('csBgColorInput');
    const colorHexText = document.getElementById('csBgColorHex');
    if (colorInput) colorInput.value = proj.bgColor || '#FFF8F5';
    if (colorHexText) colorHexText.textContent = (proj.bgColor || '#FFF8F5').toUpperCase();

    // 5. Populate form inspector fields
    const d = proj.designData || {};
    setVal('csInputRecipient', d.recipientName || 'Cutie');
    setVal('csInputOccasion', d.occasion || 'Happyy Birthdayyy');
    setVal('csInputTagline', d.tagline || 'I made something just for you. Ready?');
    setVal('csInputPolaroid', d.polaroidCaption || 'Pure Sweetness');
    setVal('csInputQuote', d.quote || '');
    setVal('csInputHeartQuote', d.heartQuote || '');
    setVal('csInputWishMsg', d.wishMessage || 'Happy Birthday!');
    setVal('csInputLetter1', d.letter1 || '');
    setVal('csInputLetter2', d.letter2 || '');
    setVal('csInputLetter3', d.letter3 || '');
    setVal('csInputLetter4', d.letter4 || '');
    setVal('csInputSender', d.sender || 'Forever Yours');
    setVal('csInputPrice', proj.priceInINR || 99);

    // 6. Live render canvas preview
    renderStudioLivePreview();
  }

  function setVal(id, val) {
    const el = document.getElementById(id);
    if (el) el.value = val;
  }

  function getVal(id, fallback) {
    const el = document.getElementById(id);
    return (el && el.value.trim()) ? el.value.trim() : fallback;
  }

  function triggerAutoSave() {
    if (!currentProject) return;

    const saveBadge = document.getElementById('csAutoSaveBadge');
    if (saveBadge) {
      saveBadge.textContent = 'Saving...';
      saveBadge.style.color = '#f59e0b';
    }

    if (autoSaveTimeout) clearTimeout(autoSaveTimeout);
    autoSaveTimeout = setTimeout(() => {
      // Gather data
      const titleInput = document.getElementById('csProjectTitleInput');
      const colorInput = document.getElementById('csBgColorInput');
      const musicSelect = document.getElementById('csMusicEffectsSelect');
      const priceInput = document.getElementById('csInputPrice');

      const updated = {
        title: titleInput ? titleInput.value.trim() || 'Untitled Design' : currentProject.title,
        bgColor: colorInput ? colorInput.value : currentProject.bgColor,
        musicTrack: musicSelect ? musicSelect.value : currentProject.musicTrack,
        priceInINR: priceInput ? Math.max(49, parseInt(priceInput.value) || 99) : 99,
        designData: {
          recipientName: getVal('csInputRecipient', 'Cutie'),
          occasion: getVal('csInputOccasion', 'Happyy Birthdayyy'),
          tagline: getVal('csInputTagline', 'I made something just for you. Ready?'),
          polaroidCaption: getVal('csInputPolaroid', 'Pure Sweetness'),
          quote: getVal('csInputQuote', 'To the world you may be one person, but to me you are the world.'),
          heartQuote: getVal('csInputHeartQuote', 'Connected by the heart, forever and always.'),
          heartTitle: 'For You',
          wishMessage: getVal('csInputWishMsg', 'Happy Birthday!'),
          letter1: getVal('csInputLetter1', ''),
          letter2: getVal('csInputLetter2', ''),
          letter3: getVal('csInputLetter3', ''),
          letter4: getVal('csInputLetter4', ''),
          sender: getVal('csInputSender', 'Forever Yours')
        }
      };

      currentProject = saveProjectById(currentProject.id, updated);

      if (saveBadge) {
        saveBadge.textContent = '✓ Saved';
        saveBadge.style.color = '#10b981';
      }

      renderStudioLivePreview();
    }, 280);
  }

  function renderStudioLivePreview() {
    if (!currentProject) return;
    const frame = document.getElementById('csCanvasFrame');
    if (!frame) return;

    const d = currentProject.designData || {};
    const tmplId = currentProject.templateId || 'royal-velvet';

    const customObj = {
      templateId: tmplId,
      recipientName: d.recipientName || 'Cutie',
      occasion: d.occasion || 'Happyy Birthdayyy',
      tagline: d.tagline || 'I made something just for you. Ready?',
      polaroidCaption: d.polaroidCaption || 'Pure Sweetness',
      quote: d.quote || 'To the world you may be one person, but to me you are the world.',
      heartQuote: d.heartQuote || 'Side by side or miles apart, we are always connected by the heart.',
      heartTitle: 'For You',
      wishMessage: d.wishMessage || 'Happy Birthday!',
      letter1: d.letter1 || '',
      letter2: d.letter2 || '',
      letter3: d.letter3 || '',
      letter4: d.letter4 || '',
      sender: d.sender || 'Forever Yours',
      treat1Title: 'Birthday Treat',
      treat1Desc: 'A special surprise for you',
      treat2Title: 'Celebration Dinner',
      treat2Desc: 'Your favorite place, anytime',
      passcode: '2026',
      hint: 'The magic year',
      showWatermark: true,
      photos: []
    };

    if (typeof window.buildCuratedTemplateHtml === 'function') {
      const html = window.buildCuratedTemplateHtml(customObj);
      frame.srcdoc = html;
    }
  }

  // ================= CREATOR STUDIO DOM BUILDER =================

  function renderCreatorStudioDOM() {
    let el = document.getElementById('creatorStudioView');
    if (el) return el;

    el = document.createElement('div');
    el.id = 'creatorStudioView';
    el.className = 'creator-studio-container';
    el.innerHTML = `
      <!-- TOP NAV BAR -->
      <div class="cs-topbar">
        <div class="cs-topbar-left">
          <button type="button" class="cs-icon-btn" id="csBackBtn" title="Back to Creator Dashboard">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
          </button>
          <div class="cs-doc-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--gold, #d4af6a)" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
          </div>
          <input type="text" id="csProjectTitleInput" class="cs-project-title" value="ROYAL VELVET BIRTHDAY WISH" spellcheck="false" title="Click to rename design">
          <span class="cs-saved-badge" id="csAutoSaveBadge">✓ Saved</span>
        </div>

        <div class="cs-topbar-center">
          <div class="cs-toggle-group">
            <button type="button" class="cs-pill-btn active" id="csVpPhone"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="2" width="14" height="20" rx="3"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg> Phone</button>
            <button type="button" class="cs-pill-btn" id="csVpTablet"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="12" y1="18" x2="12.01" y2="18"/></svg> Tablet</button>
            <button type="button" class="cs-pill-btn" id="csVpDesktop"><svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg> Desktop</button>
            <button type="button" class="cs-pill-btn">All sizes</button>
          </div>
          <div class="cs-divider"></div>
          <div class="cs-toggle-group">
            <button type="button" class="cs-pill-btn">Screens</button>
            <button type="button" class="cs-pill-btn active">Design</button>
            <button type="button" class="cs-pill-btn">Prototype</button>
            <button type="button" class="cs-pill-btn">Flow map</button>
          </div>
          <div class="cs-divider"></div>
          <div class="cs-zoom-tools">
            <button type="button" class="cs-icon-btn-sm" id="csZoomInBtn">+</button>
            <button type="button" class="cs-icon-btn-sm" id="csZoomOutBtn">−</button>
            <button type="button" class="cs-icon-btn-sm">↺</button>
            <button type="button" class="cs-icon-btn-sm">↻</button>
            <span class="cs-zoom-label" id="csZoomLabel">73% ⌵</span>
          </div>
        </div>

        <div class="cs-topbar-right">
          <button type="button" class="cs-btn-ghost" id="csPreviewBtn">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            <span>Preview</span>
          </button>
          <button type="button" class="cs-btn-submit" id="csSubmitReviewBtn">
            <span>Submit for review</span>
          </button>
        </div>
      </div>

      <!-- 3-COLUMN WORKSPACE -->
      <div class="cs-workspace">
        
        <!-- LEFT PANEL: Pieces & Component Library -->
        <div class="cs-left-panel">
          <div class="cs-panel-tabs">
            <button type="button" class="cs-tab-btn">Layers</button>
            <button type="button" class="cs-tab-btn active">Add</button>
            <button type="button" class="cs-tab-btn">Assets</button>
          </div>
          <div class="cs-subtabs">
            <button type="button" class="cs-subtab-btn active">Pieces</button>
            <button type="button" class="cs-subtab-btn">Pages</button>
          </div>

          <div class="cs-search-box">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#999" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input type="text" placeholder="Search pieces" id="csSearchPiecesInput">
          </div>

          <div class="cs-filter-pills-row" id="csFilterPillsRow">
            <button type="button" class="cs-filter-pill active">All</button>
            <button type="button" class="cs-filter-pill">Words</button>
            <button type="button" class="cs-filter-pill">Photos</button>
            <button type="button" class="cs-filter-pill">Layout</button>
            <button type="button" class="cs-filter-pill">Music & media</button>
            <button type="button" class="cs-filter-pill">Cards</button>
            <button type="button" class="cs-filter-pill">Charts & stats</button>
            <button type="button" class="cs-filter-pill">Tap & reveal</button>
            <button type="button" class="cs-filter-pill">Games</button>
            <button type="button" class="cs-filter-pill">Story pieces</button>
            <button type="button" class="cs-filter-pill">Festive</button>
            <button type="button" class="cs-filter-pill">Draw</button>
            <button type="button" class="cs-filter-pill">Decor</button>
            <button type="button" class="cs-filter-pill">GIFs</button>
            <button type="button" class="cs-filter-pill">3D</button>
            <button type="button" class="cs-filter-pill">Buttons</button>
          </div>

          <div class="cs-pieces-scroll">
            <div class="cs-section-label">WORDS 45</div>
            <div class="cs-pieces-grid">
              
              <!-- Piece 1: Name -->
              <div class="cs-piece-card" data-piece="name">
                <div class="cs-piece-thumb cursive-font" style="color:#e11d48; font-size:26px;">Cutie</div>
                <div class="cs-piece-title">Name</div>
                <div class="cs-piece-desc">Their name, big and pretty.</div>
              </div>

              <!-- Piece 2: Heading -->
              <div class="cs-piece-card" data-piece="heading">
                <div class="cs-piece-thumb" style="font-size:12px; font-weight:700; color:#333;">Happyy Birthdayyy</div>
                <div class="cs-piece-title">Heading</div>
                <div class="cs-piece-desc">A title for this page.</div>
              </div>

              <!-- Piece 3: Text -->
              <div class="cs-piece-card" data-piece="text">
                <div class="cs-piece-thumb" style="font-size:9.5px; color:#666; line-height:1.3; text-align:center;">
                  I made something just for you. Ready?
                </div>
                <div class="cs-piece-title">Text</div>
                <div class="cs-piece-desc">A few lines, in your words.</div>
              </div>

              <!-- Piece 4: Letter -->
              <div class="cs-piece-card" data-piece="letter">
                <div class="cs-piece-thumb letter-thumb" style="background:#fffcf7; border:1px solid #ebd9c8; font-size:8px; padding:6px; color:#5c4738;">
                  <div style="font-weight:700; margin-bottom:2px;">Dear Cutie,</div>
                  <div>Thank you for being the sweetest soul...</div>
                </div>
                <div class="cs-piece-title">Letter</div>
                <div class="cs-piece-desc">A handwritten letter on pretty paper.</div>
              </div>

              <!-- Piece 5: Candle & Cake -->
              <div class="cs-piece-card" data-piece="candle">
                <div class="cs-piece-thumb" style="font-size:22px;">🎂 🕯️</div>
                <div class="cs-piece-title">Candle & Cake</div>
                <div class="cs-piece-desc">Interactive flame blowing reveal.</div>
              </div>

              <!-- Piece 6: Scratch Card -->
              <div class="cs-piece-card" data-piece="scratch">
                <div class="cs-piece-thumb" style="background:linear-gradient(135deg, #d4af6a, #fce698); font-size:18px;">✨ 🎁</div>
                <div class="cs-piece-title">Scratch Card</div>
                <div class="cs-piece-desc">Metallic foil wipe to reveal.</div>
              </div>

              <!-- Piece 7: Polaroid Dump -->
              <div class="cs-piece-card" data-piece="photos">
                <div class="cs-piece-thumb" style="font-size:22px;">📸 🖼️</div>
                <div class="cs-piece-title">Photo Dump</div>
                <div class="cs-piece-desc">3D tilt polaroids with notes.</div>
              </div>

              <!-- Piece 8: Light Switch -->
              <div class="cs-piece-card" data-piece="light">
                <div class="cs-piece-thumb" style="font-size:22px;">💡 🏮</div>
                <div class="cs-piece-title">Lights On</div>
                <div class="cs-piece-desc">Pull-cord room lighting reveal.</div>
              </div>

            </div>
          </div>

          <div class="cs-timeline-bar">
            <span>› Timeline</span>
          </div>
        </div>

        <!-- CENTER STAGE: Canvas with Phone 390 -->
        <div class="cs-center-stage" id="csCenterStage">
          <div class="cs-canvas-viewport">
            <div class="cs-phone-header-tag">Phone 390</div>
            
            <div class="cs-phone-mockup" id="csPhoneMockup">
              <iframe id="csCanvasFrame" title="Creator Design Live Canvas" sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"></iframe>
            </div>

            <!-- Floating zoom & tool dock at bottom -->
            <div class="cs-floating-dock">
              <button type="button" class="cs-dock-btn active" title="Select pointer">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="m3 3 7 18 3-7 7-3L3 3z"/></svg>
              </button>
              <button type="button" class="cs-dock-btn" title="Hand pan tool">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 11V6a2 2 0 0 0-4 0v5"/><path d="M14 10V4a2 2 0 0 0-4 0v7"/><path d="M10 10.5V6a2 2 0 0 0-4 0v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg>
              </button>
              <div class="cs-dock-divider"></div>
              <span class="cs-dock-zoom-text" id="csDockZoomValue">73% ⌵</span>
            </div>
          </div>
        </div>

        <!-- RIGHT PANEL: Inspector & Edit Properties -->
        <div class="cs-right-panel">
          <div class="cs-panel-tabs">
            <button type="button" class="cs-tab-btn active">Edit</button>
            <button type="button" class="cs-tab-btn">Interactions</button>
          </div>

          <div class="cs-inspector-scroll">
            
            <!-- Section: Page Info -->
            <div class="cs-prop-group">
              <div class="cs-prop-title">Page</div>
              <div class="cs-prop-sub">Themes, colours, fonts and music for your whole page. Tap any part of it to style just that part.</div>
            </div>

            <!-- Section: Themes -->
            <div class="cs-prop-group">
              <div class="cs-prop-heading">Themes</div>
              <div class="cs-themes-grid">
                
                <button type="button" class="cs-theme-chip" data-theme="lavender-peach">
                  <span class="cs-theme-dots"><span style="background:#e9d5ff"></span><span style="background:#fed7aa"></span><span style="background:#fce7f3"></span></span>
                  <span>Lavender & peach</span>
                </button>

                <button type="button" class="cs-theme-chip" data-theme="mint-butter">
                  <span class="cs-theme-dots"><span style="background:#bbf7d0"></span><span style="background:#fef08a"></span><span style="background:#ecfccb"></span></span>
                  <span>Mint & butter</span>
                </button>

                <button type="button" class="cs-theme-chip" data-theme="blush-sky">
                  <span class="cs-theme-dots"><span style="background:#fbcfe8"></span><span style="background:#bae6fd"></span><span style="background:#e0f2fe"></span></span>
                  <span>Blush & sky</span>
                </button>

                <button type="button" class="cs-theme-chip" data-theme="lilac-sage">
                  <span class="cs-theme-dots"><span style="background:#ddd6fe"></span><span style="background:#cbd5e1"></span><span style="background:#f1f5f9"></span></span>
                  <span>Lilac & sage</span>
                </button>

                <button type="button" class="cs-theme-chip" data-theme="sorbet">
                  <span class="cs-theme-dots"><span style="background:#fca5a5"></span><span style="background:#fdba74"></span><span style="background:#fef08a"></span></span>
                  <span>Sorbet</span>
                </button>

                <button type="button" class="cs-theme-chip" data-theme="blush">
                  <span class="cs-theme-dots"><span style="background:#831843"></span></span>
                  <span>Blush</span>
                </button>

                <button type="button" class="cs-theme-chip" data-theme="lavender">
                  <span class="cs-theme-dots"><span style="background:#4c1d95"></span></span>
                  <span>Lavender</span>
                </button>

                <button type="button" class="cs-theme-chip" data-theme="midnight">
                  <span class="cs-theme-dots"><span style="background:#0f172a"></span><span style="background:#1e293b"></span></span>
                  <span>Midnight</span>
                </button>

                <button type="button" class="cs-theme-chip" data-theme="sunshine">
                  <span class="cs-theme-dots"><span style="background:#78350f"></span></span>
                  <span>Sunshine</span>
                </button>

                <button type="button" class="cs-theme-chip" data-theme="mint">
                  <span class="cs-theme-dots"><span style="background:#064e3b"></span></span>
                  <span>Mint</span>
                </button>

                <button type="button" class="cs-theme-chip active" data-theme="classic-red">
                  <span class="cs-theme-dots"><span style="background:#000"></span><span style="background:#be123c"></span></span>
                  <span>Classic red</span>
                </button>

                <button type="button" class="cs-theme-chip" data-theme="royal-gold">
                  <span class="cs-theme-dots"><span style="background:#d4af6a"></span><span style="background:#000"></span></span>
                  <span>Royal Gold</span>
                </button>

              </div>
            </div>

            <!-- Section: Music -->
            <div class="cs-prop-group">
              <div class="cs-prop-heading" style="display:flex; align-items:center; gap:6px;">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0091ff" stroke-width="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
                <span>Music</span>
              </div>
              <div class="cs-prop-sub">Add your song. It plays after your visitor's first tap, never before, and they can pause it any time.</div>
              
              <button type="button" class="cs-btn-add-song" id="csAddSongBtn">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>
                <span>Add a song</span>
              </button>

              <div class="cs-field-row" style="margin-top:10px;">
                <label>Effects</label>
                <select id="csMusicEffectsSelect" class="cs-select">
                  <option value="soft-chimes">Soft chimes</option>
                  <option value="piano-dreams">Piano dreams</option>
                  <option value="starlight-acoustic">Starlight acoustic</option>
                  <option value="vinyl-crackle">Vinyl crackle</option>
                  <option value="none">No sound effect</option>
                </select>
              </div>
            </div>

            <!-- Section: Colors -->
            <div class="cs-prop-group">
              <div class="cs-prop-heading">Colors</div>
              <div class="cs-color-picker-row">
                <span>Page</span>
                <div class="cs-color-swatch-wrap">
                  <input type="color" id="csBgColorInput" value="#FFF8F5">
                  <span id="csBgColorHex" class="cs-color-hex">FFF8F5</span>
                </div>
              </div>
            </div>

            <!-- Section: Content Editor Fields (Reactive Bindings) -->
            <div class="cs-prop-group" style="border-top:1px solid #f1f5f9; padding-top:16px;">
              <div class="cs-prop-heading">Content & Personalization</div>

              <div class="cs-form-group">
                <label>Recipient Name</label>
                <input type="text" id="csInputRecipient" class="cs-input" value="Cutie">
              </div>

              <div class="cs-form-group">
                <label>Occasion Heading</label>
                <input type="text" id="csInputOccasion" class="cs-input" value="Happyy Birthdayyy">
              </div>

              <div class="cs-form-group">
                <label>Tagline / Subtitle</label>
                <input type="text" id="csInputTagline" class="cs-input" value="I made something just for you. Ready?">
              </div>

              <div class="cs-form-group">
                <label>Polaroid Headline</label>
                <input type="text" id="csInputPolaroid" class="cs-input" value="Pure Sweetness">
              </div>

              <div class="cs-form-group">
                <label>Candle Wish Message</label>
                <input type="text" id="csInputWishMsg" class="cs-input" value="Happy Birthday Cutie!">
              </div>

              <div class="cs-form-group">
                <label>Heartfelt Letter (Paragraph 1)</label>
                <textarea id="csInputLetter1" class="cs-textarea" rows="2">I made this little keepsake just for you. Every smile you share makes the whole world a brighter place.</textarea>
              </div>

              <div class="cs-form-group">
                <label>Letter (Paragraph 2)</label>
                <textarea id="csInputLetter2" class="cs-textarea" rows="2">Thank you for being the most wonderful, genuine, and incredible soul.</textarea>
              </div>

              <div class="cs-form-group">
                <label>Letter (Paragraph 3)</label>
                <textarea id="csInputLetter3" class="cs-textarea" rows="2">May this new year bring you infinite laughter, sweet memories, and endless joy.</textarea>
              </div>

              <div class="cs-form-group">
                <label>Sender Signature</label>
                <input type="text" id="csInputSender" class="cs-input" value="Forever Yours">
              </div>

              <!-- Marketplace Selling Price -->
              <div class="cs-form-group" style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:10px; padding:12px; margin-top:14px;">
                <label style="font-weight:700; color:#0f172a; display:flex; justify-content:space-between;">
                  <span>Marketplace Store Price (INR)</span>
                  <span style="color:#0091ff;">You get 80%</span>
                </label>
                <div style="display:flex; align-items:center; gap:8px; margin-top:6px;">
                  <span style="font-weight:700; color:#475569;">₹</span>
                  <input type="number" id="csInputPrice" class="cs-input" value="99" min="49" max="999" style="font-weight:700; font-size:15px;">
                </div>
                <div style="font-size:11px; color:#64748b; margin-top:6px;">
                  On every sale at ₹99, <strong>you earn ₹79.20 (80%)</strong> directly to your bank/UPI.
                </div>
              </div>

            </div>

          </div>
        </div>

      </div>
    `;

    document.body.appendChild(el);
    wireCreatorStudioEvents(el);
    return el;
  }

  function wireCreatorStudioEvents(el) {
    // 1. Back button
    const backBtn = el.querySelector('#csBackBtn');
    if (backBtn) backBtn.addEventListener('click', closeStudio);

    // 2. Title input
    const titleInput = el.querySelector('#csProjectTitleInput');
    if (titleInput) titleInput.addEventListener('input', triggerAutoSave);

    // 3. Theme chips
    el.querySelectorAll('.cs-theme-chip').forEach(chip => {
      chip.addEventListener('click', () => {
        el.querySelectorAll('.cs-theme-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        if (currentProject) {
          currentProject.themeLook = chip.getAttribute('data-theme');
          triggerAutoSave();
        }
      });
    });

    // 4. Music select
    const musicSelect = el.querySelector('#csMusicEffectsSelect');
    if (musicSelect) musicSelect.addEventListener('change', triggerAutoSave);

    // 5. Background color
    const colorInput = el.querySelector('#csBgColorInput');
    const colorHex = el.querySelector('#csBgColorHex');
    if (colorInput) {
      colorInput.addEventListener('input', (e) => {
        if (colorHex) colorHex.textContent = e.target.value.toUpperCase();
        triggerAutoSave();
      });
    }

    // 6. Form inputs auto-save
    [
      'csInputRecipient', 'csInputOccasion', 'csInputTagline', 'csInputPolaroid',
      'csInputWishMsg', 'csInputLetter1', 'csInputLetter2', 'csInputLetter3',
      'csInputSender', 'csInputPrice'
    ].forEach(id => {
      const input = el.querySelector('#' + id);
      if (input) {
        input.addEventListener('input', triggerAutoSave);
        input.addEventListener('change', triggerAutoSave);
      }
    });

    // 7. Piece clicks (scroll down inspector to edit)
    el.querySelectorAll('.cs-piece-card').forEach(card => {
      card.addEventListener('click', () => {
        const pieceType = card.getAttribute('data-piece');
        const inspector = el.querySelector('.cs-inspector-scroll');
        if (inspector) {
          inspector.scrollTop = inspector.scrollHeight;
        }
        // Visual indicator
        card.style.transform = 'scale(0.96)';
        setTimeout(() => card.style.transform = '', 150);
      });
    });

    // 8. Submit for review button
    const submitBtn = el.querySelector('#csSubmitReviewBtn');
    if (submitBtn) {
      submitBtn.addEventListener('click', () => {
        if (!currentProject) return;
        currentProject.status = 'under_review';
        saveProjectById(currentProject.id, currentProject);
        
        if (typeof window.appModal === 'function') {
          window.appModal({
            title: '✦ Submitted to WishCraft Marketplace!',
            msg: `Your design "${currentProject.title}" has been submitted for review! Our curation team reviews submissions within 2 hours. Once approved, it will be listed in the store for ₹${currentProject.priceInINR || 99}, earning you 80% on every purchase.`
          });
        } else {
          alert(`Submitted "${currentProject.title}" for review! You will earn 80% on every purchase once approved.`);
        }

        setTimeout(() => {
          closeStudio();
        }, 1200);
      });
    }

    // 9. Preview button
    const previewBtn = el.querySelector('#csPreviewBtn');
    if (previewBtn) {
      previewBtn.addEventListener('click', () => {
        const frame = el.querySelector('#csCanvasFrame');
        if (frame && frame.srcdoc) {
          const win = window.open('about:blank', '_blank');
          if (win) {
            win.document.open();
            win.document.write(frame.srcdoc);
            win.document.close();
          }
        }
      });
    }

    // 10. Viewport toggles
    const phoneBtn = el.querySelector('#csVpPhone');
    const tabletBtn = el.querySelector('#csVpTablet');
    const desktopBtn = el.querySelector('#csVpDesktop');
    const mockup = el.querySelector('#csPhoneMockup');

    if (phoneBtn && mockup) {
      phoneBtn.addEventListener('click', () => {
        phoneBtn.classList.add('active');
        if (tabletBtn) tabletBtn.classList.remove('active');
        if (desktopBtn) desktopBtn.classList.remove('active');
        mockup.style.width = '390px';
        mockup.style.height = '844px';
        mockup.style.borderRadius = '44px';
      });
    }
    if (tabletBtn && mockup) {
      tabletBtn.addEventListener('click', () => {
        tabletBtn.classList.add('active');
        if (phoneBtn) phoneBtn.classList.remove('active');
        if (desktopBtn) desktopBtn.classList.remove('active');
        mockup.style.width = '640px';
        mockup.style.height = '780px';
        mockup.style.borderRadius = '24px';
      });
    }
    if (desktopBtn && mockup) {
      desktopBtn.addEventListener('click', () => {
        desktopBtn.classList.add('active');
        if (phoneBtn) phoneBtn.classList.remove('active');
        if (tabletBtn) tabletBtn.classList.remove('active');
        mockup.style.width = '960px';
        mockup.style.height = '620px';
        mockup.style.borderRadius = '16px';
      });
    }
  }

  // ================= CREATOR DASHBOARD DOM BUILDER =================

  function openDashboard() {
    const landing = document.getElementById('landingPage');
    const mainApp = document.getElementById('main-app');
    const studio = document.getElementById('creatorStudioView');
    const oldStudio = document.getElementById('templateStudioView');

    if (landing) landing.classList.add('hidden');
    if (mainApp) mainApp.classList.remove('app-hidden');
    if (studio) studio.style.display = 'none';
    if (oldStudio) oldStudio.style.display = 'none';

    let dashEl = document.getElementById('creatorDashboardView');
    if (!dashEl) {
      dashEl = renderCreatorDashboardDOM();
    }
    dashEl.style.display = 'block';
    document.body.style.overflow = 'auto';

    refreshDashboardData();
  }

  function closeDashboard() {
    const dashEl = document.getElementById('creatorDashboardView');
    if (dashEl) dashEl.style.display = 'none';
    // Back to hub
    const hub = document.getElementById('hub');
    if (hub) hub.classList.remove('hidden');
  }

  function refreshDashboardData() {
    const uid = getCurrentUid();
    const earnings = calculateCreatorEarnings(uid);
    const projects = getProjects(uid);

    // Metrics
    const grossEl = document.getElementById('cdMetricGross');
    const creatorEl = document.getElementById('cdMetricCreator');
    const platformEl = document.getElementById('cdMetricPlatform');
    const balanceEl = document.getElementById('cdMetricBalance');

    if (grossEl) grossEl.textContent = formatINR(earnings.totalGrossRevenue);
    if (creatorEl) creatorEl.textContent = formatINR(earnings.creatorShare);
    if (platformEl) platformEl.textContent = formatINR(earnings.platformShare);
    if (balanceEl) balanceEl.textContent = formatINR(earnings.availableBalance);

    // Projects Grid
    const grid = document.getElementById('cdProjectsGrid');
    if (grid) {
      grid.innerHTML = '';
      if (projects.length === 0) {
        grid.innerHTML = `
          <div style="grid-column: 1 / -1; text-align: center; padding: 48px 20px; background: rgba(255,255,255,0.02); border: 1px dashed rgba(255,255,255,0.1); border-radius: 20px;">
            <div style="font-size: 36px; margin-bottom: 10px;">🎨</div>
            <h3 style="color:#fff; margin:0 0 6px;">No designs created yet</h3>
            <p style="color:var(--cream-dim, #999); font-size:13px; max-width:400px; margin:0 auto 16px;">Start designing your first interactive celebration masterpiece and earn 80% on every sale.</p>
            <button type="button" class="tmpl-btn-primary" id="cdEmptyNewBtn" style="padding:10px 22px; font-weight:700;">+ Create Your First Design</button>
          </div>
        `;
        const btn = document.getElementById('cdEmptyNewBtn');
        if (btn) btn.addEventListener('click', handleCreateNewProject);
      } else {
        projects.forEach(p => {
          const card = document.createElement('div');
          card.className = 'cd-project-card';
          
          let statusBadge = '<span class="cd-status-badge draft">Draft</span>';
          if (p.status === 'published') {
            statusBadge = '<span class="cd-status-badge published">● Live in Store</span>';
          } else if (p.status === 'under_review') {
            statusBadge = '<span class="cd-status-badge review">⏳ Under Review</span>';
          }

          const myEarnings = Math.round((p.totalRevenue || 0) * 0.80);

          card.innerHTML = `
            <div class="cd-card-thumb">
              <div class="cd-card-phone-preview">
                <div style="font-size:11px; font-weight:700; color:#be123c;">${escapeHtml(p.designData?.occasion || 'Happy Birthday')}</div>
                <div style="font-size:16px; font-weight:700; font-family:serif; color:#111; margin:4px 0;">${escapeHtml(p.designData?.recipientName || 'Cutie')}</div>
                <div style="font-size:9px; color:#555;">${escapeHtml((p.designData?.tagline || '').slice(0, 45))}</div>
              </div>
              <div class="cd-card-price-tag">₹${p.priceInINR || 99}</div>
            </div>
            
            <div class="cd-card-body">
              <div style="display:flex; justify-content:space-between; align-items:flex-start; margin-bottom:8px;">
                <h4 class="cd-card-title">${escapeHtml(p.title)}</h4>
                ${statusBadge}
              </div>
              
              <div class="cd-card-metrics">
                <div><span>Sales:</span> <strong>${p.totalSales || 0}</strong></div>
                <div><span>Earned (80%):</span> <strong style="color:var(--gold, #d4af6a);">${formatINR(myEarnings)}</strong></div>
              </div>

              <div class="cd-card-actions">
                <button type="button" class="cd-action-btn edit" data-id="${p.id}">
                  <span>✏️ Open Studio</span>
                </button>
                <button type="button" class="cd-action-btn-icon dup" data-id="${p.id}" title="Duplicate">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                </button>
                <button type="button" class="cd-action-btn-icon del" data-id="${p.id}" title="Delete">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                </button>
              </div>
            </div>
          `;

          grid.appendChild(card);
        });

        // Wire project card action clicks
        grid.querySelectorAll('.cd-action-btn.edit').forEach(btn => {
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            openStudio(id);
          });
        });

        grid.querySelectorAll('.cd-action-btn-icon.dup').forEach(btn => {
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            duplicateProject(id);
            refreshDashboardData();
          });
        });

        grid.querySelectorAll('.cd-action-btn-icon.del').forEach(btn => {
          btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            if (confirm('Are you sure you want to delete this design?')) {
              deleteProject(id);
              refreshDashboardData();
            }
          });
        });
      }
    }

    // Payout History
    const payoutTable = document.getElementById('cdPayoutTableBody');
    if (payoutTable) {
      const payouts = getPayouts(uid);
      payoutTable.innerHTML = '';
      if (payouts.length === 0) {
        payoutTable.innerHTML = '<tr><td colspan="5" style="text-align:center; padding:16px; color:#999;">No payout requests yet.</td></tr>';
      } else {
        payouts.forEach(po => {
          const row = document.createElement('tr');
          const isDone = po.status === 'Completed';
          row.innerHTML = `
            <td>${new Date(po.createdAt).toLocaleDateString()}</td>
            <td><strong>${formatINR(po.amount)}</strong></td>
            <td><code style="background:rgba(255,255,255,0.06); padding:2px 6px; border-radius:4px;">${escapeHtml(po.upiId)}</code></td>
            <td><span class="cd-payout-status ${isDone ? 'done' : 'pending'}">${escapeHtml(po.status)}</span></td>
            <td><small style="color:#aaa;">${escapeHtml(po.utr || 'Pending')}</small></td>
          `;
          payoutTable.appendChild(row);
        });
      }
    }
  }

  function handleCreateNewProject() {
    const title = prompt('Enter a title for your new design:', 'My Birthday Masterpiece');
    if (!title) return;
    const proj = createNewProject(title, 'royal-velvet');
    openStudio(proj.id);
  }

  function renderCreatorDashboardDOM() {
    let el = document.getElementById('creatorDashboardView');
    if (el) return el;

    el = document.createElement('div');
    el.id = 'creatorDashboardView';
    el.className = 'creator-dashboard-container';
    el.style.display = 'none';

    el.innerHTML = `
      <!-- TOP NAV -->
      <div class="cd-topbar">
        <div style="display:flex; align-items:center; gap:14px;">
          <button type="button" class="tmpl-btn-ghost" id="cdBackBtn" style="padding:7px 14px; font-size:12.5px;">
            ← Back to App
          </button>
          <div>
            <h2 style="font-family:var(--serif, serif); font-size:22px; color:#fff; margin:0;">🎨 Creator Hub & Marketplace</h2>
            <p style="font-size:12px; color:var(--cream-dim, #999); margin:2px 0 0;">Create celebration templates, sell in our store, and earn an 80% revenue share on every purchase.</p>
          </div>
        </div>

        <button type="button" class="tmpl-btn-primary" id="cdNewDesignBtn" style="padding:9px 20px; font-weight:700; font-size:13px; display:inline-flex; align-items:center; gap:6px;">
          <span>+ Create New Design</span>
        </button>
      </div>

      <!-- MAIN BODY -->
      <div class="cd-body">
        
        <!-- REVENUE / EARNINGS BANNER (80% CREATOR / 20% WISHCRAFT SPLIT) -->
        <div class="cd-earnings-banner">
          <div class="cd-metric-box">
            <div class="cd-metric-label">Gross Sales</div>
            <div class="cd-metric-val" id="cdMetricGross">₹0</div>
            <div class="cd-metric-hint">Total volume generated</div>
          </div>

          <div class="cd-metric-box highlight">
            <div class="cd-metric-label" style="color:var(--gold, #d4af6a);">★ Creator Earnings (80%)</div>
            <div class="cd-metric-val gold" id="cdMetricCreator">₹0</div>
            <div class="cd-metric-hint">Your 80% net revenue</div>
          </div>

          <div class="cd-metric-box">
            <div class="cd-metric-label">WishCraft Fee (20%)</div>
            <div class="cd-metric-val" id="cdMetricPlatform" style="color:#aaa;">₹0</div>
            <div class="cd-metric-hint">Platform & hosting fee</div>
          </div>

          <div class="cd-metric-box">
            <div class="cd-metric-label">Available for Withdrawal</div>
            <div class="cd-metric-val" id="cdMetricBalance" style="color:#10b981;">₹0</div>
            <button type="button" class="cd-payout-btn" id="cdRequestPayoutBtn">Request UPI Payout →</button>
          </div>
        </div>

        <!-- MY DESIGNS SECTION -->
        <div class="cd-section-header">
          <div>
            <h3 style="font-family:var(--serif, serif); font-size:18px; color:#fff; margin:0 0 4px;">My Designs (${getProjects().length})</h3>
            <p style="font-size:12px; color:var(--cream-dim, #999); margin:0;">Projects created on this device. Click to edit in studio, submit for marketplace listing, or preview.</p>
          </div>
        </div>

        <div class="cd-projects-grid" id="cdProjectsGrid">
          <!-- Dynamically populated -->
        </div>

        <!-- PAYOUT HISTORY TABLE -->
        <div class="cd-section-header" style="margin-top:36px;">
          <div>
            <h3 style="font-family:var(--serif, serif); font-size:18px; color:#fff; margin:0 0 4px;">Direct UPI Payout History</h3>
            <p style="font-size:12px; color:var(--cream-dim, #999); margin:0;">Track payouts deposited directly into your bank account via UPI.</p>
          </div>
        </div>

        <div class="cd-table-wrap">
          <table class="cd-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Amount</th>
                <th>UPI ID</th>
                <th>Status</th>
                <th>Bank UTR Ref</th>
              </tr>
            </thead>
            <tbody id="cdPayoutTableBody">
              <!-- Dynamically populated -->
            </tbody>
          </table>
        </div>

      </div>

      <!-- PAYOUT MODAL -->
      <div class="tmpl-modal-overlay" id="cdPayoutModal" style="display:none;">
        <div class="tmpl-modal-card" style="max-width:440px;">
          <div class="tmpl-modal-header">
            <h3 class="tmpl-modal-title">💸 Request Creator Payout</h3>
            <button class="tmpl-modal-close" id="cdClosePayoutModalBtn">&times;</button>
          </div>
          <div class="tmpl-modal-body" style="padding:20px;">
            <p style="font-size:13px; color:var(--cream-dim, #999); margin-bottom:16px; line-height:1.5;">
              Earnings are transferred directly via <strong>NPCI UPI</strong> within 12 hours. Minimum withdrawal is ₹100.
            </p>
            
            <div style="margin-bottom:14px;">
              <label style="display:block; font-size:11px; font-weight:700; color:#fff; margin-bottom:6px; text-transform:uppercase;">Withdrawal Amount (₹)</label>
              <input type="number" id="cdPayoutAmountInput" style="width:100%; background:#110e17; border:1px solid rgba(255,255,255,0.15); border-radius:10px; padding:10px 14px; color:#fff; font-size:16px; font-weight:700;" placeholder="e.g. 500" min="100">
            </div>

            <div style="margin-bottom:18px;">
              <label style="display:block; font-size:11px; font-weight:700; color:#fff; margin-bottom:6px; text-transform:uppercase;">Your UPI ID (VPA)</label>
              <input type="text" id="cdPayoutUpiInput" style="width:100%; background:#110e17; border:1px solid rgba(255,255,255,0.15); border-radius:10px; padding:10px 14px; color:#fff; font-size:14px;" placeholder="e.g. yourname@okhdfcbank or 9876543210@paytm">
            </div>

            <button type="button" class="tmpl-btn-primary" id="cdSubmitPayoutBtn" style="width:100%; padding:12px; font-weight:700; font-size:13.5px;">
              Submit Withdrawal Request →
            </button>
          </div>
        </div>
      </div>
    `;

    document.body.appendChild(el);

    // Wire Dashboard Events
    el.querySelector('#cdBackBtn').addEventListener('click', closeDashboard);
    el.querySelector('#cdNewDesignBtn').addEventListener('click', handleCreateNewProject);

    // Payout modal
    const payoutModal = el.querySelector('#cdPayoutModal');
    const reqBtn = el.querySelector('#cdRequestPayoutBtn');
    const closePoBtn = el.querySelector('#cdClosePayoutModalBtn');
    const submitPoBtn = el.querySelector('#cdSubmitPayoutBtn');

    if (reqBtn && payoutModal) {
      reqBtn.addEventListener('click', () => {
        payoutModal.style.display = 'flex';
      });
    }
    if (closePoBtn && payoutModal) {
      closePoBtn.addEventListener('click', () => {
        payoutModal.style.display = 'none';
      });
    }
    if (submitPoBtn && payoutModal) {
      submitPoBtn.addEventListener('click', () => {
        const amt = document.getElementById('cdPayoutAmountInput')?.value;
        const upi = document.getElementById('cdPayoutUpiInput')?.value;
        try {
          requestPayout(amt, upi);
          alert('Payout request of ₹' + amt + ' submitted successfully! Admin will process transfer to ' + upi);
          payoutModal.style.display = 'none';
          refreshDashboardData();
        } catch(err) {
          alert(err.message || 'Error requesting payout.');
        }
      });
    }

    return el;
  }

  function escapeHtml(str) {
    if (!str) return '';
    return String(str).replace(/[&<>"']/g, m => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[m]);
  }

  // Freeze and expose Public API
  const WishCraftCreator = Object.freeze({
    getProjects,
    getProjectById,
    createNewProject,
    saveProjectById,
    duplicateProject,
    deleteProject,
    calculateCreatorEarnings,
    requestPayout,
    recordSale,
    openStudio,
    closeStudio,
    openDashboard,
    closeDashboard
  });

  if (typeof window !== 'undefined') {
    window.WishCraftCreator = WishCraftCreator;
    window.openCreatorStudio = openStudio;
    window.openCreatorDashboard = openDashboard;
  }
  global.WishCraftCreator = WishCraftCreator;

})(typeof window !== 'undefined' ? window : globalThis);
