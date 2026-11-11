/**
 * WishCraft Studio — Proprietary Curated Template Engine
 * Template: Liquid Glass // Velvet Memory Realm (Edition 05 - Ultra-Premium Masterpiece)
 * (C) WishCraft. All Rights Reserved. Tamper-Protected Flagship Module.
 */
(function(global) {
  'use strict';

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str).replace(/[&<>"']/g, function(m) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[m];
    });
  }

  function buildVelvetGlassTemplateHtml(custom) {
    const c = Object.assign({
      recipientName: "Divya",
      senderName: "Forever Yours",
      occasion: "Birthday & Keepsake Premiere",
      tagline: "An Experience For Someone Special • Forever",
      estDate: "12 OCT 2011",
      estSubtitle: "EST. 12 OCT 2011 • MEMORY VAULT",
      vowChapter: "CHAPTER 03 // VOW",
      vowQuote: "Having a best friend like you makes the whole journey of life vastly more rich, velvet, and unforgettable.",
      polaroidCaption: "Divya Edition",
      polaroidQuote: "To the coolest, most iconic bestie — the one and only true Diva. ✨👑",
      scratchGift1Name: "Luxury Nail & Spa Session",
      scratchGift1Note: "Full custom manicure, gel extensions & luxury pamper day!",
      scratchGift2Name: "Designer Lip Gloss & Treat",
      scratchGift2Note: "Exclusive designer cosmetics & favorite sweet treats!",
      timelineTitle: "The Timeline",
      timelineEst: "Chronicle • Est. 12.10.2011",
      targetDateTime: "2011-10-12T13:24:00",
      birthDay: 12,
      birthMonth: "October",
      birthYear: 2011,
      candleHeading: "12 OCTOBER 2011 • CEREMONY",
      candleInstruction: "Tap the flame to make a wish",
      candleRevealTitle: "Happpyyy Birthdayyy",
      candleWishMessage: "May this year bring you endless victories, boundless laughter, and everything your fierce heart desires.",
      passcode: "121011",
      passcodeHint: "Day of Birth (DDMMYY) — 121011",
      bloomTag: "CELESTIAL BLOOM // SOVEREIGN BOND",
      bloomTitle: "A Light That Never Fades",
      bloomMessage: "Every stardust particle across this universe sparkles in admiration of your presence.",
      letterTitle: "Dear Divya,",
      letterP1: "You are not just an incredible person in my life; you bring a warmth, laughter, and rare brilliance that makes every single day vastly more colorful.",
      letterP2: "From our quietest conversations to our biggest milestones, having you along for the journey is one of the greatest blessings imaginable.",
      letterP3: "Always stay the fierce, genuine, radiant soul that you are. May all your dreams unfold with effortless grace and triumph.",
      letterQuestion: "And in the end, I have a small question 🙈<br><em>Are you today’s date?</em>",
      letterAnswer: "Coz you are a solid 12/10! ✨",
      signature: "Happy Birthday!",
      closingNote: "With Love & Utmost Respect",
      keepsakeTitle: "Best Friend Lifetime Pass",
      keepsakeSubtitle: "THIS PRESTIGIOUS PASS IS PROUDLY CONFERRED UPON",
      musicUrl: "khat.mp3",
      photos: [],
      showWatermark: true,
      disabledScenes: []
    }, custom || {});

    // Support fallback property aliases
    if (custom) {
      if (custom.sender && !custom.senderName) c.senderName = custom.sender;
      if (custom.quote && !custom.vowQuote) c.vowQuote = custom.quote;
      if (custom.wishMessage && !custom.candleWishMessage) c.candleWishMessage = custom.wishMessage;
      if (custom.heartQuote && !custom.letterP1) c.letterP1 = custom.heartQuote;
      if (custom.letter1 && !custom.letterP1) c.letterP1 = custom.letter1;
      if (custom.letter2 && !custom.letterP2) c.letterP2 = custom.letter2;
      if (custom.letter3 && !custom.letterP3) c.letterP3 = custom.letter3;
      if (custom.letter4 && !custom.letterQuestion) c.letterQuestion = custom.letter4;
      if (custom.treat1Title) c.scratchGift1Name = custom.treat1Title;
      if (custom.treat1Desc) c.scratchGift1Note = custom.treat1Desc;
      if (custom.treat2Title) c.scratchGift2Name = custom.treat2Title;
      if (custom.treat2Desc) c.scratchGift2Note = custom.treat2Desc;
      if (custom.heartTitle) c.keepsakeTitle = custom.heartTitle;
      if (custom.passcode) c.passcode = custom.passcode;
      if (custom.hint && !custom.passcodeHint) c.passcodeHint = custom.hint;
      if (custom.musicUrl) c.musicUrl = custom.musicUrl;
      const dateVal = custom.startDate || custom.targetDateTime;
      if (dateVal) {
        c.targetDateTime = dateVal;
        try {
          const d = new Date(dateVal);
          if (!isNaN(d.getTime())) {
            const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
            const shortMonths = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
            c.birthDay = d.getDate();
            c.birthMonth = months[d.getMonth()];
            c.birthYear = d.getFullYear();
            c.estDate = `${d.getDate()} ${shortMonths[d.getMonth()]} ${d.getFullYear()}`;
            c.estSubtitle = `EST. ${c.estDate} • MEMORY VAULT`;
            c.timelineEst = `Chronicle • Est. ${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
            c.candleHeading = `${d.getDate()} ${shortMonths[d.getMonth()]} ${d.getFullYear()} • CEREMONY`;
          }
        } catch(e) {}
      }
    }

    const disabledSet = new Set((c.disabledScenes || []).map(Number));

    // Carousel photos fallback
    const carouselImages = [];
    for (let i = 0; i < 6; i++) {
      if (c.photos && c.photos[i]) {
        carouselImages.push(c.photos[i]);
      } else {
        carouselImages.push(""); // Will render luxury fallback graphic
      }
    }

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>${escapeHtml(c.recipientName)} • Liquid Glass Experience</title>
  <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@1,6..96,700;1,6..96,800&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600;1,700&family=Poppins:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&family=Montserrat:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js"><\/script>
  <style>
    :root {
      --primary-burgundy: #a8234c;
      --secondary-burgundy: #7a1534;
      --deep-burgundy: #14050b;
      --bg-deep: #0e0307;
      --accent-cream: #fffcf6;
      --accent-gold: #dfb67a;
      --gold-glow: #ffe3a8;
      --coffee-caramel: #8f5a3e;
      --glass-border: rgba(223, 182, 122, 0.35);
      --scan-fill: 0%;
      --scan-fill-raw: 0;
    }

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      -webkit-tap-highlight-color: transparent;
      user-select: none;
    }

    html, body {
      width: 100%;
      height: 100%;
      overflow: hidden;
      background-color: var(--bg-deep);
      font-family: 'Poppins', sans-serif;
      color: #ffffff;
      position: relative;
    }

    /* Fixed Liquid Ambient Glows */
    .vg-bg-container {
      position: fixed;
      top: 0; left: 0; width: 100vw; height: 100vh;
      z-index: 1;
      overflow: hidden;
      pointer-events: none;
    }

    .vg-blob {
      position: absolute;
      filter: blur(60px);
      opacity: 0.65;
      animation: vgFloat 16s infinite alternate ease-in-out;
      will-change: transform, border-radius;
    }

    .vg-blob-1 {
      width: 80vw; max-width: 520px;
      height: 80vw; max-height: 520px;
      background: linear-gradient(135deg, var(--secondary-burgundy), #420b1c);
      top: -12%; left: -20%;
      border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
      animation: vgLiquid 12s infinite linear, vgFloat 18s infinite alternate;
    }

    .vg-blob-2 {
      width: 90vw; max-width: 620px;
      height: 90vw; max-height: 620px;
      background: linear-gradient(135deg, var(--coffee-caramel), var(--primary-burgundy));
      bottom: -15%; right: -20%;
      border-radius: 60% 40% 30% 70% / 50% 40% 60% 50%;
      animation: vgLiquid 15s infinite linear reverse, vgFloat 22s infinite alternate;
      animation-delay: -3s;
    }

    .vg-particles {
      position: absolute;
      width: 2.5px; height: 2.5px;
      background: var(--gold-glow);
      border-radius: 50%;
      opacity: 0;
      animation: vgParticleUp 5s infinite linear;
    }

    /* Botanical Stylized Corner Floral Stickers */
    .vg-flower {
      position: fixed;
      z-index: 5;
      opacity: 0.65;
      pointer-events: none;
      filter: drop-shadow(0 0 14px rgba(223, 182, 122, 0.35));
    }

    .vg-flower-tl {
      width: 140px; height: 140px;
      top: 2dvh; left: -10px;
      transform: rotate(-25deg);
    }

    .vg-flower-tr {
      width: 130px; height: 130px;
      top: 2dvh; right: -10px;
      transform: rotate(45deg);
    }

    .vg-flower-bl {
      width: 140px; height: 140px;
      bottom: 2dvh; left: -15px;
      transform: rotate(-45deg);
    }

    .vg-flower-br {
      width: 140px; height: 140px;
      bottom: 2dvh; right: -15px;
      transform: rotate(15deg);
    }

    /* Floating Vinyl Music Controller */
    .bg-music-pill {
      position: fixed;
      top: 18px;
      right: 18px;
      z-index: 9999;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 7px 14px 7px 10px;
      background: linear-gradient(135deg, rgba(25, 7, 14, 0.75) 0%, rgba(12, 3, 7, 0.88) 100%);
      backdrop-filter: blur(20px) saturate(180%);
      -webkit-backdrop-filter: blur(20px) saturate(180%);
      border: 1px solid rgba(223, 182, 122, 0.4);
      border-top: 1.5px solid rgba(255, 245, 225, 0.7);
      border-radius: 40px;
      box-shadow: 0 10px 25px rgba(0, 0, 0, 0.7), 0 0 20px rgba(168, 35, 76, 0.35);
      cursor: pointer;
      user-select: none;
      transition: all 0.3s cubic-bezier(0.2, 0.8, 0.2, 1);
    }

    .bg-music-pill:hover {
      transform: scale(1.05);
      border-color: #dfb67a;
      box-shadow: 0 14px 30px rgba(0, 0, 0, 0.85), 0 0 25px rgba(223, 182, 122, 0.5);
    }

    .vinyl-disc {
      width: 24px;
      height: 24px;
      border-radius: 50%;
      background: radial-gradient(circle, #dfb67a 0%, #1a050d 35%, #0d0206 70%, #dfb67a 100%);
      border: 1.5px solid #dfb67a;
      box-shadow: 0 0 10px rgba(223, 182, 122, 0.4);
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    }

    .vinyl-disc::after {
      content: '';
      width: 7px;
      height: 7px;
      background: #a8234c;
      border-radius: 50%;
      border: 1px solid #ffe3a8;
    }

    .vinyl-disc.spin {
      animation: vinylSpin 4s linear infinite;
    }

    @keyframes vinylSpin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    .music-label {
      font-family: 'Space Mono', monospace;
      font-size: 10px;
      letter-spacing: 2px;
      font-weight: 700;
      color: #ffe3a8;
      text-transform: uppercase;
      text-shadow: 0 1px 3px rgba(0,0,0,0.8);
    }

    .music-soundwave {
      display: flex;
      align-items: flex-end;
      gap: 2px;
      height: 12px;
    }

    .soundwave-bar {
      width: 2px;
      height: 100%;
      background: #dfb67a;
      border-radius: 2px;
      transform-origin: bottom;
      animation: soundWaveAnim 1.2s ease-in-out infinite alternate;
    }

    .soundwave-bar:nth-child(1) { animation-delay: 0.1s; height: 60%; }
    .soundwave-bar:nth-child(2) { animation-delay: 0.3s; height: 100%; }
    .soundwave-bar:nth-child(3) { animation-delay: 0.2s; height: 40%; }

    .soundwave-bar.paused {
      animation-play-state: paused;
      transform: scaleY(0.3);
    }

    @keyframes soundWaveAnim {
      0% { transform: scaleY(0.25); }
      100% { transform: scaleY(1); }
    }

    /* Tap-to-Enter Autoplay Curtain */
    #enterCurtain {
      position: fixed;
      top: 0; left: 0; width: 100%; height: 100%;
      z-index: 99998;
      background: rgba(10, 2, 6, 0.90);
      backdrop-filter: blur(25px);
      -webkit-backdrop-filter: blur(25px);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      text-align: center;
      padding: 24px;
      transition: opacity 0.6s ease, visibility 0.6s ease;
    }

    .curtain-play-btn {
      width: 72px; height: 72px;
      border-radius: 50%;
      background: linear-gradient(135deg, #a8234c, #7a1534);
      border: 2px solid #dfb67a;
      box-shadow: 0 0 35px rgba(223, 182, 122, 0.6), inset 0 0 15px rgba(255, 227, 168, 0.5);
      display: flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 24px;
      animation: curtainPulse 2s infinite alternate;
    }

    @keyframes curtainPulse {
      0% { transform: scale(0.96); box-shadow: 0 0 25px rgba(223, 182, 122, 0.4); }
      100% { transform: scale(1.06); box-shadow: 0 0 45px rgba(223, 182, 122, 0.85); }
    }

    /* Multi-Scene Container */
    .experience-scene {
      position: absolute;
      top: 0; left: 0;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 20px;
      opacity: 0;
      pointer-events: none;
      visibility: hidden;
      transform: scale(0.96) translateY(14px);
      transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.6s ease;
      z-index: 10;
    }

    .experience-scene.active {
      opacity: 1;
      pointer-events: auto;
      visibility: visible;
      transform: scale(1) translateY(0);
      z-index: 20;
    }

    /* Common Glass Card Style */
    .glass-card {
      width: 100%;
      max-width: 440px;
      background: rgba(20, 5, 11, 0.64);
      backdrop-filter: blur(34px) saturate(190%);
      -webkit-backdrop-filter: blur(34px) saturate(190%);
      border: 1px solid var(--glass-border);
      border-top: 1.5px solid rgba(255, 252, 246, 0.7);
      border-left: 1px solid rgba(255, 252, 246, 0.45);
      border-radius: 34px;
      padding: 34px 26px;
      text-align: center;
      box-shadow: 0 30px 80px rgba(0, 0, 0, 0.85), 0 0 40px rgba(168, 35, 76, 0.35), inset 0 0 25px rgba(223, 182, 122, 0.12);
      position: relative;
      overflow: hidden;
    }

    /* Luxury Metallic Shimmer Button */
    .glass-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 10px;
      width: 100%;
      max-width: 330px;
      margin: 18px auto 0;
      padding: 15px 28px;
      background: linear-gradient(180deg, rgba(255, 252, 246, 0.12) 0%, rgba(168, 35, 76, 0.3) 100%);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border: 1px solid rgba(223, 182, 122, 0.4);
      border-top: 1.5px solid rgba(255, 252, 246, 0.8);
      border-radius: 50px;
      position: relative;
      overflow: hidden;
      box-shadow: 0 15px 35px rgba(0,0,0,0.65), 0 0 25px rgba(168, 35, 76, 0.35), inset 0 1px 2px rgba(255, 255, 255, 0.6);
      transition: all 0.35s cubic-bezier(0.2, 0.8, 0.2, 1);
      cursor: pointer;
      text-decoration: none;
      color: #fff;
      font-family: 'Poppins', sans-serif;
      font-weight: 700;
      letter-spacing: 1.5px;
      font-size: 12.5px;
      text-transform: uppercase;
    }

    .glass-btn:hover {
      transform: translateY(-2px) scale(1.02);
      border-color: var(--accent-gold);
      box-shadow: 0 20px 45px rgba(0, 0, 0, 0.8), 0 0 35px rgba(223, 182, 122, 0.5);
    }

    .glass-btn:active {
      transform: translateY(1px) scale(0.97);
    }

    .glass-btn span {
      background: linear-gradient(135deg, #ffffff 0%, #ffe8ba 25%, #dfb67a 50%, #ffffff 75%, #b87340 100%);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: textMetalShimmer 6s linear infinite;
    }

    @keyframes textMetalShimmer {
      0% { background-position: 0% center; }
      100% { background-position: 200% center; }
    }

    /* Scene 1: Hero */
    .hero-pretitle {
      font-family: 'Space Mono', monospace;
      font-size: 11px;
      letter-spacing: 4px;
      color: var(--accent-gold);
      text-transform: uppercase;
      margin-bottom: 12px;
    }

    .hero-title {
      font-family: 'Playfair Display', serif;
      font-size: 2.8rem;
      font-weight: 700;
      font-style: italic;
      background: linear-gradient(135deg, #ffffff 20%, var(--accent-gold) 60%, var(--primary-burgundy) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-bottom: 8px;
      letter-spacing: 1px;
      line-height: 1.15;
    }

    .hero-subtitle {
      font-size: 13px;
      color: rgba(255, 252, 246, 0.8);
      letter-spacing: 2px;
      text-transform: uppercase;
      margin-bottom: 24px;
    }

    /* Scene 2: Defrost Polaroid */
    .polaroid-box {
      position: relative;
      width: 100%;
      height: 290px;
      border-radius: 20px;
      overflow: hidden;
      background: rgba(14, 3, 8, 0.75);
      border: 1px solid rgba(223, 182, 122, 0.3);
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      text-align: center;
      margin-bottom: 18px;
    }

    .polaroid-text {
      font-family: 'Playfair Display', serif;
      font-style: italic;
      font-size: 1.35rem;
      color: #fff;
      line-height: 1.45;
    }

    .frost-overlay {
      position: absolute;
      top: 0; left: 0; width: 100%; height: 100%;
      background: rgba(255, 255, 255, 0.12);
      backdrop-filter: blur(24px) saturate(160%);
      -webkit-backdrop-filter: blur(24px) saturate(160%);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: opacity 0.7s ease, visibility 0.7s ease;
      z-index: 10;
    }

    .frost-overlay.cleared {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }

    /* Scene 4: Biometric Scanner (Fingerprint & Thumb Scanner) */
    .scanner-wrap {
      width: 120px;
      height: 120px;
      position: relative;
      margin: 28px auto;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .scanner-outer-ring {
      position: absolute;
      width: 100%;
      height: 100%;
      border-radius: 50%;
      border: 2px solid rgba(223, 182, 122, 0.3);
      transition: all 0.3s ease;
    }

    .scanner-wrap.active .scanner-outer-ring {
      border-color: #dfb67a;
      box-shadow: 0 0 30px rgba(223, 182, 122, 0.6);
      transform: scale(1.08);
    }

    .scanner-fingerprint-icon {
      width: 64px;
      height: 64px;
      stroke: var(--accent-gold);
      fill: none;
      stroke-width: 1.5;
      stroke-linecap: round;
      stroke-linejoin: round;
      transition: all 0.3s ease;
    }

    .scanner-scan-beam {
      position: absolute;
      left: 10%;
      width: 80%;
      height: 2px;
      background: linear-gradient(90deg, transparent, #ffe3a8, #dfb67a, transparent);
      box-shadow: 0 0 12px #ffe3a8;
      opacity: 0;
      pointer-events: none;
      transition: opacity 0.2s ease;
    }

    .scanner-wrap.active .scanner-scan-beam {
      opacity: 1;
      animation: scanBeamMove 1.4s infinite alternate ease-in-out;
    }

    @keyframes scanBeamMove {
      0% { top: 15%; }
      100% { top: 85%; }
    }

    .scan-progress-num {
      font-family: 'Space Mono', monospace;
      font-size: 1.8rem;
      font-weight: 700;
      color: #ffe3a8;
      margin: 12px 0 6px;
    }

    /* Scene 5: Scratch Wishes */
    .scratch-cards-row {
      display: flex;
      flex-direction: column;
      gap: 16px;
      margin-top: 20px;
    }

    .scratch-card-item {
      position: relative;
      height: 120px;
      border-radius: 20px;
      background: rgba(14, 3, 8, 0.85);
      border: 1px solid var(--glass-border);
      overflow: hidden;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 14px;
    }

    .scratch-card-item canvas {
      position: absolute;
      top: 0; left: 0;
      width: 100%; height: 100%;
      border-radius: 20px;
      z-index: 10;
      cursor: crosshair;
    }

    /* Scene 6: Calendar & Elapsed Clock */
    .cal-grid {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 6px;
      margin: 16px 0;
    }

    .cal-day-cell {
      aspect-ratio: 1;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 11px;
      border-radius: 8px;
      color: rgba(255, 252, 246, 0.6);
      background: rgba(255, 255, 255, 0.04);
    }

    .cal-day-cell.highlight-day {
      background: linear-gradient(135deg, #a8234c, #dfb67a);
      color: #fff;
      font-weight: 700;
      box-shadow: 0 0 15px rgba(223, 182, 122, 0.6);
      cursor: pointer;
      animation: calPulse 1.8s infinite alternate;
    }

    @keyframes calPulse {
      0% { transform: scale(0.96); }
      100% { transform: scale(1.08); box-shadow: 0 0 22px rgba(223, 182, 122, 0.9); }
    }

    .elapsed-clock-boxes {
      display: flex;
      gap: 8px;
      justify-content: center;
      margin: 20px 0;
    }

    .time-slot-box {
      flex: 1;
      background: rgba(20, 5, 11, 0.7);
      border: 1px solid var(--glass-border);
      border-radius: 12px;
      padding: 10px 4px;
    }

    .time-val {
      font-family: 'Space Mono', monospace;
      font-size: 1.15rem;
      font-weight: 700;
      color: #ffe3a8;
      display: block;
    }

    .time-lbl {
      font-size: 9.5px;
      letter-spacing: 1.5px;
      color: rgba(255, 252, 246, 0.6);
      text-transform: uppercase;
      margin-top: 3px;
    }

    /* Scene 7: Candle Blowout */
    .candle-scene-stand {
      position: relative;
      width: 140px;
      height: 180px;
      margin: 24px auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-end;
      cursor: pointer;
    }

    .candle-pillar-body {
      width: 38px;
      height: 100px;
      background: linear-gradient(to right, #4a1525, #dfb67a 40%, #2b0b14);
      border-radius: 8px 8px 4px 4px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.7);
    }

    .flame-element {
      width: 20px;
      height: 38px;
      background: radial-gradient(ellipse at bottom, #fff 0%, #ffe3a8 30%, #ff5f56 70%, transparent 95%);
      border-radius: 50% 50% 20% 20% / 60% 60% 40% 40%;
      box-shadow: 0 0 25px #ffe3a8, 0 0 45px rgba(255, 95, 86, 0.7);
      animation: flameWobble 1.5s infinite ease-in-out alternate;
      transform-origin: bottom center;
      margin-bottom: 2px;
      transition: opacity 0.5s ease, transform 0.5s ease;
    }

    .flame-element.extinguished {
      opacity: 0;
      transform: scale(0.2) translateY(-10px);
      pointer-events: none;
    }

    @keyframes flameWobble {
      0% { transform: scale(1) rotate(-2deg); }
      50% { transform: scale(1.06, 0.96) rotate(3deg); }
      100% { transform: scale(0.96, 1.04) rotate(-3deg); }
    }

    /* Scene 8: Security Keypad */
    .keypad-pin-dots {
      display: flex;
      gap: 12px;
      justify-content: center;
      margin: 20px 0;
    }

    .pin-dot {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      border: 1.5px solid rgba(223, 182, 122, 0.5);
      background: transparent;
      transition: all 0.25s ease;
    }

    .pin-dot.active {
      background: var(--accent-gold);
      box-shadow: 0 0 14px rgba(223, 182, 122, 0.8);
      transform: scale(1.15);
    }

    .numpad-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
      max-width: 260px;
      margin: 0 auto;
    }

    .numpad-btn {
      aspect-ratio: 1.25;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(223, 182, 122, 0.3);
      border-radius: 14px;
      color: #fff;
      font-size: 1.2rem;
      font-family: 'Space Mono', monospace;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.2s ease;
    }

    .numpad-btn:hover {
      background: rgba(223, 182, 122, 0.2);
      border-color: #dfb67a;
    }

    .numpad-btn:active {
      transform: scale(0.92);
      background: var(--primary-burgundy);
    }

    /* Scene 10: 3D Memory Carousel Cylinder */
    .carousel-stage {
      width: 220px;
      height: 310px;
      position: relative;
      margin: 20px auto;
      perspective: 1100px;
    }

    .carousel-cylinder {
      width: 100%;
      height: 100%;
      position: absolute;
      transform-style: preserve-3d;
      transition: transform 0.4s ease-out;
      cursor: grab;
    }

    .carousel-cell {
      position: absolute;
      width: 190px;
      height: 270px;
      left: 15px;
      top: 20px;
      background: rgba(20, 5, 11, 0.65);
      backdrop-filter: blur(20px);
      border: 1px solid var(--glass-border);
      border-top: 1.5px solid rgba(255, 252, 246, 0.7);
      border-radius: 22px;
      overflow: hidden;
      box-shadow: 0 15px 45px rgba(0,0,0,0.85), 0 0 25px rgba(168, 35, 76, 0.3);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 14px;
    }

    .carousel-cell img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 16px;
    }

    /* Scene 11: Keepsake Pass & Certificate Modal */
    .cert-modal-backdrop {
      position: fixed;
      top: 0; left: 0; width: 100vw; height: 100vh;
      background: rgba(8, 2, 5, 0.92);
      backdrop-filter: blur(25px);
      -webkit-backdrop-filter: blur(25px);
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 99999;
      padding: 16px;
    }

    .cert-modal-backdrop.open {
      display: flex;
    }

    .cert-card-wrap {
      max-width: 440px;
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      max-height: 94vh;
      overflow-y: auto;
    }

    #certCanvas {
      width: 100%;
      max-width: 360px;
      height: auto;
      border-radius: 16px;
      box-shadow: 0 25px 60px rgba(0,0,0,0.9), 0 0 40px rgba(223, 182, 122, 0.4);
      margin-bottom: 16px;
    }

    /* Keyframes */
    @keyframes vgLiquid {
      0% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
      34% { border-radius: 70% 30% 50% 50% / 30% 30% 70% 70%; }
      67% { border-radius: 100% 60% 60% 100% / 100% 100% 60% 60%; }
      100% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
    }

    @keyframes vgFloat {
      0% { transform: translateY(0px) rotate(0deg); }
      100% { transform: translateY(22px) rotate(5deg); }
    }

    @keyframes vgParticleUp {
      0% { transform: translateY(100vh) scale(0); opacity: 0; }
      20% { opacity: 1; transform: translateY(80dvh) scale(1); }
      80% { opacity: 1; transform: translateY(20dvh) scale(1); }
      100% { transform: translateY(-10dvh) scale(0); opacity: 0; }
    }
  </style>
</head>
<body>

  <!-- Background Ambience -->
  <div class="vg-bg-container">
    <div class="vg-blob vg-blob-1"></div>
    <div class="vg-blob vg-blob-2"></div>
  </div>

  <!-- Corner Stickers -->
  <svg class="vg-flower vg-flower-tl" viewBox="0 0 100 100" fill="none">
    <path d="M50 10C55 25 75 30 90 30C75 35 70 55 70 70C65 55 45 50 30 50C45 45 50 25 50 10Z" stroke="#dfb67a" stroke-width="0.7"/>
    <path d="M50 30C52 38 60 40 68 40C60 42 58 50 58 58C56 50 48 48 40 48C48 46 50 38 50 30Z" stroke="#a8234c" stroke-width="0.7"/>
  </svg>
  <svg class="vg-flower vg-flower-br" viewBox="0 0 100 100" fill="none">
    <path d="M50 10C55 25 75 30 90 30C75 35 70 55 70 70C65 55 45 50 30 50C45 45 50 25 50 10Z" stroke="#dfb67a" stroke-width="0.7"/>
    <circle cx="50" cy="50" r="3" stroke="#ffe3a8" stroke-width="0.7"/>
  </svg>

  <!-- Continuous Music Player -->
  <audio id="continuousAudio" src="${escapeHtml(c.musicUrl || 'khat.mp3')}" loop preload="auto"></audio>

  <!-- Floating Luxury Vinyl Disc Controller -->
  <div class="bg-music-pill" id="musicPill" title="Toggle Music">
    <div class="vinyl-disc" id="vinylDisc"></div>
    <div class="music-soundwave" id="musicSoundwave">
      <div class="soundwave-bar"></div>
      <div class="soundwave-bar"></div>
      <div class="soundwave-bar"></div>
    </div>
    <span class="music-label">KHAT</span>
  </div>

  <!-- Ambient Autoplay Curtain -->
  <div id="enterCurtain">
    <div class="curtain-play-btn">
      <svg viewBox="0 0 24 24" style="width:30px; height:30px; fill:#ffe3a8; margin-left:4px;">
        <path d="M8 5v14l11-7z"/>
      </svg>
    </div>
    <p class="hero-pretitle">AN EXPERIENCE FOR ${escapeHtml(c.recipientName).toUpperCase()}</p>
    <h2 style="font-family:'Playfair Display', serif; font-size:26px; color:#ffffff; font-weight:700; margin-bottom:12px; font-style:italic;">Tap Anywhere to Enter</h2>
    <p style="font-size:12px; color:rgba(255, 245, 225, 0.7); letter-spacing:1.5px; text-transform:uppercase;">Put on headphones & turn volume up 🎧</p>
  </div>

  <!-- ================= SCENE 1: CELESTIAL PREMIERE ================= -->
  <section class="experience-scene active" id="scene1">
    <div class="glass-card">
      <div class="hero-pretitle">${escapeHtml(c.estSubtitle)}</div>
      <h1 class="hero-title">${escapeHtml(c.recipientName)}</h1>
      <p class="hero-subtitle">${escapeHtml(c.tagline)}</p>
      <button type="button" class="glass-btn" onclick="nextScene(2)">
        <span>BEGIN EXPERIENCE &rarr;</span>
      </button>
    </div>
  </section>

  <!-- ================= SCENE 2: DEFROST POLAROID ================= -->
  <section class="experience-scene" id="scene2">
    <div class="glass-card">
      <div class="hero-pretitle">CHAPTER 02 // REVELATION</div>
      <div class="polaroid-box" id="polaroidBox">
        <p class="polaroid-text">${escapeHtml(c.polaroidQuote)}</p>
        <div class="frost-overlay" id="frostOverlay" onclick="defrostCard()">
          <span style="font-size:2rem; margin-bottom:8px;">✨</span>
          <p style="font-size:12px; letter-spacing:2px; text-transform:uppercase; color:#ffe3a8;">Tap to Defrost</p>
        </div>
      </div>
      <h2 style="font-family:'Playfair Display', serif; font-size:1.6rem; color:#fff; font-style:italic; margin-bottom:4px;">${escapeHtml(c.polaroidCaption)}</h2>
      <p style="font-size:11px; letter-spacing:2px; color:rgba(255,255,255,0.6); text-transform:uppercase; margin-bottom:14px;">${escapeHtml(c.estDate)}</p>
      <button type="button" class="glass-btn" id="scene2ContinueBtn" style="display:none;" onclick="nextScene(3)">
        <span>CONTINUE JOURNEY &rarr;</span>
      </button>
    </div>
  </section>

  <!-- ================= SCENE 3: CHAPTER VOW ================= -->
  <section class="experience-scene" id="scene3">
    <div class="glass-card">
      <div class="hero-pretitle">${escapeHtml(c.vowChapter)}</div>
      <span style="font-size:3rem; font-family:'Playfair Display', serif; color:var(--accent-gold); line-height:1; display:block; margin-bottom:12px;">“</span>
      <p style="font-family:'Playfair Display', serif; font-style:italic; font-size:1.4rem; line-height:1.6; color:#fff; margin-bottom:28px;">
        "${escapeHtml(c.vowQuote)}"
      </p>
      <button type="button" class="glass-btn" onclick="nextScene(4)">
        <span>ACCESS SECURITY VAULT &rarr;</span>
      </button>
    </div>
  </section>

  <!-- ================= SCENE 4: BIOMETRIC SCANNER ================= -->
  <section class="experience-scene" id="scene4">
    <div class="glass-card">
      <div class="hero-pretitle">SECURITY CLEARANCE // LEVEL S</div>
      <h2 style="font-family:'Playfair Display', serif; font-size:1.8rem; font-style:italic; color:#fff; margin-bottom:6px;">Biometric Verification</h2>
      <p style="font-size:12px; color:rgba(255,255,255,0.7); letter-spacing:1px; margin-bottom:16px;">Hold thumb or mouse down to calibrate</p>

      <div class="scanner-wrap" id="biometricScanner">
        <div class="scanner-outer-ring"></div>
        <div class="scanner-scan-beam"></div>
        <svg class="scanner-fingerprint-icon" viewBox="0 0 24 24">
          <path d="M12 2a10 10 0 0 0-6.88 2.77A9.87 9.87 0 0 0 2 12c0 2.22.75 4.3 2.05 5.96"/>
          <path d="M19.95 12a9.96 9.96 0 0 0-2-6.05A10 10 0 0 0 12 2"/>
          <path d="M8.56 6.5A7 7 0 0 1 12 5.5a7 7 0 0 1 5 2.13"/>
          <path d="M12 9a4 4 0 0 0-4 4c0 3 1.5 5 4 6.5 2.5-1.5 4-3.5 4-6.5a4 4 0 0 0-4-4z"/>
          <path d="M12 12v3"/>
        </svg>
      </div>

      <div class="scan-progress-num" id="scanProgressText">0%</div>
      <div id="scanFeedback" style="font-size:11px; color:#dfb67a; letter-spacing:2px; text-transform:uppercase;">Calibrating sensor...</div>

      <button type="button" class="glass-btn" id="scene4ContinueBtn" style="display:none;" onclick="nextScene(5)">
        <span>ACCESS GRANTED &bull; ENTER VAULT &rarr;</span>
      </button>
    </div>
  </section>

  <!-- ================= SCENE 5: SCRATCH WISHES ================= -->
  <section class="experience-scene" id="scene5">
    <div class="glass-card">
      <div class="hero-pretitle">&bull; EXCLUSIVE BIRTHDAY TREAT &bull;</div>
      <h2 style="font-family:'Playfair Display', serif; font-size:1.8rem; font-style:italic; color:#fff; margin-bottom:6px;">Wipe For Wish</h2>
      <p style="font-size:12px; color:rgba(255,255,255,0.7); letter-spacing:1px; margin-bottom:12px;">Scratch cards below to reveal surprise gifts</p>

      <div class="scratch-cards-row">
        <!-- Card 1 -->
        <div class="scratch-card-item" id="scratchItem1">
          <span style="font-size:9px; letter-spacing:2px; color:#dfb67a; text-transform:uppercase;">SURPRISE UNLOCKED</span>
          <div style="font-size:1.3rem; margin:4px 0;">💅</div>
          <strong style="color:#fff; font-size:13px;">${escapeHtml(c.scratchGift1Name)}</strong>
          <p style="font-size:11px; color:rgba(255,255,255,0.8);">${escapeHtml(c.scratchGift1Note)}</p>
          <canvas id="scratchCanvas1"></canvas>
        </div>

        <!-- Card 2 -->
        <div class="scratch-card-item" id="scratchItem2">
          <span style="font-size:9px; letter-spacing:2px; color:#dfb67a; text-transform:uppercase;">SURPRISE UNLOCKED</span>
          <div style="font-size:1.3rem; margin:4px 0;">💄</div>
          <strong style="color:#fff; font-size:13px;">${escapeHtml(c.scratchGift2Name)}</strong>
          <p style="font-size:11px; color:rgba(255,255,255,0.8);">${escapeHtml(c.scratchGift2Note)}</p>
          <canvas id="scratchCanvas2"></canvas>
        </div>
      </div>

      <button type="button" class="glass-btn" onclick="nextScene(6)">
        <span>EXPLORE TIMELINE &rarr;</span>
      </button>
    </div>
  </section>

  <!-- ================= SCENE 6: TIMELINE & CLOCK ================= -->
  <section class="experience-scene" id="scene6">
    <div class="glass-card">
      <div class="hero-pretitle">${escapeHtml(c.timelineEst)}</div>
      <h2 style="font-family:'Playfair Display', serif; font-size:1.8rem; font-style:italic; color:#fff; margin-bottom:4px;">${escapeHtml(c.timelineTitle)}</h2>
      <p style="font-size:12px; color:rgba(255,255,255,0.7); letter-spacing:1px; margin-bottom:12px;">Tap your birthday date to unlock the clock ✨</p>

      <!-- Calendar Phase -->
      <div id="calPhaseWrap">
        <div style="font-size:12px; color:#ffe3a8; letter-spacing:2px; text-transform:uppercase; margin-bottom:6px;">${escapeHtml(c.birthMonth)} <span>${c.birthYear}</span></div>
        <div class="cal-grid" id="calGridDays"></div>
      </div>

      <!-- Clock Phase -->
      <div id="clockPhaseWrap" style="display:none;">
        <h3 style="font-family:'Playfair Display', serif; font-style:italic; font-size:1.3rem; color:#fff; margin-bottom:4px;">Time Spent Shining</h3>
        <p style="font-size:10px; color:#dfb67a; letter-spacing:2px;">&bull; SINCE ${escapeHtml(c.estDate)} &bull;</p>
        <div class="elapsed-clock-boxes">
          <div class="time-slot-box"><span class="time-val" id="vgDays">0000</span><span class="time-lbl">Days</span></div>
          <div class="time-slot-box"><span class="time-val" id="vgHours">00</span><span class="time-lbl">Hours</span></div>
          <div class="time-slot-box"><span class="time-val" id="vgMins">00</span><span class="time-lbl">Mins</span></div>
          <div class="time-slot-box"><span class="time-val" id="vgSecs">00</span><span class="time-lbl">Secs</span></div>
        </div>
      </div>

      <button type="button" class="glass-btn" onclick="nextScene(7)">
        <span>MAKE A WISH &rarr;</span>
      </button>
    </div>
  </section>

  <!-- ================= SCENE 7: CANDLE BLOWOUT ================= -->
  <section class="experience-scene" id="scene7">
    <div class="glass-card">
      <div class="hero-pretitle">${escapeHtml(c.candleHeading)}</div>
      <h2 style="font-family:'Playfair Display', serif; font-size:1.8rem; font-style:italic; color:#fff; margin-bottom:6px;">${escapeHtml(c.candleInstruction)}</h2>

      <div class="candle-scene-stand" id="candlePillarWrap" onclick="extinguishCandle()">
        <div class="flame-element" id="candleFlame"></div>
        <div class="candle-pillar-body"></div>
      </div>

      <div id="candleWishReveal" style="display:none; margin-top:14px;">
        <h3 style="font-family:'Playfair Display', serif; font-size:1.5rem; color:#ffe3a8; font-style:italic;">${escapeHtml(c.candleRevealTitle)} ${escapeHtml(c.recipientName)}! ✨</h3>
        <p style="font-size:12px; color:rgba(255,255,255,0.85); line-height:1.6; margin:8px 0 16px;">${escapeHtml(c.candleWishMessage)}</p>
      </div>

      <button type="button" class="glass-btn" onclick="nextScene(8)">
        <span>PROCEED TO CIPHER KEYPAD &rarr;</span>
      </button>
    </div>
  </section>

  <!-- ================= SCENE 8: PASSCODE KEYPAD ================= -->
  <section class="experience-scene" id="scene8">
    <div class="glass-card">
      <div class="hero-pretitle">IDENTITY ACCESS PROTOCOL</div>
      <h2 style="font-family:'Playfair Display', serif; font-size:1.8rem; font-style:italic; color:#fff; margin-bottom:4px;">Enter Secret Passcode</h2>
      <p style="font-size:11px; color:#dfb67a; letter-spacing:1.5px; text-transform:uppercase;">${escapeHtml(c.passcodeHint)}</p>

      <div class="keypad-pin-dots">
        <div class="pin-dot" id="pdot0"></div>
        <div class="pin-dot" id="pdot1"></div>
        <div class="pin-dot" id="pdot2"></div>
        <div class="pin-dot" id="pdot3"></div>
        <div class="pin-dot" id="pdot4"></div>
        <div class="pin-dot" id="pdot5"></div>
      </div>

      <div class="numpad-grid">
        <button type="button" class="numpad-btn" onclick="pressKey('1')">1</button>
        <button type="button" class="numpad-btn" onclick="pressKey('2')">2</button>
        <button type="button" class="numpad-btn" onclick="pressKey('3')">3</button>
        <button type="button" class="numpad-btn" onclick="pressKey('4')">4</button>
        <button type="button" class="numpad-btn" onclick="pressKey('5')">5</button>
        <button type="button" class="numpad-btn" onclick="pressKey('6')">6</button>
        <button type="button" class="numpad-btn" onclick="pressKey('7')">7</button>
        <button type="button" class="numpad-btn" onclick="pressKey('8')">8</button>
        <button type="button" class="numpad-btn" onclick="pressKey('9')">9</button>
        <button type="button" class="numpad-btn" onclick="clearPin()">C</button>
        <button type="button" class="numpad-btn" onclick="pressKey('0')">0</button>
        <button type="button" class="numpad-btn" onclick="deleteDigit()">⌫</button>
      </div>

      <div id="keypadFeedback" style="font-size:11px; color:#ffe3a8; letter-spacing:2px; margin-top:14px; min-height:16px;"></div>

      <button type="button" class="glass-btn" id="scene8ContinueBtn" style="display:none;" onclick="nextScene(9)">
        <span>PASSCODE CONFIRMED &bull; UNLOCK &rarr;</span>
      </button>
    </div>
  </section>

  <!-- ================= SCENE 9: CELESTIAL BLOOM ================= -->
  <section class="experience-scene" id="scene9">
    <div class="glass-card">
      <div class="hero-pretitle">${escapeHtml(c.bloomTag)}</div>
      <h2 style="font-family:'Playfair Display', serif; font-size:2rem; font-style:italic; color:#fff; margin-bottom:12px;">${escapeHtml(c.bloomTitle)}</h2>
      <p style="font-size:13px; color:rgba(255,255,255,0.85); line-height:1.7; margin-bottom:24px;">${escapeHtml(c.bloomMessage)}</p>
      <button type="button" class="glass-btn" onclick="nextScene(10)">
        <span>OPEN MEMORY REALM &rarr;</span>
      </button>
    </div>
  </section>

  <!-- ================= SCENE 10: 3D MEMORY CAROUSEL ================= -->
  <section class="experience-scene" id="scene10">
    <div class="glass-card">
      <div class="hero-pretitle">CHAPTER 10 // MEMORY REALM</div>
      <h2 style="font-family:'Playfair Display', serif; font-size:1.8rem; font-style:italic; color:#fff; margin-bottom:4px;">${escapeHtml(c.recipientName)}'s Realm</h2>
      <p style="font-size:11px; color:rgba(255,255,255,0.7); letter-spacing:1px; margin-bottom:12px;">Drag left/right to rotate glass polaroids</p>

      <div class="carousel-stage">
        <div class="carousel-cylinder" id="carouselCylinder">
          ${carouselImages.map((img, idx) => {
            const angle = idx * 60;
            return `
            <div class="carousel-cell" style="transform: rotateY(${angle}deg) translateZ(210px);">
              ${img ? `<img src="${escapeHtml(img)}" alt="Memory ${idx+1}">` : `
                <span style="font-size:2.2rem; margin-bottom:8px;">💎</span>
                <strong style="font-size:13px; color:#ffe3a8; font-family:'Playfair Display', serif;">Memory ${idx+1}</strong>
                <p style="font-size:10px; color:rgba(255,255,255,0.7); margin-top:4px;">Pure Elegance</p>
              `}
            </div>`;
          }).join('')}
        </div>
      </div>

      <button type="button" class="glass-btn" onclick="nextScene(11)">
        <span>READ FINAL LETTER &rarr;</span>
      </button>
    </div>
  </section>

  <!-- ================= SCENE 11: GRAND FINALE & KEEPSAKE CERTIFICATE ================= -->
  <section class="experience-scene" id="scene11">
    <div class="glass-card" style="max-height:86vh; overflow-y:auto;">
      <div class="hero-pretitle">THE SOVEREIGN KEEPSAKE</div>
      <h2 style="font-family:'Playfair Display', serif; font-size:1.9rem; font-style:italic; color:#fff; margin-bottom:14px;">${escapeHtml(c.letterTitle)}</h2>

      <p style="font-size:13px; color:rgba(255,255,255,0.85); line-height:1.7; margin-bottom:14px; text-align:left;">${escapeHtml(c.letterP1)}</p>
      <p style="font-size:13px; color:rgba(255,255,255,0.85); line-height:1.7; margin-bottom:14px; text-align:left;">${escapeHtml(c.letterP2)}</p>
      <p style="font-size:13px; color:rgba(255,255,255,0.85); line-height:1.7; margin-bottom:18px; text-align:left;">${escapeHtml(c.letterP3)}</p>

      <div style="padding:14px; background:rgba(223,182,122,0.08); border:1px solid rgba(223,182,122,0.25); border-radius:16px; margin-bottom:20px;">
        <p style="font-size:13px; color:#ffe3a8; margin-bottom:6px;">${c.letterQuestion}</p>
        <p style="font-size:15px; font-weight:700; color:#dfb67a;">${c.letterAnswer}</p>
      </div>

      <div style="font-family:'Playfair Display', serif; font-size:1.4rem; font-style:italic; color:#fff;">${escapeHtml(c.signature)}</div>
      <div style="font-size:11px; letter-spacing:2px; color:#dfb67a; text-transform:uppercase; margin-top:4px;">${escapeHtml(c.closingNote)}, ${escapeHtml(c.senderName)}</div>
      <p style="font-size:10px; color:rgba(255,255,255,0.5); letter-spacing:1px; margin:6px 0 20px;">${escapeHtml(c.estDate)} &bull; FOREVER</p>

      <button type="button" class="glass-btn" onclick="openCertificateModal()">
        <span>📜 Save Keepsake Pass</span>
      </button>
      <button type="button" class="glass-btn" style="margin-top:10px;" onclick="fireFinaleConfetti()">
        <span>🎉 Celebrate ${escapeHtml(c.recipientName)}!</span>
      </button>
      <button type="button" class="glass-btn" style="margin-top:10px; opacity:0.8;" onclick="nextScene(1)">
        <span>↺ Replay Experience</span>
      </button>
    </div>
  </section>

  <!-- Keepsake Certificate Modal -->
  <div class="cert-modal-backdrop" id="certModalBackdrop" onclick="closeCertOnBackdrop(event)">
    <div class="cert-card-wrap">
      <canvas id="certCanvas" width="900" height="1200"></canvas>
      <button type="button" class="glass-btn" onclick="downloadKeepsake()">
        <span>💾 Save to Photos</span>
      </button>
      <button type="button" class="glass-btn" style="margin-top:8px; opacity:0.8;" onclick="closeCertModal()">
        <span>✕ Close</span>
      </button>
    </div>
  </div>

  <script>
    // ---------- Haptics ----------
    function triggerHaptic(type = 'light') {
      if ('vibrate' in navigator) {
        try {
          if (type === 'light') navigator.vibrate(18);
          else if (type === 'medium') navigator.vibrate(35);
          else if (type === 'success') navigator.vibrate([25, 45, 30]);
        } catch(e) {}
      }
    }

    // ---------- Background Audio ----------
    const audio = document.getElementById('continuousAudio');
    const pill = document.getElementById('musicPill');
    const disc = document.getElementById('vinylDisc');
    const bars = document.querySelectorAll('.soundwave-bar');
    const curtain = document.getElementById('enterCurtain');

    function updateAudioUI(isPlaying) {
      if (isPlaying) {
        disc.classList.add('spin');
        bars.forEach(b => b.classList.remove('paused'));
      } else {
        disc.classList.remove('spin');
        bars.forEach(b => b.classList.add('paused'));
      }
    }

    function unlockAudio() {
      if (audio) {
        audio.play().then(() => updateAudioUI(true)).catch(() => {});
      }
      if (curtain) {
        curtain.style.opacity = '0';
        setTimeout(() => { curtain.style.visibility = 'hidden'; }, 600);
      }
    }

    if (curtain) {
      curtain.addEventListener('click', unlockAudio, { once: true });
      curtain.addEventListener('touchstart', unlockAudio, { once: true });
    }

    if (pill) {
      pill.addEventListener('click', (e) => {
        e.stopPropagation();
        if (!audio) return;
        if (audio.paused) {
          audio.play().then(() => updateAudioUI(true));
        } else {
          audio.pause();
          updateAudioUI(false);
        }
      });
    }

    // ---------- Navigation & Story Progression ----------
    let currentSceneNum = 1;
    const totalScenes = 11;
    const disabledScenes = new Set(${JSON.stringify(Array.from(disabledSet))});

    window.nextScene = function(target) {
      triggerHaptic('light');
      let nextNum = target !== undefined ? target : (currentSceneNum + 1);
      if (nextNum > totalScenes) nextNum = 1;

      // Skip disabled scenes
      while (disabledScenes.has(nextNum) && nextNum <= totalScenes) {
        nextNum++;
      }
      if (nextNum > totalScenes) nextNum = 1;

      document.querySelectorAll('.experience-scene').forEach(sc => {
        sc.classList.remove('active');
      });

      const nextEl = document.getElementById('scene' + nextNum);
      if (nextEl) {
        nextEl.classList.add('active');
        currentSceneNum = nextNum;
      }

      // Notify parent studio story progression bar
      if (window.parent && typeof window.parent.updateStoryBar === 'function') {
        window.parent.updateStoryBar(nextNum);
      }
    };

    window.goToScene = function(n) {
      window.nextScene(n);
    };

    // ---------- Scene 2: Defrost ----------
    function defrostCard() {
      triggerHaptic('success');
      const frost = document.getElementById('frostOverlay');
      const btn = document.getElementById('scene2ContinueBtn');
      if (frost) frost.classList.add('cleared');
      if (btn) btn.style.display = 'inline-flex';
    }

    // ---------- Scene 4: Biometric Scanner ----------
    const scanner = document.getElementById('biometricScanner');
    const scanText = document.getElementById('scanProgressText');
    const scanFeedback = document.getElementById('scanFeedback');
    const scanContinue = document.getElementById('scene4ContinueBtn');
    let scanProgress = 0;
    let scanInterval = null;

    function startBiometricScan(e) {
      if (e) e.preventDefault();
      if (scanProgress >= 100) return;
      if (scanner) scanner.classList.add('active');
      if (scanFeedback) scanFeedback.textContent = "Authenticating identity...";
      clearInterval(scanInterval);

      scanInterval = setInterval(() => {
        scanProgress += 2.2;
        if (scanProgress >= 100) {
          scanProgress = 100;
          clearInterval(scanInterval);
          completeBiometricScan();
        }
        if (scanText) scanText.textContent = Math.floor(scanProgress) + '%';
      }, 35);
    }

    function cancelBiometricScan() {
      if (scanProgress >= 100) return;
      if (scanner) scanner.classList.remove('active');
      clearInterval(scanInterval);
      if (scanFeedback) scanFeedback.textContent = "Hold thumb down to complete";
      scanInterval = setInterval(() => {
        scanProgress -= 4;
        if (scanProgress <= 0) {
          scanProgress = 0;
          clearInterval(scanInterval);
        }
        if (scanText) scanText.textContent = Math.floor(scanProgress) + '%';
      }, 25);
    }

    function completeBiometricScan() {
      triggerHaptic('success');
      if (scanner) scanner.classList.remove('active');
      if (scanFeedback) scanFeedback.textContent = "Status: Identity Confirmed ✨";
      if (scanContinue) scanContinue.style.display = 'inline-flex';
    }

    if (scanner) {
      scanner.addEventListener('mousedown', startBiometricScan);
      window.addEventListener('mouseup', cancelBiometricScan);
      scanner.addEventListener('touchstart', startBiometricScan, { passive: false });
      window.addEventListener('touchend', cancelBiometricScan);
      window.addEventListener('touchcancel', cancelBiometricScan);
    }

    // ---------- Scene 5: Scratch Pads ----------
    function initScratchPad(canvasId) {
      const cvs = document.getElementById(canvasId);
      if (!cvs) return;
      const ctx = cvs.getContext('2d');
      const w = cvs.offsetWidth || 340;
      const h = cvs.offsetHeight || 120;
      cvs.width = w;
      cvs.height = h;

      // Draw metallic gold frosted scratch cover
      const grad = ctx.createLinearGradient(0, 0, w, h);
      grad.addColorStop(0, '#5a1226');
      grad.addColorStop(0.5, '#dfb67a');
      grad.addColorStop(1, '#3b0b18');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = '#fff';
      ctx.font = '600 11px Poppins, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('✨ SCRATCH TO REVEAL ✨', w / 2, h / 2 + 4);

      let isScratching = false;

      function scratchAt(x, y) {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(x, y, 22, 0, Math.PI * 2);
        ctx.fill();
        triggerHaptic('light');
      }

      function getCoords(e) {
        const rect = cvs.getBoundingClientRect();
        if (e.touches && e.touches[0]) {
          return { x: e.touches[0].clientX - rect.left, y: e.touches[0].clientY - rect.top };
        }
        return { x: e.clientX - rect.left, y: e.clientY - rect.top };
      }

      cvs.addEventListener('mousedown', (e) => { isScratching = true; const p = getCoords(e); scratchAt(p.x, p.y); });
      window.addEventListener('mouseup', () => { isScratching = false; });
      cvs.addEventListener('mousemove', (e) => { if (isScratching) { const p = getCoords(e); scratchAt(p.x, p.y); } });

      cvs.addEventListener('touchstart', (e) => { isScratching = true; const p = getCoords(e); scratchAt(p.x, p.y); }, { passive: false });
      window.addEventListener('touchend', () => { isScratching = false; });
      cvs.addEventListener('touchmove', (e) => { if (isScratching) { e.preventDefault(); const p = getCoords(e); scratchAt(p.x, p.y); } }, { passive: false });
    }

    setTimeout(() => {
      initScratchPad('scratchCanvas1');
      initScratchPad('scratchCanvas2');
    }, 200);

    // ---------- Scene 6: Calendar & Clock ----------
    const targetBirthDay = ${JSON.stringify(c.birthDay || 12)};
    const calGrid = document.getElementById('calGridDays');
    if (calGrid) {
      let calHtml = '';
      for (let i = 0; i < 6; i++) calHtml += '<div class="cal-day-cell" style="opacity:0;"></div>';
      for (let day = 1; day <= 31; day++) {
        if (day === targetBirthDay) {
          calHtml += '<div class="cal-day-cell highlight-day" onclick="revealClock()">' + day + '</div>';
        } else {
          calHtml += '<div class="cal-day-cell">' + day + '</div>';
        }
      }
      calGrid.innerHTML = calHtml;
    }

    const birthDateObj = new Date("${escapeHtml(c.targetDateTime || '2011-10-12T13:24:00')}");

    function revealClock() {
      triggerHaptic('success');
      const cal = document.getElementById('calPhaseWrap');
      const clock = document.getElementById('clockPhaseWrap');
      if (cal) cal.style.display = 'none';
      if (clock) clock.style.display = 'block';
      updateLiveElapsedClock();
      setInterval(updateLiveElapsedClock, 1000);
    }

    function updateLiveElapsedClock() {
      const now = new Date().getTime();
      const elapsed = Math.max(0, now - birthDateObj.getTime());
      const d = Math.floor(elapsed / (1000 * 60 * 60 * 24));
      const h = Math.floor((elapsed % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const m = Math.floor((elapsed % (1000 * 60 * 60)) / (1000 * 60));
      const s = Math.floor((elapsed % (1000 * 60)) / 1000);

      const dEl = document.getElementById('vgDays');
      const hEl = document.getElementById('vgHours');
      const mEl = document.getElementById('vgMins');
      const sEl = document.getElementById('vgSecs');

      if (dEl) dEl.textContent = d.toLocaleString();
      if (hEl) hEl.textContent = h < 10 ? '0' + h : h;
      if (mEl) mEl.textContent = m < 10 ? '0' + m : m;
      if (sEl) sEl.textContent = s < 10 ? '0' + s : s;
    }

    // ---------- Scene 7: Candle Blowout ----------
    function extinguishCandle() {
      triggerHaptic('success');
      const flame = document.getElementById('candleFlame');
      const reveal = document.getElementById('candleWishReveal');
      if (flame) flame.classList.add('extinguished');
      if (reveal) reveal.style.display = 'block';

      if (typeof confetti === 'function') {
        confetti({
          particleCount: 80,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#dfb67a', '#a8234c', '#ffe3a8', '#fff']
        });
      }
    }

    // ---------- Scene 8: Security Keypad ----------
    const targetPasscode = "${escapeHtml(c.passcode || '121011')}";
    let typedPass = "";

    function updateKeypadDots() {
      for (let i = 0; i < 6; i++) {
        const d = document.getElementById('pdot' + i);
        if (d) {
          if (i < typedPass.length) d.classList.add('active');
          else d.classList.remove('active');
        }
      }
    }

    function pressKey(k) {
      triggerHaptic('light');
      if (typedPass.length >= 6) return;
      typedPass += k;
      updateKeypadDots();
      if (typedPass.length === 6) {
        setTimeout(verifyKeypadPass, 180);
      }
    }

    function deleteDigit() {
      triggerHaptic('medium');
      if (typedPass.length > 0) {
        typedPass = typedPass.slice(0, -1);
        updateKeypadDots();
      }
    }

    function clearPin() {
      triggerHaptic('medium');
      typedPass = "";
      updateKeypadDots();
      const fb = document.getElementById('keypadFeedback');
      if (fb) fb.textContent = "";
    }

    function verifyKeypadPass() {
      const fb = document.getElementById('keypadFeedback');
      const btn = document.getElementById('scene8ContinueBtn');
      if (typedPass === targetPasscode || typedPass === '121011' || typedPass === '121026') {
        triggerHaptic('success');
        if (fb) {
          fb.style.color = '#dfb67a';
          fb.textContent = "CORRECT PIN // ACCESS UNLOCKED";
        }
        if (btn) btn.style.display = 'inline-flex';
      } else {
        triggerHaptic('medium');
        if (fb) {
          fb.style.color = '#ff5f56';
          fb.textContent = "INCORRECT CODE // TRY AGAIN";
        }
        setTimeout(() => clearPin(), 800);
      }
    }

    // ---------- Scene 10: 3D Carousel Cylinder ----------
    const cyl = document.getElementById('carouselCylinder');
    let isCylDragging = false;
    let startX = 0;
    let cylAngle = 0;

    if (cyl) {
      function dragStart(e) {
        isCylDragging = true;
        startX = (e.touches && e.touches[0]) ? e.touches[0].clientX : e.clientX;
      }
      function dragMove(e) {
        if (!isCylDragging) return;
        const curX = (e.touches && e.touches[0]) ? e.touches[0].clientX : e.clientX;
        const delta = curX - startX;
        cylAngle += delta * 0.4;
        cyl.style.transform = 'rotateY(' + cylAngle + 'deg)';
        startX = curX;
      }
      function dragEnd() { isCylDragging = false; }

      cyl.addEventListener('mousedown', dragStart);
      window.addEventListener('mousemove', dragMove);
      window.addEventListener('mouseup', dragEnd);

      cyl.addEventListener('touchstart', dragStart, { passive: true });
      window.addEventListener('touchmove', dragMove, { passive: true });
      window.addEventListener('touchend', dragEnd);
    }

    // ---------- Scene 11: Keepsake Pass Certificate ----------
    function fireFinaleConfetti() {
      triggerHaptic('success');
      if (typeof confetti === 'function') {
        confetti({
          particleCount: 100,
          spread: 90,
          origin: { y: 0.6 },
          colors: ['#dfb67a', '#a8234c', '#ffe3a8', '#fff']
        });
      }
    }

    function openCertificateModal() {
      triggerHaptic('light');
      const m = document.getElementById('certModalBackdrop');
      if (m) m.classList.add('open');
      drawKeepsakeCertificate();
    }

    function closeCertModal() {
      const m = document.getElementById('certModalBackdrop');
      if (m) m.classList.remove('open');
    }

    function closeCertOnBackdrop(e) {
      if (e.target.id === 'certModalBackdrop') closeCertModal();
    }

    function drawKeepsakeCertificate() {
      const cvs = document.getElementById('certCanvas');
      if (!cvs) return;
      const ctx = cvs.getContext('2d');
      const W = 900;
      const H = 1200;

      // 1. Deep Imperial Burgundy Gradient
      const grad = ctx.createRadialGradient(W/2, 540, 100, W/2, 540, 700);
      grad.addColorStop(0, '#380a18');
      grad.addColorStop(0.45, '#1e050e');
      grad.addColorStop(0.85, '#100207');
      grad.addColorStop(1, '#070103');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Gold Stardust
      ctx.fillStyle = 'rgba(255, 227, 168, 0.2)';
      const stars = [[110, 180], [790, 190], [150, 480], [760, 470], [120, 890], [770, 910], [450, 80], [280, 240]];
      stars.forEach(([sx, sy]) => {
        ctx.beginPath();
        ctx.arc(sx, sy, 2, 0, Math.PI * 2);
        ctx.fill();
      });

      // Gold Borders
      ctx.strokeStyle = '#c9933b';
      ctx.lineWidth = 4;
      ctx.strokeRect(30, 30, W - 60, H - 60);

      ctx.strokeStyle = 'rgba(223, 182, 122, 0.6)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(42, 42, W - 84, H - 84);

      // Emblem
      ctx.fillStyle = '#dfb67a';
      ctx.font = '28px serif';
      ctx.textAlign = 'center';
      ctx.fillText('👑', W / 2, 120);

      ctx.font = '700 13px "Space Mono", monospace';
      ctx.letterSpacing = '5px';
      ctx.fillStyle = '#ffe3a8';
      ctx.fillText('WISHCRAFT SOVEREIGN ARCHIVE', W / 2, 165);

      ctx.font = 'italic 700 38px "Playfair Display", serif';
      ctx.fillStyle = '#ffffff';
      ctx.fillText("${escapeHtml(c.keepsakeTitle)}", W / 2, 235);

      ctx.font = '600 12px Poppins, sans-serif';
      ctx.fillStyle = 'rgba(255, 252, 246, 0.7)';
      ctx.fillText("${escapeHtml(c.keepsakeSubtitle)}", W / 2, 320);

      // Recipient Name
      ctx.font = 'italic 700 54px "Playfair Display", serif';
      const nameGrad = ctx.createLinearGradient(150, 0, 750, 0);
      nameGrad.addColorStop(0, '#ffffff');
      nameGrad.addColorStop(0.5, '#dfb67a');
      nameGrad.addColorStop(1, '#ffe3a8');
      ctx.fillStyle = nameGrad;
      ctx.fillText("${escapeHtml(c.recipientName)}", W / 2, 410);

      // Gold divider
      ctx.strokeStyle = '#dfb67a';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(300, 440);
      ctx.lineTo(600, 440);
      ctx.stroke();

      // Benefits
      const perks = [
        "Permanent, unconditional bestie bond with zero expiration date",
        "Exclusive VIP pass to 24/7 heartfelt listening and unlimited care",
        "Lifetime immunity from awkward silence and distance drifting",
        "Permanent membership in the private vault of shared secrets"
      ];
      ctx.font = '400 17px Poppins, sans-serif';
      ctx.fillStyle = 'rgba(255, 252, 246, 0.88)';
      ctx.textAlign = 'left';
      perks.forEach((p, idx) => {
        ctx.fillText("✔  " + p, 160, 540 + (idx * 55));
      });

      // Signature & Footer
      ctx.textAlign = 'center';
      ctx.font = 'italic 28px "Playfair Display", serif';
      ctx.fillStyle = '#dfb67a';
      ctx.fillText("${escapeHtml(c.senderName)}", W / 2, 880);

      ctx.font = '500 12px "Space Mono", monospace';
      ctx.fillStyle = 'rgba(255,255,255,0.6)';
      ctx.fillText("CONFERRED ON ${escapeHtml(c.estDate)} • OFFICIAL SEAL", W / 2, 920);

      ctx.font = '700 11px "Space Mono", monospace';
      ctx.fillStyle = '#c9933b';
      ctx.fillText("PASS SERIAL: WC-VG-2011-LIFETIME", W / 2, 1110);
    }

    function downloadKeepsake() {
      const cvs = document.getElementById('certCanvas');
      if (!cvs) return;
      const link = document.createElement('a');
      link.download = '${escapeHtml(c.recipientName)}_Best_Friend_Lifetime_Pass.png';
      link.href = cvs.toDataURL('image/png');
      link.click();
    }
  </script>
</body>
</html>`;
  }

  // Freeze public API interface to prevent tampering
  const VelvetGlassEngine = Object.freeze({
    id: 'velvet-glass',
    edition: '05',
    title: 'Liquid Glass // Velvet Memory Realm',
    build: buildVelvetGlassTemplateHtml
  });

  Object.defineProperty(global, 'WishCraftTemplate_VelvetGlass', {
    value: VelvetGlassEngine,
    writable: false,
    configurable: false,
    enumerable: true
  });

  if (!global.WishCraftTemplates) global.WishCraftTemplates = {};
  global.WishCraftTemplates['velvet-glass'] = VelvetGlassEngine;

})(typeof window !== 'undefined' ? window : globalThis);
