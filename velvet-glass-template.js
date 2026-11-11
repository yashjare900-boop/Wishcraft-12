/**
 * WishCraft Curated Masterpiece Template Edition 05:
 * Liquid Glass // Velvet Memory Realm (velvet-glass)
 *
 * 100% Exact High-Fidelity implementation of the 11-scene liquid glass experience
 * from New folder (8), featuring:
 * - Chapter 01: Celestial Premiere
 * - Chapter 02: Defrost Polaroid (Canvas touch/mouse frosted wipe)
 * - Chapter 03: Chapter Vow
 * - Chapter 04: Biometric Scanner (Hold thumb to calibrate 0-100% with haptic pulse & liquid fill)
 * - Chapter 05: Wipe For Wish (Gold foil mystery scratch pads with confetti claim)
 * - Chapter 06: The Timeline & Elapsed Clock (Interactive calendar grid + live days/hours/mins/secs timer)
 * - Chapter 07: Candle Blowout (Interactive tap flame blowout, authentic smoke particles & confetti shower)
 * - Chapter 08: 6-Digit Cipher Keypad (Interactive keypad, shake error & hacker matrix decryption scramble)
 * - Chapter 09: Celestial Bloom (Three.js 3D stardust particle explosion & slide-up frosted letter box)
 * - Chapter 10: 3D Memory Carousel (3D rotating glass polaroid cylinder with mouse & touch drag)
 * - Chapter 11: The Grand Final Letter & Keepsake Pass (900x1200 canvas certificate generator with Save to Photos)
 * - Continuous Background Music: "Khat" with floating luxury vinyl disc controller & soundwave bars
 */

(function(window) {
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
      recipientName: "Sophia",
      senderName: "Liam",
      occasion: "Birthday & Keepsake Premiere",
      tagline: "Unstoppable aura, genuine soul, best friend forever.",
      estDate: "15 OCT 2012",
      estSubtitle: "EST. 15 OCT 2012 • MEMORY VAULT",
      vowChapter: "CHAPTER 03 // VOW",
      vowQuote: "Having someone like you in my life makes the entire journey vastly more rich, velvet, and unforgettable.",
      polaroidCaption: "Sophia Edition",
      polaroidQuote: "To the coolest, most iconic bestie — the one and only true Diva. ✨👑",
      scratchGift1Name: "Luxury Spa & Pamper Day",
      scratchGift1Note: "Full custom manicure, gel extensions & luxury pamper day!",
      scratchGift2Name: "Designer Treat & Sweet Indulgence",
      scratchGift2Note: "Exclusive designer cosmetics & your favorite sweet treats!",
      timelineTitle: "The Timeline",
      timelineEst: "Chronicle • Est. 15.10.2012",
      targetDateTime: "2012-10-15T13:24:00",
      birthDay: 15,
      birthMonth: "October",
      birthYear: 2012,
      candleHeading: "15 OCTOBER 2012 • CEREMONY",
      candleInstruction: "Tap the flame to make a wish",
      candleRevealTitle: "Happpyyy Birthdayyy",
      candleWishMessage: "May this year bring you endless victories, boundless laughter, and everything your fierce heart desires.",
      passcode: "151012",
      passcodeHint: "Day of Birth (DDMMYY) — 151012",
      bloomTag: "CELESTIAL BLOOM // SOVEREIGN BOND",
      bloomTitle: "A Light That Never Fades",
      bloomMessage: "Every stardust particle across this universe sparkles in admiration of your presence.",
      letterTitle: "Dear Sophia,",
      letterP1: "You are not just an incredible person in my life; you bring a warmth, laughter, and rare brilliance that makes every single day vastly more colorful.",
      letterP2: "From our quietest conversations to our biggest milestones, having you along for the journey is one of the greatest blessings imaginable.",
      letterP3: "Always stay the fierce, genuine, radiant soul that you are. May all your dreams unfold with effortless grace and triumph.",
      letterQuestion: "And in the end, I have a small question 🙈<br><em>Are you today’s date?</em> Coz you are a solid 10/10! ✨",
      signature: "Happy Birthday!",
      closingNote: "With Love & Respect",
      keepsakeTitle: "Best Friend Lifetime Pass",
      keepsakeSubtitle: "THIS PRESTIGIOUS PASS IS PROUDLY CONFERRED UPON",
      musicUrl: "khat.mp3",
      photos: [],
      showWatermark: true,
      disabledScenes: []
    }, custom || {});

    // Map dynamic fields from Template Studio customizer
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

    // Carousel photos fallback
    const carouselImages = [];
    const defaultGradients = [
      'linear-gradient(135deg, #a8234c 0%, #2e0815 100%)',
      'linear-gradient(135deg, #dfb67a 0%, #3d2314 100%)',
      'linear-gradient(135deg, #7a1534 0%, #14050b 100%)',
      'linear-gradient(135deg, #ffe3a8 0%, #8f5a3e 100%)',
      'linear-gradient(135deg, #a8234c 0%, #dfb67a 100%)',
      'linear-gradient(135deg, #2e0815 0%, #0d0206 100%)'
    ];
    for (let i = 0; i < 6; i++) {
      if (c.photos && c.photos[i]) {
        carouselImages.push(c.photos[i]);
      } else {
        carouselImages.push('');
      }
    }

    return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <title>${escapeHtml(c.recipientName)} • Liquid Velvet Glass Experience</title>
  
  <!-- Google Fonts identical to source -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400..900;1,6..96,400..900&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400;1,600&family=Poppins:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&family=Montserrat:wght@300;400;500;600&display=swap" rel="stylesheet">
  
  <!-- Canvas Confetti & Three.js Libraries -->
  <script src="https://cdn.jsdelivr.net/npm/canvas-confetti@1.6.0/dist/confetti.browser.min.js"><\/script>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"><\/script>
  <script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/controls/OrbitControls.js"><\/script>

  <style>
    :root {
      --primary-burgundy: #a8234c;
      --secondary-burgundy: #7a1534;
      --deep-burgundy: #14050b;
      --accent-cream: #ffe3a8;
      --accent-gold: #dfb67a;
      --gold-glow: #ffe3a8;
      --coffee-caramel: #8f5a3e;
      --bg-deep: #14050b;
      --glass-border: rgba(223, 182, 122, 0.35);
      --scan-fill: 0%;
      --scan-fill-raw: 0;
    }

    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
      -webkit-tap-highlight-color: transparent;
    }

    html, body {
      width: 100%;
      height: 100%;
      overflow: hidden;
      background-color: var(--bg-deep);
      color: #ffffff;
      font-family: 'Poppins', sans-serif;
      position: relative;
    }

    /* ---------------------------------
       Top-Level Continuous Audio Vinyl Controller
    --------------------------------- */
    .bg-music-pill {
      position: fixed;
      top: 18px;
      right: 18px;
      z-index: 99999;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 8px 14px 8px 10px;
      background: linear-gradient(135deg, rgba(25, 7, 14, 0.72) 0%, rgba(12, 3, 7, 0.85) 100%);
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
    .bg-music-pill:active {
      transform: scale(0.96);
    }
    .vinyl-disc {
      width: 26px;
      height: 26px;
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
      width: 8px;
      height: 8px;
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
      font-family: 'Space Mono', monospace, sans-serif;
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

    /* ---------------------------------
       Tap to Enter Curtain
    --------------------------------- */
    #enterCurtain {
      position: fixed;
      top: 0; left: 0; width: 100%; height: 100%;
      z-index: 99998;
      background: rgba(10, 2, 6, 0.88);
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
    .curtain-pulse-disc {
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

    /* ---------------------------------
       Dynamic Liquid Background & Corners
    --------------------------------- */
    .bg-container {
      position: fixed;
      top: 0; left: 0; width: 100%; height: 100%;
      z-index: 1;
      overflow: hidden;
      pointer-events: none;
    }
    .blob {
      position: absolute;
      filter: blur(55px);
      opacity: 0.65;
      animation: float 15s infinite alternate ease-in-out;
      will-change: transform, border-radius;
    }
    .blob-1 {
      width: 80vw; max-width: 500px;
      height: 80vw; max-height: 500px;
      background: linear-gradient(135deg, var(--secondary-burgundy), #420b1c);
      top: -10%; left: -20%;
      border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
      animation: liquid 12s infinite linear, float 18s infinite alternate;
    }
    .blob-2 {
      width: 90vw; max-width: 600px;
      height: 90vw; max-height: 600px;
      background: linear-gradient(135deg, var(--coffee-caramel), var(--primary-burgundy));
      bottom: -15%; right: -20%;
      border-radius: 60% 40% 30% 70% / 50% 40% 60% 50%;
      animation: liquid 15s infinite linear reverse, float 22s infinite alternate;
      animation-delay: -3s;
    }
    .particles {
      position: absolute;
      width: 2px; height: 2px;
      background: var(--accent-cream);
      border-radius: 50%;
      opacity: 0;
      animation: particleUp 5s infinite linear;
    }
    .flower {
      position: fixed;
      z-index: 5;
      opacity: 0.65;
      pointer-events: none;
      filter: drop-shadow(0 0 12px rgba(223, 182, 122, 0.3));
    }
    .flower-tl {
      width: 140px; height: 140px;
      top: 2dvh; left: -10px;
      transform: rotate(-25deg);
    }
    .flower-br {
      width: 160px; height: 160px;
      bottom: 3dvh; right: -20px;
      transform: rotate(140deg);
    }
    .flower-tr {
      width: 140px; height: 140px;
      top: 2dvh; right: -10px;
      transform: rotate(25deg);
    }
    .flower-bl {
      width: 160px; height: 160px;
      bottom: 3dvh; left: -20px;
      transform: rotate(-140deg);
    }

    /* ---------------------------------
       Global Animations
    --------------------------------- */
    @keyframes liquid {
      0% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
      34% { border-radius: 70% 30% 50% 50% / 30% 30% 70% 70%; }
      67% { border-radius: 100% 60% 60% 100% / 100% 100% 60% 60%; }
      100% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
    }
    @keyframes float {
      0% { transform: translateY(0px) rotate(0deg); }
      100% { transform: translateY(20px) rotate(5deg); }
    }
    @keyframes particleUp {
      0% { transform: translateY(100vh) scale(0); opacity: 0; }
      20% { opacity: 1; transform: translateY(80dvh) scale(1); }
      80% { opacity: 1; transform: translateY(20dvh) scale(1); }
      100% { transform: translateY(-10dvh) scale(0); opacity: 0; }
    }

    /* ---------------------------------
       Scene Container & Transitions
    --------------------------------- */
    .experience-scene {
      position: absolute;
      top: 0; left: 0;
      width: 100%; height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
      transition: opacity 0.55s cubic-bezier(0.16, 1, 0.3, 1), transform 0.55s cubic-bezier(0.16, 1, 0.3, 1);
      transform: scale(0.96);
      z-index: 10;
      box-sizing: border-box;
      padding: 20px;
    }
    .experience-scene.active {
      opacity: 1;
      visibility: visible;
      pointer-events: auto;
      transform: scale(1);
      z-index: 20;
    }
    #scene5.experience-scene {
      overflow-y: auto;
      overflow-x: hidden;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: flex-start;
      padding: 40px 10px 50px;
    }
    #scene11.experience-scene {
      display: block;
      overflow-y: auto;
      overflow-x: hidden;
      padding: 0;
    }
    #scene11.experience-scene.active {
      display: block;
    }

    /* =========================================================
       CHAPTER 01: CELESTIAL PREMIERE CSS (Exact from standalone_index.html)
       ========================================================= */
    :root {
            --primary-burgundy: #a8234c;
            --secondary-burgundy: #7a1534;
            --accent-cream: #ffe3a8;
            --accent-gold: #dfb67a;
            --coffee-caramel: #8f5a3e;
            --bg-deep: #14050b; /* Deep luxury burgundy & coffee base */
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            -webkit-tap-highlight-color: transparent;
        }

        body {
            background-color: var(--bg-deep);
            color: white;
            font-family: 'Poppins', sans-serif;
            overflow: hidden;
            height: 100dvh;
            width: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            padding: 20px;
        }

        /* ---------------------------------
           1. Dynamic Liquid Background
        --------------------------------- */
        .bg-container {
            position: absolute;
            top: 0; left: 0; width: 100%; height: 100%;
            z-index: 1;
            overflow: hidden;
            pointer-events: none;
        }

        .blob {
            position: absolute;
            filter: blur(50px);
            opacity: 0.65;
            animation: float 15s infinite alternate ease-in-out;
            will-change: transform, border-radius;
        }

        .blob-1 {
            width: 80vw; max-width: 500px;
            height: 80vw; max-height: 500px;
            background: linear-gradient(135deg, var(--secondary-burgundy), #420b1c);
            top: -10%; left: -20%;
            border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
            animation: liquid 12s infinite linear, float 18s infinite alternate;
        }

        .blob-2 {
            width: 90vw; max-width: 600px;
            height: 90vw; max-height: 600px;
            background: linear-gradient(135deg, var(--coffee-caramel), var(--primary-burgundy));
            bottom: -15%; right: -20%;
            border-radius: 60% 40% 30% 70% / 50% 40% 60% 50%;
            animation: liquid 15s infinite linear reverse, float 22s infinite alternate;
            animation-delay: -3s;
        }

        /* Floating sparkle particles */
        .particles {
            position: absolute;
            width: 2px; height: 2px;
            background: var(--accent-cream);
            border-radius: 50%;
            opacity: 0;
            animation: particleUp 5s infinite linear;
        }

        /* ---------------------------------
           2. Stylized Floral "Stickers"
        --------------------------------- */
        .flower {
            position: absolute;
            z-index: 5;
            opacity: 0.7;
            pointer-events: none;
            filter: drop-shadow(0 0 12px rgba(223, 182, 122, 0.3));
        }

        .flower-tl {
            width: 150px; height: 150px;
            top: 5dvh; left: -20px;
            transform: rotate(-15deg);
        }

        .flower-br {
            width: 180px; height: 180px;
            bottom: 5dvh; right: -30px;
            transform: rotate(160deg);
        }

        /* ---------------------------------
           3. Ultimate Liquid Glass Card
        --------------------------------- */
        .glass-container {
            position: relative;
            z-index: 10;
            width: 100%;
            max-width: 420px;
            perspective: 1000px;
        }

        .glass-card {
            width: 100%;
            background: rgba(30, 8, 16, 0.45);
            border-radius: 35px;
            padding: 60px 30px 50px;
            text-align: center;
            position: relative;
            overflow: hidden;
            
            /* Core Glass Effects */
            backdrop-filter: blur(28px) saturate(160%);
            -webkit-backdrop-filter: blur(28px) saturate(160%);
            border: 1px solid rgba(223, 182, 122, 0.22);
            
            /* Physical weight and glowing edges */
            box-shadow: 
                0 25px 50px -12px rgba(0, 0, 0, 0.7), 
                inset 0 0 15px rgba(255, 255, 255, 0.05),
                inset 0 1px 1px rgba(255, 255, 255, 0.3);
            animation: cardEnter 1.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* Liquid Sheen - Refraction on the card surface */
        .glass-card::before {
            content: '';
            position: absolute;
            top: -50%; left: -50%;
            width: 200%; height: 200%;
            background: radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, rgba(168, 35, 76, 0.08) 30%, transparent 70%);
            animation: liquidSheen 10s infinite linear;
            pointer-events: none;
            z-index: -1;
        }

        /* Specular glare */
        .glass-card::after {
            content: '';
            position: absolute;
            top: 15%; right: 5px;
            width: 1px; height: 50%;
            background: linear-gradient(to bottom, transparent, rgba(255,255,255,0.4), transparent);
            filter: blur(1px);
        }

        /* ---------------------------------
           4. Improved Typography
        --------------------------------- */
        .top-label {
            font-size: 0.7rem;
            letter-spacing: 5px;
            color: var(--accent-gold);
            margin-bottom: 25px;
            text-transform: uppercase;
        }

        .glass-title {
            font-family: 'Bodoni Moda', 'Playfair Display', serif;
            font-size: clamp(3.5rem, 15vw, 4.5rem);
            font-style: italic;
            font-weight: 700;
            line-height: 1.05;
            margin-bottom: 25px;
            /* Polished Platinum / Chrome Metallic Core */
            background: linear-gradient(
                135deg, 
                #ffffff 0%, 
                #d8d8e0 18%, 
                #ffffff 32%, 
                #a8a8b8 48%, 
                #ffffff 65%, 
                #c2c2d0 82%, 
                #ffffff 100%
            );
            background-size: 200% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            /* Multi-depth Metallic Emboss & Shadow */
            filter: drop-shadow(0 1px 1px rgba(255, 255, 255, 0.45)) 
                    drop-shadow(0 6px 16px rgba(0, 0, 0, 0.65))
                    drop-shadow(0 0 25px rgba(223, 182, 122, 0.25));
            overflow: visible;
            animation: metalShimmer 9s linear infinite;
        }

        .glass-title span {
            /* Molten Champagne Gold & Rose Gold Metallic Foil */
            background: linear-gradient(
                135deg, 
                #ffffff 0%, 
                #ffe8ba 18%, 
                #dfb67a 34%, 
                #ffffff 50%, 
                #b86a3d 68%, 
                #ffe0a0 85%, 
                #a8234c 100%
            );
            background-size: 200% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            font-weight: 700;
            display: inline-block;
            padding-bottom: 8px;
            /* Specular warm gold glow */
            filter: drop-shadow(0 1px 1px rgba(255, 240, 200, 0.5))
                    drop-shadow(0 0 15px rgba(223, 182, 122, 0.4));
            animation: metalShimmer 7s linear infinite reverse;
        }

        @keyframes metalShimmer {
            0% { background-position: 0% center; }
            100% { background-position: 200% center; }
        }

        .separator {
            width: 50px;
            height: 2px;
            background: linear-gradient(90deg, transparent, var(--accent-gold), transparent);
            margin: 0 auto 25px;
        }

        .sub-text {
            font-size: 0.85rem;
            letter-spacing: 3px;
            font-weight: 300;
            color: rgba(255, 255, 255, 0.85);
            margin-bottom: 45px;
            text-transform: uppercase;
            line-height: 1.5;
        }

        /* ---------------------------------
           5. Ultra Liquid Glass Button with Embedded Metallic Text
        --------------------------------- */
        .nav-btn {
            display: inline-block;
            padding: 16px 42px;
            text-decoration: none;
            font-size: 0.85rem;
            font-weight: 700;
            letter-spacing: 3px;
            text-transform: uppercase;
            /* Liquid Glass Lens Body */
            background: linear-gradient(180deg, rgba(255, 252, 246, 0.14) 0%, rgba(20, 5, 11, 0.5) 100%);
            backdrop-filter: blur(24px) saturate(190%);
            -webkit-backdrop-filter: blur(24px) saturate(190%);
            border: 1px solid rgba(223, 182, 122, 0.35);
            border-top: 1.5px solid rgba(255, 255, 255, 0.75);
            border-left: 1px solid rgba(255, 255, 255, 0.45);
            border-radius: 50px;
            position: relative;
            overflow: hidden;
            box-shadow: 
                0 15px 35px rgba(0, 0, 0, 0.65), 
                0 0 25px rgba(168, 35, 76, 0.3),
                inset 0 1px 2px rgba(255, 255, 255, 0.6), 
                inset 0 -2px 6px rgba(0, 0, 0, 0.4);
            transition: all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
            cursor: pointer;
        }

        /* Metallic Text Embedded Inside the Glass */
        .nav-btn span {
            position: relative;
            z-index: 2;
            display: inline-block;
            background: linear-gradient(
                135deg,
                #ffffff 0%,
                #ffe8ba 20%,
                #dfb67a 40%,
                #ffffff 55%,
                #b87340 72%,
                #ffe0a0 88%,
                #dfb67a 100%
            );
            background-size: 200% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            filter: drop-shadow(0 1px 0px rgba(255, 255, 255, 0.6)) 
                    drop-shadow(0 2px 5px rgba(0, 0, 0, 0.8));
            animation: textMetalShimmer 6s linear infinite;
        }

        /* Top Glass Convex Lens Highlight */
        .nav-btn::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0;
            height: 48%;
            background: linear-gradient(to bottom, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.02));
            border-radius: 50px 50px 100px 100px / 25px 25px 15px 15px;
            pointer-events: none;
            z-index: 1;
        }

        /* Glass Sheen sweeping reflection */
        .nav-btn::after {
            content: '';
            position: absolute;
            top: -50%; left: -100%;
            width: 100%; height: 200%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
            transform: rotate(35deg);
            transition: all 0.6s ease;
            z-index: 3;
            pointer-events: none;
        }

        @media (hover: hover) {
            .nav-btn:hover {
                transform: translateY(-3px) scale(1.02);
                background: linear-gradient(180deg, rgba(255, 252, 246, 0.22) 0%, rgba(168, 35, 76, 0.4) 100%);
                border-color: var(--accent-gold);
                box-shadow: 
                    0 20px 45px rgba(0, 0, 0, 0.8), 
                    0 0 35px rgba(223, 182, 122, 0.5),
                    inset 0 1px 3px rgba(255, 255, 255, 0.8);
            }
            .nav-btn:hover::after {
                left: 120%;
            }
        }

        .nav-btn:active {
            transform: translateY(1px) scale(0.97);
        }

        @keyframes textMetalShimmer {
            0% { background-position: 0% center; }
            100% { background-position: 200% center; }
        }

        /* ---------------------------------
           6. Animations
        --------------------------------- */
        @keyframes cardEnter {
            from { opacity: 0; transform: translateY(40px) scale(0.95); }
            to { opacity: 1; transform: translateY(0) scale(1); }
        }

        @keyframes liquid {
            0% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
            34% { border-radius: 70% 30% 50% 50% / 30% 30% 70% 70%; }
            67% { border-radius: 100% 60% 60% 100% / 100% 100% 60% 60%; }
            100% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
        }

        @keyframes float {
            0% { transform: translateY(0px) rotate(0deg); }
            100% { transform: translateY(20px) rotate(5deg); }
        }

        @keyframes liquidSheen {
            0% { transform: translate(-50%, -50%) rotate(0deg); }
            100% { transform: translate(-50%, -50%) rotate(360deg); }
        }

        @keyframes particleUp {
            0% { transform: translateY(100vh) scale(0); opacity: 0; }
            20% { opacity: 1; transform: translateY(80dvh) scale(1); }
            80% { opacity: 1; transform: translateY(20dvh) scale(1); }
            100% { transform: translateY(-10dvh) scale(0); opacity: 0; }
        }

    /* =========================================================
       CHAPTER 02: DEFROST POLAROID CSS (Exact from page2.html)
       ========================================================= */
    :root {
            --primary-burgundy: #a8234c;
            --secondary-burgundy: #7a1534;
            --accent-cream: #ffe3a8;
            --accent-gold: #dfb67a;
            --coffee-caramel: #8f5a3e;
            --bg-deep: #14050b;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            -webkit-tap-highlight-color: transparent;
        }

        body {
            background-color: var(--bg-deep);
            color: white;
            font-family: 'Poppins', sans-serif;
            height: 100dvh;
            width: 100%;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            padding: 20px;
        }

        /* ---------------------------------
           1. Dynamic Liquid Background
        --------------------------------- */
        .bg-container {
            position: absolute;
            top: 0; left: 0; width: 100%; height: 100%;
            z-index: 1;
            overflow: hidden;
            pointer-events: none;
        }

        .blob {
            position: absolute;
            filter: blur(50px);
            opacity: 0.65;
            animation: float 15s infinite alternate ease-in-out;
            will-change: transform, border-radius;
        }

        .blob-1 {
            width: 80vw; max-width: 500px;
            height: 80vw; max-height: 500px;
            background: linear-gradient(135deg, var(--secondary-burgundy), #420b1c);
            top: -10%; left: -20%;
            border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
            animation: liquid 12s infinite linear, float 18s infinite alternate;
        }

        .blob-2 {
            width: 90vw; max-width: 600px;
            height: 90vw; max-height: 600px;
            background: linear-gradient(135deg, var(--coffee-caramel), var(--primary-burgundy));
            bottom: -15%; right: -20%;
            border-radius: 60% 40% 30% 70% / 50% 40% 60% 50%;
            animation: liquid 15s infinite linear reverse, float 22s infinite alternate;
            animation-delay: -3s;
        }

        .particles {
            position: absolute;
            width: 2px; height: 2px;
            background: var(--accent-cream);
            border-radius: 50%;
            opacity: 0;
            animation: particleUp 5s infinite linear;
        }

        /* ---------------------------------
           2. Stylized Floral Stickers
        --------------------------------- */
        .flower {
            position: absolute;
            z-index: 5;
            opacity: 0.7;
            pointer-events: none;
            filter: drop-shadow(0 0 12px rgba(223, 182, 122, 0.3));
        }

        .flower-tl {
            width: 140px; height: 140px;
            top: 2dvh; left: -10px;
            transform: rotate(-25deg);
        }

        .flower-br {
            width: 160px; height: 160px;
            bottom: 3dvh; right: -20px;
            transform: rotate(140deg);
        }

        /* ---------------------------------
           3. The Ultimate Polaroid Glass
        --------------------------------- */
        .polaroid-glass {
            width: 100%;
            max-width: 380px;
            background: rgba(30, 8, 16, 0.45);
            backdrop-filter: blur(28px) saturate(160%);
            -webkit-backdrop-filter: blur(28px) saturate(160%);
            border: 1px solid rgba(223, 182, 122, 0.22);
            border-radius: 35px;
            padding: 20px;
            position: relative;
            z-index: 10;
            opacity: 0;
            transform: scale(0.95);
            transition: all 1.2s cubic-bezier(0.16, 1, 0.3, 1);
            
            box-shadow: 
                0 30px 60px -12px rgba(0, 0, 0, 0.7), 
                inset 0 0 15px rgba(255, 255, 255, 0.05),
                inset 0 1px 1px rgba(255, 255, 255, 0.3);
            overflow: visible;
        }

        .polaroid-glass::before {
            content: '';
            position: absolute;
            top: -50%; left: -50%;
            width: 200%; height: 200%;
            background: radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, transparent 60%);
            animation: liquidSheen 10s infinite linear;
            pointer-events: none;
            z-index: -1;
            border-radius: inherit;
        }

        /* Image Container & Frost Effect */
        .image-container {
            position: relative;
            width: 100%;
            aspect-ratio: 4/5;
            border-radius: 25px;
            overflow: hidden;
            background: rgba(20, 5, 11, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            border: 1px solid rgba(223, 182, 122, 0.15);
            box-shadow: inset 0 5px 15px rgba(0,0,0,0.5);
        }

        .photo-placeholder {
            font-family: 'Playfair Display', serif;
            font-size: 1.2rem;
            font-style: italic;
            color: var(--accent-cream);
            text-align: center;
            padding: 20px;
            line-height: 1.6;
        }

        .frost-overlay {
            position: absolute;
            top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(30, 8, 16, 0.75);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            transition: all 1s cubic-bezier(0.16, 1, 0.3, 1);
            z-index: 2;
        }

        .frost-overlay.cleared {
            opacity: 0;
            pointer-events: none;
            backdrop-filter: blur(0px);
            -webkit-backdrop-filter: blur(0px);
        }

        .tap-icon {
            font-size: 1.8rem;
            margin-bottom: 8px;
            animation: pulse 1.5s infinite;
        }

        .tap-text {
            font-size: 0.75rem;
            letter-spacing: 3px;
            color: var(--accent-cream);
            text-transform: uppercase;
            font-weight: 600;
        }

        .caption-area {
            text-align: center;
            padding: 18px 10px 10px;
        }

        .polaroid-title {
            font-family: 'Playfair Display', serif;
            font-size: 1.5rem;
            font-style: italic;
            color: var(--accent-gold);
            margin-bottom: 4px;
        }

        .polaroid-sub {
            font-size: 0.75rem;
            letter-spacing: 2px;
            color: rgba(255, 255, 255, 0.6);
            text-transform: uppercase;
        }

        /* ---------------------------------
           4. Luxury Next Button
        --------------------------------- */
        .next-btn-container {
            margin-top: 20px;
            text-align: center;
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.8s ease;
            pointer-events: none;
        }

        .next-btn-container.visible {
            opacity: 1;
            transform: translateY(0);
            pointer-events: auto;
        }

        .nav-btn {
            display: inline-block;
            padding: 16px 42px;
            text-decoration: none;
            font-size: 0.85rem;
            font-weight: 700;
            letter-spacing: 3px;
            text-transform: uppercase;
            /* Liquid Glass Lens Body */
            background: linear-gradient(180deg, rgba(255, 252, 246, 0.14) 0%, rgba(20, 5, 11, 0.5) 100%);
            backdrop-filter: blur(24px) saturate(190%);
            -webkit-backdrop-filter: blur(24px) saturate(190%);
            border: 1px solid rgba(223, 182, 122, 0.35);
            border-top: 1.5px solid rgba(255, 255, 255, 0.75);
            border-left: 1px solid rgba(255, 255, 255, 0.45);
            border-radius: 50px;
            position: relative;
            overflow: hidden;
            box-shadow: 
                0 15px 35px rgba(0, 0, 0, 0.65), 
                0 0 25px rgba(168, 35, 76, 0.3),
                inset 0 1px 2px rgba(255, 255, 255, 0.6), 
                inset 0 -2px 6px rgba(0, 0, 0, 0.4);
            transition: all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
            cursor: pointer;
        }

        /* Metallic Text Embedded Inside the Glass */
        .nav-btn span {
            position: relative;
            z-index: 2;
            display: inline-block;
            background: linear-gradient(
                135deg,
                #ffffff 0%,
                #ffe8ba 20%,
                #dfb67a 40%,
                #ffffff 55%,
                #b87340 72%,
                #ffe0a0 88%,
                #dfb67a 100%
            );
            background-size: 200% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            filter: drop-shadow(0 1px 0px rgba(255, 255, 255, 0.6)) 
                    drop-shadow(0 2px 5px rgba(0, 0, 0, 0.8));
            animation: textMetalShimmer 6s linear infinite;
        }

        /* Top Glass Convex Lens Highlight */
        .nav-btn::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0;
            height: 48%;
            background: linear-gradient(to bottom, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.02));
            border-radius: 50px 50px 100px 100px / 25px 25px 15px 15px;
            pointer-events: none;
            z-index: 1;
        }

        /* Glass Sheen sweeping reflection */
        .nav-btn::after {
            content: '';
            position: absolute;
            top: -50%; left: -100%;
            width: 100%; height: 200%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
            transform: rotate(35deg);
            transition: all 0.6s ease;
            z-index: 3;
            pointer-events: none;
        }

        @media (hover: hover) {
            .nav-btn:hover {
                transform: translateY(-3px) scale(1.02);
                background: linear-gradient(180deg, rgba(255, 252, 246, 0.22) 0%, rgba(168, 35, 76, 0.4) 100%);
                border-color: var(--accent-gold);
                box-shadow: 
                    0 20px 45px rgba(0, 0, 0, 0.8), 
                    0 0 35px rgba(223, 182, 122, 0.5),
                    inset 0 1px 3px rgba(255, 255, 255, 0.8);
            }
            .nav-btn:hover::after {
                left: 120%;
            }
        }

        .nav-btn:active {
            transform: translateY(1px) scale(0.97);
        }

        @keyframes textMetalShimmer {
            0% { background-position: 0% center; }
            100% { background-position: 200% center; }
        }

        /* ---------------------------------
           5. Animations
        --------------------------------- */
        @keyframes liquid {
            0% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
            34% { border-radius: 70% 30% 50% 50% / 30% 30% 70% 70%; }
            67% { border-radius: 100% 60% 60% 100% / 100% 100% 60% 60%; }
            100% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
        }

        @keyframes float {
            0% { transform: translateY(0px) rotate(0deg); }
            100% { transform: translateY(20px) rotate(5deg); }
        }

        @keyframes liquidSheen {
            0% { transform: translate(-50%, -50%) rotate(0deg); }
            100% { transform: translate(-50%, -50%) rotate(360deg); }
        }

        @keyframes particleUp {
            0% { transform: translateY(100vh) scale(0); opacity: 0; }
            20% { opacity: 1; transform: translateY(80dvh) scale(1); }
            80% { opacity: 1; transform: translateY(20dvh) scale(1); }
            100% { transform: translateY(-10dvh) scale(0); opacity: 0; }
        }

        @keyframes pulse {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.15); }
        }

    /* =========================================================
       CHAPTER 03: CHAPTER VOW CSS (Exact from page3.html)
       ========================================================= */
    :root {
            --primary-burgundy: #a8234c;
            --secondary-burgundy: #7a1534;
            --accent-cream: #ffe3a8;
            --accent-gold: #dfb67a;
            --coffee-caramel: #8f5a3e;
            --bg-deep: #14050b;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            -webkit-tap-highlight-color: transparent;
        }

        body {
            background-color: var(--bg-deep);
            color: white;
            font-family: 'Poppins', sans-serif;
            height: 100dvh;
            width: 100%;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            padding: 20px;
        }

        /* ---------------------------------
           1. Dynamic Liquid Background
        --------------------------------- */
        .bg-container {
            position: absolute;
            top: 0; left: 0; width: 100%; height: 100%;
            z-index: 1;
            overflow: hidden;
            pointer-events: none;
        }

        .blob {
            position: absolute;
            filter: blur(50px);
            opacity: 0.65;
            animation: float 15s infinite alternate ease-in-out;
            will-change: transform, border-radius;
        }

        .blob-1 {
            width: 80vw; max-width: 500px;
            height: 80vw; max-height: 500px;
            background: linear-gradient(135deg, var(--secondary-burgundy), #420b1c);
            top: 10%; left: -20%;
            border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
            animation: liquid 12s infinite linear, float 18s infinite alternate;
        }

        .blob-2 {
            width: 90vw; max-width: 600px;
            height: 90vw; max-height: 600px;
            background: linear-gradient(135deg, var(--coffee-caramel), var(--primary-burgundy));
            bottom: -10%; right: -20%;
            border-radius: 60% 40% 30% 70% / 50% 40% 60% 50%;
            animation: liquid 15s infinite linear reverse, float 22s infinite alternate;
            animation-delay: -3s;
        }

        .particles {
            position: absolute;
            width: 2px; height: 2px;
            background: var(--accent-cream);
            border-radius: 50%;
            opacity: 0;
            animation: particleUp 5s infinite linear;
        }

        /* ---------------------------------
           2. Stylized Floral Stickers
        --------------------------------- */
        .flower {
            position: absolute;
            z-index: 5;
            opacity: 0.7;
            pointer-events: none;
            filter: drop-shadow(0 0 12px rgba(223, 182, 122, 0.3));
        }

        .flower-tr {
            width: 150px; height: 150px;
            top: 5dvh; right: -20px;
            transform: rotate(45deg);
        }

        .flower-bl {
            width: 170px; height: 170px;
            bottom: 5dvh; left: -30px;
            transform: rotate(-45deg);
        }

        /* ---------------------------------
           3. Ultimate Liquid Glass Card
        --------------------------------- */
        .message-card {
            width: 100%;
            max-width: 420px;
            background: rgba(30, 8, 16, 0.45);
            backdrop-filter: blur(30px) saturate(160%);
            -webkit-backdrop-filter: blur(30px) saturate(160%);
            border: 1px solid rgba(223, 182, 122, 0.22);
            border-radius: 35px;
            padding: 50px 30px;
            text-align: center;
            position: relative;
            z-index: 10;
            opacity: 0;
            transform: translateY(30px);
            transition: all 1.5s cubic-bezier(0.16, 1, 0.3, 1);
            
            box-shadow: 
                0 30px 60px -12px rgba(0, 0, 0, 0.7), 
                inset 0 0 15px rgba(255, 255, 255, 0.05),
                inset 0 1px 1px rgba(255, 255, 255, 0.3);
            overflow: hidden;
        }

        .message-card::before {
            content: '';
            position: absolute;
            top: -50%; left: -50%;
            width: 200%; height: 200%;
            background: radial-gradient(circle at center, rgba(255,255,255,0.1) 0%, transparent 60%);
            animation: liquidSheen 10s infinite linear;
            pointer-events: none;
            z-index: -1;
        }

        /* ---------------------------------
           4. Typography & Content
        --------------------------------- */
        .luxury-label {
            font-size: 0.75rem;
            letter-spacing: 5px;
            color: var(--accent-gold);
            margin-bottom: 25px;
            text-transform: uppercase;
            font-weight: 300;
            opacity: 0.9;
        }

        .quote-icon {
            font-family: 'Playfair Display', serif;
            font-size: 4.5rem;
            line-height: 0;
            background: linear-gradient(135deg, var(--accent-cream), var(--accent-gold));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            opacity: 0.8;
            margin-bottom: 25px;
            display: block;
            filter: drop-shadow(0 0 10px rgba(223, 182, 122, 0.3));
        }

        .main-message {
            font-family: 'Playfair Display', serif;
            font-size: clamp(1.4rem, 5.5vw, 1.8rem);
            font-style: italic;
            line-height: 1.55;
            color: #ffffff;
            margin-bottom: 35px;
            font-weight: 300;
        }

        .main-message span {
            font-weight: 700;
            background: linear-gradient(to right, var(--accent-cream), var(--accent-gold));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .line {
            width: 40px;
            height: 2px;
            background: linear-gradient(90deg, transparent, var(--accent-gold), transparent);
            margin: 0 auto 35px;
        }

        /* ---------------------------------
           5. Ultra Liquid Glass Button with Embedded Metallic Text
        --------------------------------- */
        .next-btn {
            display: inline-block;
            padding: 16px 42px;
            text-decoration: none;
            font-size: 0.85rem;
            font-weight: 700;
            letter-spacing: 3px;
            text-transform: uppercase;
            /* Liquid Glass Lens Body */
            background: linear-gradient(180deg, rgba(255, 252, 246, 0.14) 0%, rgba(20, 5, 11, 0.5) 100%);
            backdrop-filter: blur(24px) saturate(190%);
            -webkit-backdrop-filter: blur(24px) saturate(190%);
            border: 1px solid rgba(223, 182, 122, 0.35);
            border-top: 1.5px solid rgba(255, 255, 255, 0.75);
            border-left: 1px solid rgba(255, 255, 255, 0.45);
            border-radius: 50px;
            position: relative;
            overflow: hidden;
            box-shadow: 
                0 15px 35px rgba(0, 0, 0, 0.65), 
                0 0 25px rgba(168, 35, 76, 0.3),
                inset 0 1px 2px rgba(255, 255, 255, 0.6), 
                inset 0 -2px 6px rgba(0, 0, 0, 0.4);
            transition: all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
            cursor: pointer;
        }

        /* Metallic Text Embedded Inside the Glass */
        .next-btn span {
            position: relative;
            z-index: 2;
            display: inline-block;
            background: linear-gradient(
                135deg,
                #ffffff 0%,
                #ffe8ba 20%,
                #dfb67a 40%,
                #ffffff 55%,
                #b87340 72%,
                #ffe0a0 88%,
                #dfb67a 100%
            );
            background-size: 200% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            filter: drop-shadow(0 1px 0px rgba(255, 255, 255, 0.6)) 
                    drop-shadow(0 2px 5px rgba(0, 0, 0, 0.8));
            animation: textMetalShimmer 6s linear infinite;
        }

        /* Top Glass Convex Lens Highlight */
        .next-btn::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0;
            height: 48%;
            background: linear-gradient(to bottom, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.02));
            border-radius: 50px 50px 100px 100px / 25px 25px 15px 15px;
            pointer-events: none;
            z-index: 1;
        }

        /* Glass Sheen sweeping reflection */
        .next-btn::after {
            content: '';
            position: absolute;
            top: -50%; left: -100%;
            width: 100%; height: 200%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
            transform: rotate(35deg);
            transition: all 0.6s ease;
            z-index: 3;
            pointer-events: none;
        }

        @media (hover: hover) {
            .next-btn:hover {
                transform: translateY(-3px) scale(1.02);
                background: linear-gradient(180deg, rgba(255, 252, 246, 0.22) 0%, rgba(168, 35, 76, 0.4) 100%);
                border-color: var(--accent-gold);
                box-shadow: 
                    0 20px 45px rgba(0, 0, 0, 0.8), 
                    0 0 35px rgba(223, 182, 122, 0.5),
                    inset 0 1px 3px rgba(255, 255, 255, 0.8);
            }
            .next-btn:hover::after {
                left: 120%;
            }
        }

        .next-btn:active {
            transform: translateY(1px) scale(0.97);
        }

        @keyframes textMetalShimmer {
            0% { background-position: 0% center; }
            100% { background-position: 200% center; }
        }

        /* ---------------------------------
           6. Animations
        --------------------------------- */
        @keyframes liquid {
            0% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
            34% { border-radius: 70% 30% 50% 50% / 30% 30% 70% 70%; }
            67% { border-radius: 100% 60% 60% 100% / 100% 100% 60% 60%; }
            100% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
        }

        @keyframes float {
            0% { transform: translateY(0px) rotate(0deg); }
            100% { transform: translateY(20px) rotate(5deg); }
        }

        @keyframes liquidSheen {
            0% { transform: translate(-50%, -50%) rotate(0deg); }
            100% { transform: translate(-50%, -50%) rotate(360deg); }
        }

        @keyframes particleUp {
            0% { transform: translateY(100vh) scale(0); opacity: 0; }
            20% { opacity: 1; transform: translateY(80dvh) scale(1); }
            80% { opacity: 1; transform: translateY(20dvh) scale(1); }
            100% { transform: translateY(-10dvh) scale(0); opacity: 0; }
        }

    /* =========================================================
       CHAPTER 04: BIOMETRIC SCANNER CSS (Exact from page4.html)
       ========================================================= */
    :root {
            --primary-burgundy: #a8234c;
            --secondary-burgundy: #7a1534;
            --accent-cream: #ffe3a8;
            --accent-gold: #dfb67a;
            --coffee-caramel: #8f5a3e;
            --bg-deep: #14050b;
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

        body {
            background-color: var(--bg-deep);
            color: white;
            font-family: 'Poppins', sans-serif;
            height: 100dvh;
            width: 100%;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            padding: 20px;
        }

        /* ---------------------------------
           1. Dynamic Liquid Background
        --------------------------------- */
        .bg-container {
            position: absolute;
            top: 0; left: 0; width: 100%; height: 100%;
            z-index: 1;
            overflow: hidden;
            pointer-events: none;
        }

        .blob {
            position: absolute;
            filter: blur(60px);
            opacity: 0.65;
            animation: float 15s infinite alternate ease-in-out;
            will-change: transform, border-radius;
        }

        .blob-1 {
            width: 80vw; max-width: 500px;
            height: 80vw; max-height: 500px;
            background: linear-gradient(135deg, var(--secondary-burgundy), #420b1c);
            top: 10%; left: -20%;
            border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
            animation: liquid 12s infinite linear, float 18s infinite alternate;
        }

        .blob-2 {
            width: 90vw; max-width: 600px;
            height: 90vw; max-height: 600px;
            background: linear-gradient(135deg, var(--coffee-caramel), var(--primary-burgundy));
            bottom: -10%; right: -20%;
            border-radius: 60% 40% 30% 70% / 50% 40% 60% 50%;
            animation: liquid 15s infinite linear reverse, float 22s infinite alternate;
            animation-delay: -3s;
        }

        /* ---------------------------------
           2. Stylized Floral Stickers
        --------------------------------- */
        .flower {
            position: absolute;
            z-index: 5;
            opacity: 0.7;
            pointer-events: none;
            filter: drop-shadow(0 0 12px rgba(223, 182, 122, 0.3));
        }

        .flower-tl {
            width: 140px; height: 140px;
            top: 5dvh; left: -10px;
            transform: rotate(-15deg);
        }

        .flower-br {
            width: 160px; height: 160px;
            bottom: 5dvh; right: -20px;
            transform: rotate(160deg);
        }

        /* ---------------------------------
           3. Liquid Glass Vault Container
        --------------------------------- */
        .auth-card {
            width: 100%;
            max-width: 400px;
            background: rgba(30, 8, 16, 0.45);
            backdrop-filter: blur(28px) saturate(160%);
            -webkit-backdrop-filter: blur(28px) saturate(160%);
            border: 1px solid rgba(223, 182, 122, 0.22);
            border-radius: 35px;
            padding: 50px 30px;
            text-align: center;
            position: relative;
            z-index: 10;
            box-shadow: 0 30px 60px -12px rgba(0, 0, 0, 0.7), inset 0 0 15px rgba(255, 255, 255, 0.05);
            transition: all 0.5s ease;
        }

        .label {
            font-size: 0.8rem;
            letter-spacing: 5px;
            color: var(--accent-gold);
            margin-bottom: 40px;
            text-transform: uppercase;
            font-weight: 300;
        }

        /* ---------------------------------
           4. The Biometric Scanner (Velvet Edition)
        --------------------------------- */
        #scan-phase {
            display: flex;
            flex-direction: column;
            align-items: center;
        }

        .scanner-container {
            position: relative;
            width: 160px;
            height: 160px;
            margin: 0 auto;
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            cursor: pointer;
        }

        .ring {
            position: absolute;
            width: 100%; height: 100%;
            border-radius: 50%;
            border: 2px solid rgba(168, 35, 76, 0.3);
            transition: all 0.3s ease;
        }

        .scanner-container.active .ring:nth-child(1) { animation: ripple 1.5s infinite linear; }
        .scanner-container.active .ring:nth-child(2) { animation: ripple 1.5s infinite linear 0.5s; }

        .circle-outer {
            width: 110px;
            height: 110px;
            border-radius: 50%;
            border: 2px dashed rgba(223, 182, 122, 0.6);
            position: absolute;
            animation: rotateSlow 12s linear infinite;
        }

        .scanner-container.active .circle-outer {
            animation: rotateSlow 3s linear infinite;
            border-color: var(--accent-cream);
        }

        .circle-inner-mask {
            width: 86px;
            height: 86px;
            border-radius: 50%;
            position: absolute;
            overflow: hidden;
            display: flex;
            align-items: flex-end;
            background: rgba(30, 8, 16, 0.6);
            border: 1px solid rgba(223, 182, 122, 0.3);
            box-shadow: inset 0 5px 15px rgba(0,0,0,0.5);
        }

        .circle-liquid-fill {
            width: 100%;
            height: var(--scan-fill);
            background: linear-gradient(to top, var(--primary-burgundy), var(--accent-cream));
            box-shadow: 0 -3px 15px rgba(168, 35, 76, 0.9);
        }

        .scan-line {
            position: absolute;
            width: 140px;
            height: 3px;
            background: linear-gradient(90deg, transparent, var(--accent-cream), transparent);
            bottom: calc(37px + (var(--scan-fill-raw) * 0.86px));
            opacity: 0;
            transition: opacity 0.3s;
            box-shadow: 0 0 10px var(--accent-cream);
        }

        .scanner-container.active .scan-line { opacity: 1; }

        .progress-text {
            font-family: 'Space Mono', monospace;
            font-size: 1.2rem;
            color: var(--accent-cream);
            margin-top: 30px;
            min-height: 30px;
            letter-spacing: 2px;
        }

        .instruction {
            font-size: 0.85rem;
            color: rgba(255,255,255,0.7);
            margin-top: 10px;
            letter-spacing: 2px;
            text-transform: uppercase;
            animation: pulse 2s infinite;
        }

        /* ---------------------------------
           5. Success State Elements
        --------------------------------- */
        #success-phase {
            display: none;
            flex-direction: column;
            align-items: center;
            opacity: 0;
            transition: opacity 1s ease;
        }

        .access-granted {
            font-family: 'Playfair Display', serif;
            font-size: 2rem;
            font-style: italic;
            font-weight: 700;
            background: linear-gradient(to right, #fff, var(--accent-cream));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 30px;
            text-shadow: 0 0 20px rgba(223, 182, 122, 0.4);
        }

        .next-btn {
            display: inline-block;
            padding: 16px 42px;
            text-decoration: none;
            font-size: 0.85rem;
            font-weight: 700;
            letter-spacing: 3px;
            text-transform: uppercase;
            /* Liquid Glass Lens Body */
            background: linear-gradient(180deg, rgba(255, 252, 246, 0.14) 0%, rgba(20, 5, 11, 0.5) 100%);
            backdrop-filter: blur(24px) saturate(190%);
            -webkit-backdrop-filter: blur(24px) saturate(190%);
            border: 1px solid rgba(223, 182, 122, 0.35);
            border-top: 1.5px solid rgba(255, 255, 255, 0.75);
            border-left: 1px solid rgba(255, 255, 255, 0.45);
            border-radius: 50px;
            position: relative;
            overflow: hidden;
            box-shadow: 
                0 15px 35px rgba(0, 0, 0, 0.65), 
                0 0 25px rgba(168, 35, 76, 0.3),
                inset 0 1px 2px rgba(255, 255, 255, 0.6), 
                inset 0 -2px 6px rgba(0, 0, 0, 0.4);
            transition: all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
            cursor: pointer;
        }

        /* Metallic Text Embedded Inside the Glass */
        .next-btn span {
            position: relative;
            z-index: 2;
            display: inline-block;
            background: linear-gradient(
                135deg,
                #ffffff 0%,
                #ffe8ba 20%,
                #dfb67a 40%,
                #ffffff 55%,
                #b87340 72%,
                #ffe0a0 88%,
                #dfb67a 100%
            );
            background-size: 200% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            filter: drop-shadow(0 1px 0px rgba(255, 255, 255, 0.6)) 
                    drop-shadow(0 2px 5px rgba(0, 0, 0, 0.8));
            animation: textMetalShimmer 6s linear infinite;
        }

        /* Top Glass Convex Lens Highlight */
        .next-btn::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0;
            height: 48%;
            background: linear-gradient(to bottom, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.02));
            border-radius: 50px 50px 100px 100px / 25px 25px 15px 15px;
            pointer-events: none;
            z-index: 1;
        }

        /* Glass Sheen sweeping reflection */
        .next-btn::after {
            content: '';
            position: absolute;
            top: -50%; left: -100%;
            width: 100%; height: 200%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
            transform: rotate(35deg);
            transition: all 0.6s ease;
            z-index: 3;
            pointer-events: none;
        }

        @media (hover: hover) {
            .next-btn:hover {
                transform: translateY(-3px) scale(1.02);
                background: linear-gradient(180deg, rgba(255, 252, 246, 0.22) 0%, rgba(168, 35, 76, 0.4) 100%);
                border-color: var(--accent-gold);
                box-shadow: 
                    0 20px 45px rgba(0, 0, 0, 0.8), 
                    0 0 35px rgba(223, 182, 122, 0.5),
                    inset 0 1px 3px rgba(255, 255, 255, 0.8);
            }
            .next-btn:hover::after {
                left: 120%;
            }
        }

        .next-btn:active {
            transform: translateY(1px) scale(0.97);
        }

        @keyframes textMetalShimmer {
            0% { background-position: 0% center; }
            100% { background-position: 200% center; }
        }

        /* ---------------------------------
           6. Animations
        --------------------------------- */
        @keyframes ripple {
            0% { transform: scale(1); opacity: 1; border-color: rgba(223, 182, 122, 0.5); }
            100% { transform: scale(1.6); opacity: 0; border-color: rgba(168, 35, 76, 0); }
        }
        @keyframes rotateSlow {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
        @keyframes pulse {
            0%, 100% { opacity: 0.4; }
            50% { opacity: 1; }
        }
        @keyframes liquid {
            0% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
            34% { border-radius: 70% 30% 50% 50% / 30% 30% 70% 70%; }
            67% { border-radius: 100% 60% 60% 100% / 100% 100% 60% 60%; }
            100% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
        }

    /* =========================================================
       CHAPTER 05: WIPE FOR WISH SCRATCH CSS (Exact from page5.html)
       ========================================================= */
    :root {
            --primary-burgundy: #a8234c;
            --secondary-burgundy: #7a1534;
            --deep-burgundy: #14050b;
            --accent-cream: #fffcf6;
            --accent-gold: #dfb67a;
            --gold-glow: #ffe3a8;
            --coffee-caramel: #8f5a3e;
            --glass-border: rgba(223, 182, 122, 0.35);
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            user-select: none;
            -webkit-user-select: none;
            -webkit-tap-highlight-color: transparent;
        }

        body {
            background-color: var(--deep-burgundy);
            color: white;
            font-family: 'Poppins', sans-serif;
            min-height: 100dvh;
            width: 100vw;
            overflow-x: hidden;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            position: relative;
            padding: 20px 10px 40px;
        }

        /* ---------------------------------
           1. Dynamic Liquid Background
        --------------------------------- */
        .bg-container {
            position: fixed;
            top: 0; left: 0; width: 100%; height: 100%;
            z-index: 0;
            overflow: hidden;
            pointer-events: none;
        }

        .blob {
            position: absolute;
            filter: blur(70px);
            opacity: 0.55;
            will-change: transform, border-radius;
        }

        .blob-1 {
            width: 80vw; max-width: 500px;
            height: 80vw; max-height: 500px;
            background: linear-gradient(135deg, var(--secondary-burgundy), var(--primary-burgundy));
            top: -10%; left: -20%;
            border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
            animation: liquid 12s infinite linear, float 18s infinite alternate;
        }

        .blob-2 {
            width: 90vw; max-width: 600px;
            height: 90vw; max-height: 600px;
            background: linear-gradient(135deg, var(--coffee-caramel), var(--accent-gold));
            bottom: -15%; right: -20%;
            border-radius: 60% 40% 30% 70% / 50% 40% 60% 50%;
            animation: liquid 15s infinite linear reverse, float 22s infinite alternate;
            animation-delay: -3s;
        }

        .particles {
            position: absolute;
            width: 2.5px; height: 2.5px;
            background: var(--accent-gold);
            border-radius: 50%;
            opacity: 0;
            animation: particleUp 5s infinite linear;
        }

        /* ---------------------------------
           2. Stylized Floral Stickers
        --------------------------------- */
        .flower {
            position: fixed;
            z-index: 1;
            opacity: 0.5;
            pointer-events: none;
            filter: drop-shadow(0 0 12px rgba(223, 182, 122, 0.3));
        }

        .flower-tl {
            width: 130px; height: 130px;
            top: 2dvh; left: -10px;
            transform: rotate(-15deg);
        }

        .flower-br {
            width: 140px; height: 140px;
            bottom: 2dvh; right: -20px;
            transform: rotate(160deg);
        }

        /* ---------------------------------
           3. Header & Typography
        --------------------------------- */
        .text-box {
            text-align: center;
            margin-bottom: 22px;
            padding: 0 15px;
            z-index: 10;
        }

        .tag-line {
            font-family: 'Space Mono', monospace;
            font-size: 0.72rem;
            letter-spacing: 4px;
            color: var(--accent-gold);
            text-transform: uppercase;
            margin-bottom: 6px;
        }

        .title {
            font-family: 'Playfair Display', serif;
            font-size: clamp(2.2rem, 7vw, 2.9rem);
            font-style: italic;
            font-weight: 700;
            margin-bottom: 6px;
            background: linear-gradient(135deg, #ffffff 20%, var(--accent-gold) 60%, var(--primary-burgundy) 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            filter: drop-shadow(0 0 20px rgba(223, 182, 122, 0.4));
        }

        .subtitle {
            font-family: 'Space Mono', monospace;
            font-size: 0.72rem;
            letter-spacing: 3px;
            color: rgba(255, 252, 246, 0.8);
            text-transform: uppercase;
            font-weight: 400;
        }

        /* ---------------------------------
           4. The Ultra Liquid Glass Wish Cards
        --------------------------------- */
        .stack {
            width: 92%;
            max-width: 410px;
            display: flex;
            flex-direction: column;
            gap: 22px;
            z-index: 10;
        }

        .promise-card {
            position: relative;
            width: 100%;
            height: 175px; 
            border-radius: 32px;
            background: rgba(20, 5, 11, 0.6);
            backdrop-filter: blur(30px) saturate(180%);
            -webkit-backdrop-filter: blur(30px) saturate(180%);
            border: 1px solid var(--glass-border);
            border-top: 1.5px solid rgba(255, 252, 246, 0.65);
            border-left: 1px solid rgba(255, 252, 246, 0.35);
            box-shadow: 0 25px 50px -10px rgba(0, 0, 0, 0.75), inset 0 0 20px rgba(223, 182, 122, 0.08);
            overflow: hidden;
            transition: all 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        .promise-card.claimed {
            border-color: var(--accent-gold);
            box-shadow: 0 0 40px rgba(223, 182, 122, 0.5), inset 0 0 25px rgba(223, 182, 122, 0.2);
            transform: scale(1.02);
        }

        .promise-card.disabled {
            opacity: 0.35;
            filter: grayscale(40%) blur(1px);
            pointer-events: none !important;
            transform: scale(0.96);
        }

        /* Secret Content Hidden Under Scratch */
        .gift-content {
            position: absolute;
            top: 0; left: 0; width: 100%; height: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            padding: 22px 20px;
            z-index: 1;
        }

        .gift-tag {
            font-family: 'Space Mono', monospace;
            font-size: 0.62rem;
            letter-spacing: 3px;
            color: var(--accent-gold);
            text-transform: uppercase;
            margin-bottom: 4px;
        }

        .icon { 
            font-size: 34px; 
            margin-bottom: 6px; 
            filter: drop-shadow(0 0 12px rgba(223, 182, 122, 0.5));
        }

        .gift-name { 
            font-family: 'Playfair Display', serif;
            font-weight: 700; 
            font-size: 1.45rem; 
            background: linear-gradient(to right, #ffffff, var(--accent-gold), var(--gold-glow));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 4px;
        }

        .gift-note { 
            font-size: 0.82rem; 
            color: rgba(255, 252, 246, 0.88); 
            font-weight: 300; 
            line-height: 1.4;
        }

        .claimed-stamp {
            display: none;
            position: absolute;
            top: 14px;
            right: 18px;
            font-family: 'Space Mono', monospace;
            font-size: 0.6rem;
            letter-spacing: 2px;
            color: #14050b;
            background: linear-gradient(135deg, #fffcf6, var(--accent-gold));
            padding: 4px 10px;
            border-radius: 20px;
            font-weight: 700;
            box-shadow: 0 0 15px rgba(223, 182, 122, 0.6);
            animation: popStamp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes popStamp {
            0% { transform: scale(0) rotate(-15deg); opacity: 0; }
            100% { transform: scale(1) rotate(-5deg); opacity: 1; }
        }

        /* Locked Frosted Overlay on Unchosen Card */
        .locked-overlay {
            display: none;
            position: absolute;
            top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(20, 5, 11, 0.75);
            backdrop-filter: blur(10px);
            z-index: 15;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.6s ease;
            pointer-events: none;
        }

        .locked-overlay.show {
            display: flex;
            opacity: 1;
        }

        .lock-icon {
            font-size: 22px;
            margin-bottom: 6px;
            color: var(--accent-gold);
        }

        .lock-text {
            font-family: 'Space Mono', monospace;
            font-size: 0.68rem;
            letter-spacing: 3px;
            color: rgba(255, 252, 246, 0.75);
            text-transform: uppercase;
        }

        /* Scratch Foil Canvas */
        .scratch-pad {
            position: absolute;
            top: 0; left: 0;
            width: 100%; height: 100%;
            z-index: 10;
            touch-action: none; 
            border-radius: 32px;
            transition: opacity 0.8s ease;
            cursor: pointer;
        }

        /* ---------------------------------
           5. Bottom Action
        --------------------------------- */
        .action-bar {
            margin-top: 25px;
            display: flex;
            flex-direction: column;
            align-items: center;
            z-index: 20;
            width: 90%;
            max-width: 410px;
        }

        .btn-continue {
            width: 100%;
            text-align: center;
            text-decoration: none;
            font-size: 0.85rem;
            font-weight: 700;
            letter-spacing: 3px;
            text-transform: uppercase;
            padding: 16px 20px;
            /* Liquid Glass Lens Body */
            background: linear-gradient(180deg, rgba(255, 252, 246, 0.14) 0%, rgba(20, 5, 11, 0.5) 100%);
            backdrop-filter: blur(24px) saturate(190%);
            -webkit-backdrop-filter: blur(24px) saturate(190%);
            border: 1px solid rgba(223, 182, 122, 0.35);
            border-top: 1.5px solid rgba(255, 255, 255, 0.75);
            border-left: 1px solid rgba(255, 255, 255, 0.45);
            border-radius: 50px;
            position: relative;
            overflow: hidden;
            box-shadow: 
                0 15px 35px rgba(0, 0, 0, 0.65), 
                0 0 25px rgba(168, 35, 76, 0.3),
                inset 0 1px 2px rgba(255, 255, 255, 0.6), 
                inset 0 -2px 6px rgba(0, 0, 0, 0.4);
            opacity: 0;
            pointer-events: none;
            transform: translateY(15px);
            transition: all 0.6s cubic-bezier(0.2, 0.8, 0.2, 1);
            cursor: pointer;
        }

        /* Metallic Text Embedded Inside the Glass */
        .btn-continue span {
            position: relative;
            z-index: 2;
            display: inline-block;
            background: linear-gradient(
                135deg,
                #ffffff 0%,
                #ffe8ba 20%,
                #dfb67a 40%,
                #ffffff 55%,
                #b87340 72%,
                #ffe0a0 88%,
                #dfb67a 100%
            );
            background-size: 200% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            filter: drop-shadow(0 1px 0px rgba(255, 255, 255, 0.6)) 
                    drop-shadow(0 2px 5px rgba(0, 0, 0, 0.8));
            animation: textMetalShimmer 6s linear infinite;
        }

        /* Top Glass Convex Lens Highlight */
        .btn-continue::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0;
            height: 48%;
            background: linear-gradient(to bottom, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.02));
            border-radius: 50px 50px 100px 100px / 25px 25px 15px 15px;
            pointer-events: none;
            z-index: 1;
        }

        /* Glass Sheen sweeping reflection */
        .btn-continue::after {
            content: '';
            position: absolute;
            top: -50%; left: -100%;
            width: 100%; height: 200%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
            transform: rotate(35deg);
            transition: all 0.6s ease;
            z-index: 3;
            pointer-events: none;
        }

        .btn-continue.active {
            opacity: 1;
            pointer-events: auto;
            transform: translateY(0);
        }

        @media (hover: hover) {
            .btn-continue:hover {
                transform: translateY(-3px) scale(1.02);
                background: linear-gradient(180deg, rgba(255, 252, 246, 0.22) 0%, rgba(168, 35, 76, 0.4) 100%);
                border-color: var(--accent-gold);
                box-shadow: 
                    0 20px 45px rgba(0, 0, 0, 0.8), 
                    0 0 35px rgba(223, 182, 122, 0.5),
                    inset 0 1px 3px rgba(255, 255, 255, 0.8);
            }
            .btn-continue:hover::after {
                left: 120%;
            }
        }

        .btn-continue:active {
            transform: translateY(1px) scale(0.97);
        }

        @keyframes textMetalShimmer {
            0% { background-position: 0% center; }
            100% { background-position: 200% center; }
        }

        /* ---------------------------------
           6. Keyframes
        --------------------------------- */
        @keyframes liquid {
            0% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
            34% { border-radius: 70% 30% 50% 50% / 30% 30% 70% 70%; }
            67% { border-radius: 100% 60% 60% 100% / 100% 100% 60% 60%; }
            100% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
        }

        @keyframes float {
            0% { transform: translateY(0px) rotate(0deg); }
            100% { transform: translateY(20px) rotate(5deg); }
        }

        @keyframes particleUp {
            0% { transform: translateY(100vh) scale(0); opacity: 0; }
            20% { opacity: 1; transform: translateY(80dvh) scale(1); }
            80% { opacity: 1; transform: translateY(20dvh) scale(1); }
            100% { transform: translateY(-10dvh) scale(0); opacity: 0; }
        }

    /* =========================================================
       CHAPTER 06: THE TIMELINE & CLOCK CSS (Exact from page6.html)
       ========================================================= */
    :root {
            --primary-burgundy: #a8234c;
            --secondary-burgundy: #7a1534;
            --deep-burgundy: #14050b;
            --accent-cream: #fffcf6;
            --accent-gold: #dfb67a;
            --gold-glow: #ffe3a8;
            --coffee-caramel: #8f5a3e;
            --glass-border: rgba(223, 182, 122, 0.35);
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            -webkit-tap-highlight-color: transparent;
            user-select: none;
        }

        body {
            background-color: var(--deep-burgundy);
            font-family: 'Poppins', sans-serif;
            color: #ffffff;
            overflow: hidden;
            display: flex;
            justify-content: center;
            align-items: center;
            min-height: 100dvh;
            padding: 20px;
        }

        /* Fixed Liquid Background */
        .fixed-bg {
            position: fixed;
            top: 0; left: 0; width: 100vw; height: 100vh;
            z-index: -1;
            overflow: hidden;
            pointer-events: none;
        }

        .blob {
            position: absolute;
            filter: blur(65px);
            opacity: 0.55;
            animation: float 15s infinite alternate ease-in-out;
            will-change: transform, border-radius;
        }

        .blob-1 {
            width: 380px; height: 380px;
            background: linear-gradient(135deg, var(--secondary-burgundy), var(--primary-burgundy));
            top: 5%; left: -20%;
            border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
            animation: liquid 12s infinite linear, float 18s infinite alternate;
        }

        .blob-2 {
            width: 420px; height: 420px;
            background: linear-gradient(135deg, var(--accent-gold), var(--coffee-caramel));
            bottom: -5%; right: -20%;
            border-radius: 60% 40% 30% 70% / 50% 40% 60% 50%;
            animation: liquid 15s infinite linear reverse, float 22s infinite alternate;
            animation-delay: -5s;
        }

        /* Floral Corner Stickers */
        .flower {
            position: fixed;
            z-index: 0;
            opacity: 0.55;
            pointer-events: none;
            filter: drop-shadow(0 0 12px rgba(223, 182, 122, 0.35));
        }

        .flower-tr {
            width: 120px; height: 120px;
            top: 3dvh; right: -10px;
            transform: rotate(45deg);
        }

        .flower-bl {
            width: 130px; height: 130px;
            bottom: 3dvh; left: -15px;
            transform: rotate(-45deg);
        }

        /* Liquid Glass Container */
        .glass-panel {
            width: 100%;
            max-width: 420px;
            background: rgba(20, 5, 11, 0.62);
            backdrop-filter: blur(32px) saturate(180%);
            -webkit-backdrop-filter: blur(32px) saturate(180%);
            border: 1px solid var(--glass-border);
            border-top: 1.5px solid rgba(255, 252, 246, 0.65);
            border-left: 1px solid rgba(255, 252, 246, 0.35);
            border-radius: 36px;
            padding: 40px 26px;
            text-align: center;
            box-shadow: 0 30px 70px -12px rgba(0, 0, 0, 0.8), inset 0 0 20px rgba(223, 182, 122, 0.08);
            position: relative;
            min-height: 490px;
            display: flex;
            flex-direction: column;
            justify-content: center;
            overflow: hidden;
            transition: all 0.6s ease;
        }

        .glass-panel::before {
            content: '';
            position: absolute;
            top: 0; left: -100%;
            width: 50%; height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,252,246,0.06), transparent);
            transform: skewX(-20deg);
            pointer-events: none;
            animation: glare 6s infinite ease-in-out;
        }

        @keyframes glare {
            0%, 70% { left: -100%; }
            100% { left: 200%; }
        }

        .header h1 {
            font-family: 'Playfair Display', serif;
            font-size: 2rem;
            font-style: italic;
            font-weight: 700;
            margin-bottom: 5px;
            background: linear-gradient(135deg, #ffffff 20%, var(--accent-gold) 60%, var(--primary-burgundy) 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            filter: drop-shadow(0 0 15px rgba(223, 182, 122, 0.4));
        }

        .header p {
            font-family: 'Space Mono', monospace;
            font-size: 0.72rem;
            color: var(--accent-gold);
            text-transform: uppercase;
            letter-spacing: 3px;
            margin-bottom: 26px;
        }

        /* ---------------------------------
           Phase 1: The Calendar
        --------------------------------- */
        #calendar-phase {
            transition: opacity 0.6s ease, transform 0.6s ease;
        }

        .month-title {
            font-family: 'Playfair Display', serif;
            font-size: 1.5rem;
            font-style: italic;
            color: #ffffff;
            margin-bottom: 15px;
            letter-spacing: 1px;
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 8px;
        }

        .month-title span {
            color: var(--accent-gold);
            font-family: 'Space Mono', monospace;
            font-size: 1rem;
            font-style: normal;
        }

        .weekdays {
            display: grid;
            grid-template-columns: repeat(7, 1fr);
            gap: 5px;
            margin-bottom: 10px;
            font-size: 0.68rem;
            font-family: 'Space Mono', monospace;
            color: rgba(223, 182, 122, 0.7);
            text-transform: uppercase;
        }

        .days-grid {
            display: grid;
            grid-template-columns: repeat(7, 1fr);
            gap: 8px;
        }

        .day {
            aspect-ratio: 1;
            display: flex;
            justify-content: center;
            align-items: center;
            font-size: 0.85rem;
            color: rgba(255,255,255,0.8);
            border-radius: 12px;
            background: rgba(255, 252, 246, 0.04);
            border: 1px solid rgba(223, 182, 122, 0.15);
            transition: all 0.3s ease;
        }

        .day.empty {
            background: transparent;
            border-color: transparent;
            pointer-events: none;
        }

        /* The Special Day (October 12) */
        .day.target {
            background: rgba(168, 35, 76, 0.35);
            border: 1.5px solid var(--accent-gold);
            color: #ffffff;
            font-weight: 700;
            box-shadow: 0 0 20px rgba(223, 182, 122, 0.6), inset 0 0 10px rgba(255, 227, 168, 0.3);
            cursor: pointer;
            animation: pulseTarget 2s infinite;
        }

        .day.target:active {
            transform: scale(0.9);
            background: rgba(168, 35, 76, 0.6);
        }

        .instruction {
            font-size: 0.82rem;
            color: rgba(255,252,246,0.8);
            margin-top: 25px;
            font-style: italic;
            animation: pulse 2s infinite;
        }

        /* ---------------------------------
           Phase 2: Live Time Spent Clock
        --------------------------------- */
        #countdown-phase {
            display: none;
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.8s ease, transform 0.8s ease;
            flex-direction: column;
            align-items: center;
        }

        .countdown-title {
            font-family: 'Playfair Display', serif;
            font-size: 1.6rem;
            font-style: italic;
            background: linear-gradient(135deg, #ffffff 20%, var(--accent-gold) 60%, var(--primary-burgundy) 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 8px;
        }

        .since-tag {
            font-family: 'Space Mono', monospace;
            font-size: 0.72rem;
            letter-spacing: 3px;
            color: var(--accent-gold);
            text-transform: uppercase;
            margin-bottom: 25px;
        }

        .timer-row {
            display: grid;
            grid-template-columns: repeat(4, 1fr);
            gap: 10px;
            width: 100%;
            margin-bottom: 30px;
        }

        .time-box {
            display: flex;
            flex-direction: column;
            align-items: center;
            background: rgba(20, 5, 11, 0.7);
            backdrop-filter: blur(16px);
            border: 1px solid var(--glass-border);
            border-top: 1.5px solid rgba(255, 252, 246, 0.6);
            border-radius: 18px;
            padding: 16px 6px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.5), inset 0 0 10px rgba(223, 182, 122, 0.08);
        }

        .time-val {
            font-family: 'Space Mono', monospace;
            font-size: 1.5rem;
            font-weight: 700;
            color: #ffffff;
            text-shadow: 0 0 12px var(--gold-glow);
            line-height: 1.1;
            margin-bottom: 6px;
        }

        .time-label {
            font-family: 'Space Mono', monospace;
            font-size: 0.6rem;
            text-transform: uppercase;
            letter-spacing: 2px;
            color: var(--accent-gold);
        }

        .time-quote {
            font-size: 0.88rem;
            color: rgba(255, 252, 246, 0.85);
            font-style: italic;
            line-height: 1.6;
            margin-bottom: 28px;
            padding: 0 10px;
        }

        /* Button */
        .btn-continue {
            display: inline-block;
            width: 100%;
            padding: 16px 20px;
            font-size: 0.85rem;
            font-weight: 700;
            letter-spacing: 3px;
            text-transform: uppercase;
            text-decoration: none;
            text-align: center;
            /* Liquid Glass Lens Body */
            background: linear-gradient(180deg, rgba(255, 252, 246, 0.14) 0%, rgba(20, 5, 11, 0.5) 100%);
            backdrop-filter: blur(24px) saturate(190%);
            -webkit-backdrop-filter: blur(24px) saturate(190%);
            border: 1px solid rgba(223, 182, 122, 0.35);
            border-top: 1.5px solid rgba(255, 255, 255, 0.75);
            border-left: 1px solid rgba(255, 255, 255, 0.45);
            border-radius: 50px;
            position: relative;
            overflow: hidden;
            box-shadow: 
                0 15px 35px rgba(0, 0, 0, 0.65), 
                0 0 25px rgba(168, 35, 76, 0.3),
                inset 0 1px 2px rgba(255, 255, 255, 0.6), 
                inset 0 -2px 6px rgba(0, 0, 0, 0.4);
            transition: all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
            cursor: pointer;
        }

        /* Metallic Text Embedded Inside the Glass */
        .btn-continue span {
            position: relative;
            z-index: 2;
            display: inline-block;
            background: linear-gradient(
                135deg,
                #ffffff 0%,
                #ffe8ba 20%,
                #dfb67a 40%,
                #ffffff 55%,
                #b87340 72%,
                #ffe0a0 88%,
                #dfb67a 100%
            );
            background-size: 200% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            filter: drop-shadow(0 1px 0px rgba(255, 255, 255, 0.6)) 
                    drop-shadow(0 2px 5px rgba(0, 0, 0, 0.8));
            animation: textMetalShimmer 6s linear infinite;
        }

        /* Top Glass Convex Lens Highlight */
        .btn-continue::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0;
            height: 48%;
            background: linear-gradient(to bottom, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.02));
            border-radius: 50px 50px 100px 100px / 25px 25px 15px 15px;
            pointer-events: none;
            z-index: 1;
        }

        /* Glass Sheen sweeping reflection */
        .btn-continue::after {
            content: '';
            position: absolute;
            top: -50%; left: -100%;
            width: 100%; height: 200%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
            transform: rotate(35deg);
            transition: all 0.6s ease;
            z-index: 3;
            pointer-events: none;
        }

        @media (hover: hover) {
            .btn-continue:hover {
                transform: translateY(-3px) scale(1.02);
                background: linear-gradient(180deg, rgba(255, 252, 246, 0.22) 0%, rgba(168, 35, 76, 0.4) 100%);
                border-color: var(--accent-gold);
                box-shadow: 
                    0 20px 45px rgba(0, 0, 0, 0.8), 
                    0 0 35px rgba(223, 182, 122, 0.5),
                    inset 0 1px 3px rgba(255, 255, 255, 0.8);
            }
            .btn-continue:hover::after {
                left: 120%;
            }
        }

        .btn-continue:active {
            transform: translateY(1px) scale(0.97);
        }

        @keyframes textMetalShimmer {
            0% { background-position: 0% center; }
            100% { background-position: 200% center; }
        }

        /* Animations */
        @keyframes pulseTarget {
            0%, 100% { box-shadow: 0 0 10px rgba(223, 182, 122, 0.4); border-color: rgba(223, 182, 122, 0.6); transform: scale(1); }
            50% { box-shadow: 0 0 25px rgba(223, 182, 122, 0.9); border-color: #ffffff; transform: scale(1.08); }
        }

        @keyframes liquid {
            0% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
            34% { border-radius: 70% 30% 50% 50% / 30% 30% 70% 70%; }
            67% { border-radius: 100% 60% 60% 100% / 100% 100% 60% 60%; }
            100% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
        }

        @keyframes float {
            0% { transform: translateY(0px) rotate(0deg); }
            100% { transform: translateY(22px) rotate(6deg); }
        }

        @keyframes pulse {
            0%, 100% { opacity: 0.5; }
            50% { opacity: 1; }
        }

    /* =========================================================
       CHAPTER 07: CANDLE BLOWOUT CSS (Exact from page7.html)
       ========================================================= */
    :root {
            --primary-burgundy: #a8234c;
            --secondary-burgundy: #7a1534;
            --deep-burgundy: #14050b;
            --accent-cream: #fffcf6;
            --accent-gold: #dfb67a;
            --gold-glow: #ffe3a8;
            --coffee-caramel: #8f5a3e;
            --glass-bg: rgba(255, 252, 246, 0.05);
            --glass-border: rgba(223, 182, 122, 0.35);
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            -webkit-tap-highlight-color: transparent;
        }

        body {
            background-color: var(--deep-burgundy);
            font-family: 'Poppins', sans-serif;
            color: var(--accent-cream);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            overflow: hidden;
            position: relative;
            user-select: none;
            -webkit-user-select: none;
            transition: background-color 1.5s cubic-bezier(0.2, 0.8, 0.2, 1);
        }

        /* ---------------------------------
           1. Dynamic Liquid Glass Background
        --------------------------------- */
        .bg-container {
            position: fixed;
            top: 0; left: 0; width: 100vw; height: 100vh;
            z-index: 0;
            overflow: hidden;
            pointer-events: none;
        }

        .blob {
            position: absolute;
            filter: blur(70px);
            opacity: 0.35;
            transition: opacity 1.8s ease, transform 1.8s ease;
            will-change: transform, border-radius;
        }

        .blob-1 {
            width: 80vw; max-width: 500px;
            height: 80vw; max-height: 500px;
            background: linear-gradient(135deg, var(--primary-burgundy), #ff1e56);
            top: 10%; left: -15%;
            border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
            animation: liquid 14s infinite linear, float 18s infinite alternate;
        }

        .blob-2 {
            width: 85vw; max-width: 550px;
            height: 85vw; max-height: 550px;
            background: linear-gradient(135deg, var(--accent-gold), var(--coffee-caramel));
            bottom: -10%; right: -15%;
            border-radius: 60% 40% 30% 70% / 50% 40% 60% 50%;
            animation: liquid 16s infinite linear reverse, float 22s infinite alternate;
            animation-delay: -2s;
        }

        .bg-container.active .blob {
            opacity: 0.65;
        }

        /* Floral Corner Stickers */
        .flower {
            position: absolute;
            width: 80px;
            height: 80px;
            opacity: 0.25;
            pointer-events: none;
            z-index: 2;
        }
        .flower-tl { top: 20px; left: 20px; }
        .flower-br { bottom: 20px; right: 20px; transform: rotate(180deg); }

        /* ---------------------------------
           2. Candle Scene
        --------------------------------- */
        .candle-wrapper {
            position: relative;
            z-index: 10;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            transition: opacity 0.8s ease, transform 0.8s ease;
        }

        .header-tag {
            font-family: 'Space Mono', monospace;
            font-size: 0.72rem;
            letter-spacing: 5px;
            color: var(--accent-gold);
            text-transform: uppercase;
            margin-bottom: 8px;
            opacity: 0.9;
        }

        .instruction {
            font-family: 'Playfair Display', serif;
            font-size: clamp(1.4rem, 5vw, 1.8rem);
            font-style: italic;
            color: var(--accent-cream);
            margin-bottom: 40px;
            text-shadow: 0 0 20px rgba(223, 182, 122, 0.4);
            text-align: center;
            padding: 0 20px;
        }

        .candle-stand {
            position: relative;
            display: flex;
            flex-direction: column;
            align-items: center;
            cursor: pointer;
            padding: 20px;
        }

        /* Ambient Aura behind Flame */
        .flame-aura {
            position: absolute;
            top: 0px;
            width: 130px;
            height: 130px;
            background: radial-gradient(circle, rgba(255, 227, 168, 0.4) 0%, rgba(168, 35, 76, 0.15) 50%, transparent 75%);
            border-radius: 50%;
            filter: blur(14px);
            pointer-events: none;
            animation: auraPulse 2.5s infinite ease-in-out;
            transition: opacity 0.6s ease;
        }

        @keyframes auraPulse {
            0%, 100% { transform: scale(1); opacity: 0.6; }
            50% { transform: scale(1.18); opacity: 0.9; }
        }

        /* Flame Container */
        .flame-box {
            position: relative;
            width: 44px;
            height: 70px;
            cursor: pointer;
            z-index: 5;
            display: flex;
            justify-content: center;
        }

        .flame {
            position: absolute;
            bottom: 0;
            width: 32px;
            height: 58px;
            background: linear-gradient(to top, #ffffff 0%, #ffe3a8 30%, #ff9a3c 70%, #a8234c 100%);
            border-radius: 50% 50% 35% 35% / 60% 60% 40% 40%;
            box-shadow: 0 0 25px #ffe3a8, 0 0 45px #ff758c, 0 0 70px rgba(223, 182, 122, 0.5);
            animation: flicker 1.8s infinite ease-in-out alternate;
            transform-origin: center bottom;
            transition: all 0.4s cubic-bezier(0.1, 0.9, 0.2, 1);
        }

        .flame-inner {
            position: absolute;
            bottom: 2px;
            width: 14px;
            height: 28px;
            background: radial-gradient(circle, #ffffff 40%, #ffe3a8 80%);
            border-radius: 50% 50% 35% 35%;
            filter: blur(1px);
        }

        @keyframes flicker {
            0% { transform: scale(1) rotate(-1deg); }
            25% { transform: scale(1.05, 0.96) rotate(2deg); }
            50% { transform: scale(0.96, 1.04) rotate(-2deg); }
            75% { transform: scale(1.03, 0.98) rotate(1deg); }
            100% { transform: scale(1) rotate(0deg); }
        }

        /* Wick */
        .wick {
            width: 4px;
            height: 16px;
            background: #2b141e;
            border-radius: 2px 2px 0 0;
            margin-top: -2px;
            position: relative;
            z-index: 2;
        }

        .wick-ember {
            position: absolute;
            top: 0;
            left: 50%;
            transform: translateX(-50%);
            width: 5px;
            height: 5px;
            background: #ff5533;
            border-radius: 50%;
            box-shadow: 0 0 8px #ff5533;
            opacity: 0;
            transition: opacity 0.5s ease;
        }

        /* Candle Pillar - Liquid Glass Cylinder */
        .candle-pillar {
            width: 42px;
            height: 140px;
            background: linear-gradient(135deg, rgba(255, 252, 246, 0.22) 0%, rgba(223, 182, 122, 0.1) 50%, rgba(66, 11, 28, 0.35) 100%);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(223, 182, 122, 0.4);
            border-top: 1px solid rgba(255, 252, 246, 0.7);
            border-radius: 12px 12px 6px 6px;
            box-shadow: 0 15px 35px rgba(0,0,0,0.6), inset 0 2px 10px rgba(255,255,255,0.2), inset 0 -5px 15px rgba(0,0,0,0.4);
            position: relative;
            overflow: hidden;
        }

        /* Wax Drippings */
        .wax-drip {
            position: absolute;
            top: 0;
            left: 6px;
            width: 8px;
            height: 35px;
            background: rgba(255, 252, 246, 0.35);
            border-radius: 0 0 5px 5px;
            filter: blur(0.5px);
        }
        .wax-drip-2 {
            left: 24px;
            height: 22px;
            width: 7px;
        }

        /* Candle Plate */
        .candle-plate {
            width: 110px;
            height: 14px;
            background: rgba(223, 182, 122, 0.15);
            backdrop-filter: blur(15px);
            border: 1px solid rgba(223, 182, 122, 0.4);
            border-radius: 50%;
            margin-top: -6px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.5);
        }

        /* ---------------------------------
           3. Realistic Wispy Smoke Canvas
        --------------------------------- */
        #smokeCanvas {
            position: absolute;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            pointer-events: none;
            z-index: 15;
        }

        /* ---------------------------------
           4. Birthday Reveal Glass Card
        --------------------------------- */
        .reveal-card {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) scale(0.85);
            width: 90%;
            max-width: 480px;
            padding: 48px 30px;
            background: rgba(20, 5, 11, 0.65);
            backdrop-filter: blur(30px) saturate(190%);
            -webkit-backdrop-filter: blur(30px) saturate(190%);
            border: 1px solid var(--glass-border);
            border-top: 1.5px solid rgba(255, 252, 246, 0.65);
            border-left: 1px solid rgba(255, 252, 246, 0.4);
            border-radius: 36px;
            box-shadow: 0 35px 80px rgba(0,0,0,0.8), 0 0 40px rgba(168, 35, 76, 0.35), inset 0 0 25px rgba(223, 182, 122, 0.1);
            text-align: center;
            opacity: 0;
            pointer-events: none;
            transition: all 1.2s cubic-bezier(0.2, 0.9, 0.2, 1);
            z-index: 20;
        }

        .reveal-card.show {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
            pointer-events: auto;
        }

        .reveal-badge {
            font-family: 'Space Mono', monospace;
            font-size: 0.72rem;
            letter-spacing: 5px;
            color: var(--accent-gold);
            text-transform: uppercase;
            margin-bottom: 16px;
        }

        .reveal-title {
            font-family: 'Bodoni Moda', 'Playfair Display', serif;
            font-size: clamp(2.2rem, 7.5vw, 3.2rem);
            font-style: italic;
            font-weight: 700;
            line-height: 1.18;
            margin-bottom: 16px;
            text-align: center;
        }

        .reveal-title .line-1 {
            display: block;
            background: linear-gradient(
                135deg, 
                #ffffff 0%, 
                #ffe8ba 18%, 
                #dfb67a 34%, 
                #ffffff 50%, 
                #b86a3d 68%, 
                #ffe0a0 85%, 
                #dfb67a 100%
            );
            background-size: 200% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            filter: drop-shadow(0 1px 1px rgba(255, 240, 200, 0.6))
                    drop-shadow(0 4px 14px rgba(0, 0, 0, 0.75))
                    drop-shadow(0 0 25px rgba(223, 182, 122, 0.4));
            animation: textMetalShimmer 8s linear infinite;
        }

        .reveal-title .name-highlight {
            display: inline-block;
            margin-top: 4px;
            font-size: clamp(2.5rem, 8.5vw, 3.8rem);
            background: linear-gradient(
                135deg, 
                #ffffff 0%, 
                #fff4db 20%, 
                #ffd285 40%, 
                #ffffff 60%, 
                #dfb67a 80%, 
                #ffffff 100%
            );
            background-size: 200% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            filter: drop-shadow(0 2px 2px rgba(255, 255, 255, 0.7))
                    drop-shadow(0 0 30px rgba(223, 182, 122, 0.6));
            animation: textMetalShimmer 6s linear infinite reverse;
        }

        .reveal-sub {
            font-size: 0.95rem;
            color: rgba(255, 252, 246, 0.88);
            line-height: 1.75;
            font-weight: 300;
            margin-bottom: 32px;
            padding: 0 5px;
        }

        .glass-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
            padding: 16px 42px;
            font-size: 0.85rem;
            letter-spacing: 3px;
            text-transform: uppercase;
            text-decoration: none;
            /* Liquid Glass Lens Body */
            background: linear-gradient(180deg, rgba(255, 252, 246, 0.14) 0%, rgba(20, 5, 11, 0.5) 100%);
            backdrop-filter: blur(24px) saturate(190%);
            -webkit-backdrop-filter: blur(24px) saturate(190%);
            border: 1px solid rgba(223, 182, 122, 0.35);
            border-top: 1.5px solid rgba(255, 252, 246, 0.75);
            border-left: 1px solid rgba(255, 252, 246, 0.45);
            border-radius: 50px;
            position: relative;
            overflow: hidden;
            box-shadow: 
                0 15px 35px rgba(0,0,0,0.65), 
                0 0 25px rgba(168, 35, 76, 0.35),
                inset 0 1px 2px rgba(255, 255, 255, 0.6), 
                inset 0 -2px 6px rgba(0, 0, 0, 0.4);
            transition: all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
            cursor: pointer;
            font-family: 'Poppins', sans-serif;
            font-weight: 700;
        }

        /* Metallic Text Embedded Inside the Glass */
        .glass-btn span {
            position: relative;
            z-index: 2;
            display: inline-block;
            background: linear-gradient(
                135deg,
                #ffffff 0%,
                #ffe8ba 20%,
                #dfb67a 40%,
                #ffffff 55%,
                #b87340 72%,
                #ffe0a0 88%,
                #dfb67a 100%
            );
            background-size: 200% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            filter: drop-shadow(0 1px 0px rgba(255, 255, 255, 0.6)) 
                    drop-shadow(0 2px 5px rgba(0, 0, 0, 0.8));
            animation: textMetalShimmer 6s linear infinite;
        }

        /* Top Glass Convex Lens Highlight */
        .glass-btn::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0;
            height: 48%;
            background: linear-gradient(to bottom, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.02));
            border-radius: 50px 50px 100px 100px / 25px 25px 15px 15px;
            pointer-events: none;
            z-index: 1;
        }

        /* Glass Sheen sweeping reflection */
        .glass-btn::after {
            content: '';
            position: absolute;
            top: -50%; left: -100%;
            width: 100%; height: 200%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
            transform: rotate(35deg);
            transition: all 0.6s ease;
            z-index: 3;
            pointer-events: none;
        }

        @media (hover: hover) {
            .glass-btn:hover {
                transform: translateY(-3px) scale(1.02);
                background: linear-gradient(180deg, rgba(255, 252, 246, 0.22) 0%, rgba(168, 35, 76, 0.45) 100%);
                border-color: var(--accent-gold);
                box-shadow: 
                    0 20px 45px rgba(0, 0, 0, 0.8), 
                    0 0 35px rgba(223, 182, 122, 0.5),
                    inset 0 1px 3px rgba(255, 255, 255, 0.8);
            }
            .glass-btn:hover::after {
                left: 120%;
            }
        }

        .glass-btn:active {
            transform: translateY(1px) scale(0.97);
        }

        @keyframes textMetalShimmer {
            0% { background-position: 0% center; }
            100% { background-position: 200% center; }
        }

        /* ---------------------------------
           Animations
        --------------------------------- */
        @keyframes liquid {
            0% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
            34% { border-radius: 70% 30% 50% 50% / 30% 30% 70% 70%; }
            67% { border-radius: 100% 60% 60% 100% / 100% 100% 60% 60%; }
            100% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
        }

        @keyframes float {
            0% { transform: translateY(0px) rotate(0deg); }
            100% { transform: translateY(25px) rotate(6deg); }
        }

    /* =========================================================
       CHAPTER 08: 6-DIGIT CIPHER KEYPAD CSS (Exact from page8.html)
       ========================================================= */
    :root {
            --primary-burgundy: #a8234c;
            --secondary-burgundy: #7a1534;
            --deep-burgundy: #14050b;
            --accent-cream: #fffcf6;
            --accent-gold: #dfb67a;
            --gold-glow: #ffe3a8;
            --coffee-caramel: #8f5a3e;
            --error-red: #ff3366;
            --success-gold: #dfb67a;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            -webkit-tap-highlight-color: transparent;
        }

        body {
            background-color: var(--deep-burgundy);
            color: white;
            font-family: 'Poppins', sans-serif;
            min-height: 100dvh;
            width: 100vw;
            overflow-x: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
            position: relative;
            padding: 20px 10px;
        }

        /* ---------------------------------
           1. Dynamic Liquid Background
        --------------------------------- */
        .bg-container {
            position: fixed;
            top: 0; left: 0; width: 100%; height: 100%;
            z-index: -1;
            overflow: hidden;
            pointer-events: none;
        }

        .blob {
            position: absolute;
            filter: blur(65px);
            opacity: 0.55;
            will-change: transform, border-radius;
        }

        .blob-1 {
            width: 80vw; max-width: 500px;
            height: 80vw; max-height: 500px;
            background: linear-gradient(135deg, var(--secondary-burgundy), var(--primary-burgundy));
            top: 10%; left: -20%;
            border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
            animation: liquid 12s infinite linear, float 18s infinite alternate;
        }

        .blob-2 {
            width: 90vw; max-width: 600px;
            height: 90vw; max-height: 600px;
            background: linear-gradient(135deg, var(--accent-gold), var(--coffee-caramel));
            bottom: -10%; right: -20%;
            border-radius: 60% 40% 30% 70% / 50% 40% 60% 50%;
            animation: liquid 15s infinite linear reverse, float 22s infinite alternate;
            animation-delay: -3s;
        }

        .particles {
            position: absolute;
            width: 2.5px; height: 2.5px;
            background: var(--accent-gold);
            border-radius: 50%;
            opacity: 0;
            animation: particleUp 6s infinite linear;
        }

        /* ---------------------------------
           2. Stylized Floral Stickers
        --------------------------------- */
        .flower {
            position: fixed;
            z-index: 0;
            opacity: 0.55;
            pointer-events: none;
            filter: drop-shadow(0 0 14px rgba(223, 182, 122, 0.35));
        }

        .flower-tr {
            width: 130px; height: 130px;
            top: 3dvh; right: -15px;
            transform: rotate(45deg);
        }

        .flower-bl {
            width: 140px; height: 140px;
            bottom: 3dvh; left: -20px;
            transform: rotate(-45deg);
        }

        /* ---------------------------------
           3. The Liquid Glass Terminal
        --------------------------------- */
        .terminal-card {
            width: 92%;
            max-width: 410px;
            background: rgba(20, 5, 11, 0.65);
            backdrop-filter: blur(34px) saturate(190%);
            -webkit-backdrop-filter: blur(34px) saturate(190%);
            border: 1px solid rgba(223, 182, 122, 0.3);
            border-top: 1.5px solid rgba(255, 252, 246, 0.65);
            border-left: 1px solid rgba(255, 252, 246, 0.35);
            border-radius: 38px;
            padding: 38px 26px; 
            text-align: center;
            position: relative;
            z-index: 10;
            box-shadow: 
                0 30px 70px -12px rgba(0, 0, 0, 0.8), 
                inset 0 0 20px rgba(223, 182, 122, 0.08),
                inset 0 1px 1px rgba(255, 252, 246, 0.4);
            overflow: hidden;
            transition: border-color 0.4s ease, box-shadow 0.4s ease;
        }

        /* Scanning Laser Line */
        .scan-line {
            position: absolute;
            top: -10%; left: 0;
            width: 100%; height: 2px;
            background: linear-gradient(90deg, transparent, var(--accent-gold), transparent);
            box-shadow: 0 0 15px var(--accent-gold);
            opacity: 0.6;
            animation: scan 4s linear infinite;
            pointer-events: none;
        }

        .header {
            font-family: 'Space Mono', monospace;
            font-size: 0.78rem;
            letter-spacing: 4px;
            color: var(--accent-gold);
            margin-bottom: 8px;
            text-transform: uppercase;
        }

        .sub-header {
            font-size: 0.72rem;
            letter-spacing: 2.5px;
            color: rgba(255, 252, 246, 0.65);
            text-transform: uppercase;
            margin-bottom: 22px;
        }

        /* ---------------------------------
           4. 6-Digit PIN Indicators
        --------------------------------- */
        .pin-container {
            display: flex;
            justify-content: center;
            gap: 14px;
            margin-bottom: 25px;
        }

        .pin-dot {
            width: 14px;
            height: 14px;
            border-radius: 50%;
            background: rgba(255, 252, 246, 0.08);
            border: 1.5px solid rgba(223, 182, 122, 0.4);
            transition: all 0.25s cubic-bezier(0.2, 0.8, 0.2, 1);
            box-shadow: inset 0 2px 4px rgba(0,0,0,0.5);
        }

        .pin-dot.active {
            background: linear-gradient(135deg, var(--accent-gold), var(--primary-burgundy));
            border-color: #ffffff;
            transform: scale(1.2);
            box-shadow: 0 0 14px var(--gold-glow);
        }

        /* ---------------------------------
           5. iPhone-Style Circular Keypad
        --------------------------------- */
        .keypad-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 14px 18px;
            max-width: 300px;
            margin: 0 auto;
        }

        .keypad-btn {
            width: 68px;
            height: 68px;
            border-radius: 50%;
            background: rgba(255, 252, 246, 0.06);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid rgba(223, 182, 122, 0.25);
            border-top: 1.5px solid rgba(255, 252, 246, 0.5);
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            cursor: pointer;
            user-select: none;
            margin: 0 auto;
            color: #ffffff;
            transition: all 0.2s cubic-bezier(0.2, 0.8, 0.2, 1);
            box-shadow: 0 8px 20px rgba(0,0,0,0.35);
        }

        .keypad-btn:hover {
            background: rgba(168, 35, 76, 0.28);
            border-color: var(--accent-gold);
            transform: translateY(-2px);
            box-shadow: 0 12px 25px rgba(0,0,0,0.5), 0 0 16px rgba(223, 182, 122, 0.35);
        }

        .keypad-btn:active {
            transform: scale(0.9);
            background: rgba(168, 35, 76, 0.5);
            box-shadow: inset 0 2px 8px rgba(0,0,0,0.6);
        }

        .digit {
            font-size: 1.65rem;
            font-weight: 400;
            line-height: 1;
            font-family: 'Poppins', sans-serif;
        }

        .letters {
            font-family: 'Space Mono', monospace;
            font-size: 0.52rem;
            letter-spacing: 1.8px;
            color: var(--accent-gold);
            margin-top: 2px;
            text-transform: uppercase;
        }

        .keypad-btn.action-btn {
            background: transparent;
            border: none;
            box-shadow: none;
            font-family: 'Space Mono', monospace;
            font-size: 0.75rem;
            letter-spacing: 2px;
            color: var(--accent-gold);
        }

        .keypad-btn.action-btn:hover {
            background: rgba(223, 182, 122, 0.12);
            border-radius: 50%;
        }

        .keypad-btn.action-btn:active {
            transform: scale(0.9);
        }

        /* ---------------------------------
           6. Decryption Display (Matrix Scramble)
        --------------------------------- */
        .decrypt-display {
            display: none;
            font-family: 'Space Mono', monospace;
            font-size: 1.35rem;
            letter-spacing: 4px;
            margin: 35px 0 25px;
            font-weight: 700;
            background: linear-gradient(135deg, #ffffff 20%, var(--accent-gold) 60%, var(--primary-burgundy) 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            min-height: 35px;
            text-shadow: 0 0 25px rgba(223, 182, 122, 0.5);
        }

        .status-msg {
            font-family: 'Space Mono', monospace;
            font-size: 0.75rem;
            letter-spacing: 2px;
            min-height: 18px;
            margin-top: 15px;
            transition: color 0.3s;
            color: rgba(255, 252, 246, 0.6);
        }

        /* Success Button */
        .btn-next {
            display: none; 
            width: 100%;
            margin: 25px auto 0;
            font-family: 'Poppins', sans-serif;
            font-weight: 700;
            font-size: 0.85rem;
            letter-spacing: 3px;
            padding: 16px 0;
            text-transform: uppercase;
            text-decoration: none;
            text-align: center;
            /* Liquid Glass Lens Body */
            background: linear-gradient(180deg, rgba(255, 252, 246, 0.14) 0%, rgba(20, 5, 11, 0.5) 100%);
            backdrop-filter: blur(24px) saturate(190%);
            -webkit-backdrop-filter: blur(24px) saturate(190%);
            border: 1px solid rgba(223, 182, 122, 0.35);
            border-top: 1.5px solid rgba(255, 255, 255, 0.75);
            border-left: 1px solid rgba(255, 255, 255, 0.45);
            border-radius: 50px;
            position: relative;
            overflow: hidden;
            box-shadow: 
                0 15px 35px rgba(0, 0, 0, 0.65), 
                0 0 25px rgba(168, 35, 76, 0.3),
                inset 0 1px 2px rgba(255, 255, 255, 0.6), 
                inset 0 -2px 6px rgba(0, 0, 0, 0.4);
            animation: popIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
            transition: all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
            cursor: pointer;
        }

        /* Metallic Text Embedded Inside the Glass */
        .btn-next span {
            position: relative;
            z-index: 2;
            display: inline-block;
            background: linear-gradient(
                135deg,
                #ffffff 0%,
                #ffe8ba 20%,
                #dfb67a 40%,
                #ffffff 55%,
                #b87340 72%,
                #ffe0a0 88%,
                #dfb67a 100%
            );
            background-size: 200% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            filter: drop-shadow(0 1px 0px rgba(255, 255, 255, 0.6)) 
                    drop-shadow(0 2px 5px rgba(0, 0, 0, 0.8));
            animation: textMetalShimmer 6s linear infinite;
        }

        /* Top Glass Convex Lens Highlight */
        .btn-next::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0;
            height: 48%;
            background: linear-gradient(to bottom, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.02));
            border-radius: 50px 50px 100px 100px / 25px 25px 15px 15px;
            pointer-events: none;
            z-index: 1;
        }

        /* Glass Sheen sweeping reflection */
        .btn-next::after {
            content: '';
            position: absolute;
            top: -50%; left: -100%;
            width: 100%; height: 200%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
            transform: rotate(35deg);
            transition: all 0.6s ease;
            z-index: 3;
            pointer-events: none;
        }

        @media (hover: hover) {
            .btn-next:hover {
                transform: translateY(-3px) scale(1.02);
                background: linear-gradient(180deg, rgba(255, 252, 246, 0.22) 0%, rgba(168, 35, 76, 0.4) 100%);
                border-color: var(--accent-gold);
                box-shadow: 
                    0 20px 45px rgba(0, 0, 0, 0.8), 
                    0 0 35px rgba(223, 182, 122, 0.5),
                    inset 0 1px 3px rgba(255, 255, 255, 0.8);
            }
            .btn-next:hover::after {
                left: 120%;
            }
        }

        .btn-next:active {
            transform: translateY(1px) scale(0.97);
        }

        @keyframes textMetalShimmer {
            0% { background-position: 0% center; }
            100% { background-position: 200% center; }
        }

        /* ---------------------------------
           7. Keyframes
        --------------------------------- */
        @keyframes scan {
            0% { top: -10%; opacity: 0; }
            10% { opacity: 0.6; }
            90% { opacity: 0.6; }
            100% { top: 110%; opacity: 0; }
        }

        @keyframes popIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        @keyframes liquid {
            0% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
            34% { border-radius: 70% 30% 50% 50% / 30% 30% 70% 70%; }
            67% { border-radius: 100% 60% 60% 100% / 100% 100% 60% 60%; }
            100% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
        }

        @keyframes float {
            0% { transform: translateY(0px) rotate(0deg); }
            100% { transform: translateY(20px) rotate(5deg); }
        }

        @keyframes particleUp {
            0% { transform: translateY(100vh) scale(0); opacity: 0; }
            20% { opacity: 1; transform: translateY(80dvh) scale(1); }
            80% { opacity: 1; transform: translateY(20dvh) scale(1); }
            100% { transform: translateY(-10dvh) scale(0); opacity: 0; }
        }

        @media (max-width: 400px) {
            .terminal-card { padding: 32px 18px; }
            .keypad-btn { width: 62px; height: 62px; }
            .digit { font-size: 1.45rem; }
        }

    /* =========================================================
       CHAPTER 09: CELESTIAL BLOOM CSS (Exact from next.html)
       ========================================================= */
    :root {
            --primary-burgundy: #a8234c;
            --secondary-burgundy: #7a1534;
            --deep-burgundy: #14050b;
            --accent-cream: #fffcf6;
            --accent-gold: #dfb67a;
            --coffee-caramel: #8f5a3e;
            --glass-border: rgba(223, 182, 122, 0.35);
        }

        body { 
            margin: 0; 
            overflow: hidden; 
            background-color: var(--deep-burgundy); 
            font-family: 'Montserrat', sans-serif; 
            -webkit-user-select: none;
            user-select: none;
            color: #fff;
        }

        #hint-text {
            position: absolute;
            top: 10%;
            width: 100%;
            text-align: center;
            color: var(--accent-gold);
            font-size: 13px;
            letter-spacing: 5px;
            text-transform: uppercase;
            pointer-events: none;
            animation: pulse 2s infinite ease-in-out;
            transition: opacity 1s ease;
            text-shadow: 0 0 15px rgba(223, 182, 122, 0.5);
            z-index: 10;
        }

        /* ---------------------------------
           Ultra Liquid Glass Box
        --------------------------------- */
        #letter-box {
            position: absolute;
            bottom: -60%; 
            left: 50%;
            transform: translateX(-50%);
            width: 88%;
            max-width: 520px;
            padding: 34px 28px;
            background: rgba(20, 5, 11, 0.62); 
            backdrop-filter: blur(32px) saturate(190%);
            -webkit-backdrop-filter: blur(32px) saturate(190%);
            border: 1px solid var(--glass-border);
            border-top: 1.5px solid rgba(255, 252, 246, 0.65);
            border-left: 1px solid rgba(255, 252, 246, 0.4);
            border-radius: 32px;
            box-shadow: 0 30px 70px rgba(0,0,0,0.85), 0 0 35px rgba(168, 35, 76, 0.35), inset 0 0 25px rgba(223, 182, 122, 0.1);
            text-align: center;
            transition: bottom 1.8s cubic-bezier(0.1, 1, 0.1, 1);
            pointer-events: auto;
            z-index: 20;
            overflow: hidden;
        }

        /* Glare Reflection */
        #letter-box::before {
            content: '';
            position: absolute;
            top: 0; left: -100%;
            width: 50%; height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,252,246,0.06), transparent);
            transform: skewX(-20deg);
            pointer-events: none;
            animation: glare 6s infinite ease-in-out;
        }

        @keyframes glare {
            0%, 70% { left: -100%; }
            100% { left: 200%; }
        }

        #letter-box.show {
            bottom: 18%; 
        }

        .honoree-badge {
            display: inline-block;
            font-family: 'Space Mono', monospace;
            font-size: 10px;
            letter-spacing: 4px;
            color: var(--accent-gold);
            text-transform: uppercase;
            margin-bottom: 8px;
        }

        h2 {
            font-family: 'Playfair Display', serif;
            font-size: 28px;
            font-style: italic;
            background: linear-gradient(135deg, #ffffff 20%, var(--accent-gold) 60%, var(--primary-burgundy) 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin: 0 0 12px 0;
            letter-spacing: 2px;
            filter: drop-shadow(0 0 15px rgba(223, 182, 122, 0.35));
        }

        .message {
            font-size: 14px;
            line-height: 1.8;
            color: rgba(255, 252, 246, 0.9);
            font-weight: 300;
        }

        #next-btn {
            position: absolute;
            bottom: -20%; 
            left: 50%;
            transform: translateX(-50%);
            padding: 16px 42px;
            /* Liquid Glass Lens Body */
            background: linear-gradient(180deg, rgba(255, 252, 246, 0.14) 0%, rgba(20, 5, 11, 0.5) 100%);
            backdrop-filter: blur(24px) saturate(190%);
            -webkit-backdrop-filter: blur(24px) saturate(190%);
            border: 1px solid rgba(223, 182, 122, 0.35);
            border-top: 1.5px solid rgba(255, 252, 246, 0.75);
            border-left: 1px solid rgba(255, 252, 246, 0.45);
            border-radius: 50px;
            box-shadow: 
                0 15px 35px rgba(0, 0, 0, 0.65), 
                0 0 25px rgba(168, 35, 76, 0.35),
                inset 0 1px 2px rgba(255, 255, 255, 0.6), 
                inset 0 -2px 6px rgba(0, 0, 0, 0.4);
            text-decoration: none;
            font-size: 0.82rem;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 3px;
            cursor: pointer;
            pointer-events: auto;
            z-index: 20;
            overflow: hidden;
            transition: bottom 1.8s cubic-bezier(0.1, 1, 0.1, 1) 0.4s, transform 0.4s ease, background 0.4s ease, box-shadow 0.4s ease;
        }

        /* Metallic Text Embedded Inside the Glass */
        #next-btn span {
            position: relative;
            z-index: 2;
            display: inline-block;
            background: linear-gradient(
                135deg,
                #ffffff 0%,
                #ffe8ba 20%,
                #dfb67a 40%,
                #ffffff 55%,
                #b87340 72%,
                #ffe0a0 88%,
                #dfb67a 100%
            );
            background-size: 200% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            filter: drop-shadow(0 1px 0px rgba(255, 255, 255, 0.6)) 
                    drop-shadow(0 2px 5px rgba(0, 0, 0, 0.8));
            animation: textMetalShimmer 6s linear infinite;
        }

        /* Top Glass Convex Lens Highlight */
        #next-btn::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0;
            height: 48%;
            background: linear-gradient(to bottom, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.02));
            border-radius: 50px 50px 100px 100px / 25px 25px 15px 15px;
            pointer-events: none;
            z-index: 1;
        }

        /* Glass Sheen sweeping reflection */
        #next-btn::after {
            content: '';
            position: absolute;
            top: -50%; left: -100%;
            width: 100%; height: 200%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
            transform: rotate(35deg);
            transition: all 0.6s ease;
            z-index: 3;
            pointer-events: none;
        }

        #next-btn.show {
            bottom: 5%; 
        }

        @media (hover: hover) {
            #next-btn:hover {
                transform: translateX(-50%) translateY(-3px) scale(1.02);
                background: linear-gradient(180deg, rgba(255, 252, 246, 0.22) 0%, rgba(168, 35, 76, 0.45) 100%);
                border-color: var(--accent-gold);
                box-shadow: 
                    0 20px 45px rgba(0, 0, 0, 0.8), 
                    0 0 35px rgba(223, 182, 122, 0.5),
                    inset 0 1px 3px rgba(255, 255, 255, 0.8);
            }
            #next-btn:hover::after {
                left: 120%;
            }
        }

        #next-btn:active {
            transform: translateX(-50%) translateY(1px) scale(0.97);
        }

        @keyframes textMetalShimmer {
            0% { background-position: 0% center; }
            100% { background-position: 200% center; }
        }

        @keyframes pulse {
            0%, 100% { opacity: 0.4; transform: scale(0.98); }
            50% { opacity: 1.0; transform: scale(1); }
        }

        @media (max-width: 600px) {
            #letter-box { width: 88%; padding: 24px 20px; }
            #letter-box.show { bottom: 16%; }
            h2 { font-size: 24px; }
            .message { font-size: 13px; line-height: 1.7; }
            #next-btn { width: 80%; text-align: center; padding: 14px 20px; font-size: 11px; }
        }

    /* =========================================================
       CHAPTER 10: 3D MEMORY CAROUSEL CSS (Exact from final.html)
       ========================================================= */
    :root {
            --primary-burgundy: #a8234c;
            --secondary-burgundy: #7a1534;
            --deep-burgundy: #14050b;
            --accent-cream: #fffcf6;
            --accent-gold: #dfb67a;
            --coffee-caramel: #8f5a3e;
            --glass-border: rgba(223, 182, 122, 0.35);
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            -webkit-tap-highlight-color: transparent;
        }

        body { 
            overflow: hidden; 
            background-color: var(--deep-burgundy); 
            font-family: 'Montserrat', sans-serif; 
            -webkit-user-select: none;
            user-select: none;
            color: #fff;
            touch-action: none; 
            height: 100vh;
            width: 100vw;
        }

        #ui-top {
            position: absolute;
            top: 6%;
            width: 100%;
            text-align: center;
            z-index: 10;
            pointer-events: none;
            animation: fadeIn 2s ease-in;
            padding: 0 15px;
        }

        .tag-line {
            font-family: 'Space Mono', monospace;
            font-size: 11px;
            letter-spacing: 5px;
            color: var(--accent-gold);
            text-transform: uppercase;
            margin-bottom: 6px;
        }

        h2 {
            font-family: 'Playfair Display', serif;
            font-size: 34px;
            font-style: italic;
            background: linear-gradient(135deg, #ffffff 20%, var(--accent-gold) 60%, var(--primary-burgundy) 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin: 0;
            letter-spacing: 2px;
            text-shadow: 0 0 25px rgba(223, 182, 122, 0.4);
        }

        p {
            color: rgba(255, 252, 246, 0.75);
            font-size: 13px;
            letter-spacing: 3px;
            text-transform: uppercase;
            margin-top: 8px;
        }

        /* ---------------------------------
           3D CAROUSEL CSS (Restored Ultra-Luxury Glass Aesthetic)
        --------------------------------- */
        .scene {
            position: absolute;
            top: 48%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 215px;
            height: 315px;
            perspective: 1100px; 
            z-index: 5;
        }

        .carousel {
            width: 100%;
            height: 100%;
            position: absolute;
            transform-style: preserve-3d;
            will-change: transform;
        }

        .carousel__cell {
            position: absolute;
            width: 195px;
            height: 295px;
            left: 10px;
            top: 10px;
            background: rgba(20, 5, 11, 0.52);
            backdrop-filter: blur(18px) saturate(180%);
            -webkit-backdrop-filter: blur(18px) saturate(180%);
            border: 1px solid var(--glass-border);
            border-top: 1.5px solid rgba(255, 252, 246, 0.75);
            border-left: 1px solid rgba(255, 252, 246, 0.4);
            border-radius: 26px;
            overflow: hidden;
            box-shadow: 0 15px 45px rgba(0,0,0,0.85), 0 0 25px rgba(168, 35, 76, 0.3), inset 0 0 20px rgba(223, 182, 122, 0.12);
            opacity: 0.65;
            transition: opacity 0.5s ease, box-shadow 0.5s ease, border-color 0.5s ease;
            transform: translateZ(0);
        }

        .carousel__cell img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            object-position: center;
            opacity: 0.88;
            filter: contrast(102%) brightness(96%) saturate(105%);
            transition: opacity 0.6s ease, transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1), filter 0.6s ease;
        }

        .cell-caption {
            position: absolute;
            bottom: 0; left: 0; right: 0;
            padding: 16px 12px;
            background: linear-gradient(to top, rgba(16, 3, 9, 0.95) 0%, rgba(16, 3, 9, 0.65) 60%, transparent 100%);
            font-size: 11px;
            letter-spacing: 2.5px;
            text-align: center;
            color: var(--accent-gold);
            font-weight: 600;
            text-transform: uppercase;
            pointer-events: none;
            text-shadow: 0 1px 3px rgba(0,0,0,0.8);
        }

        .carousel__cell::after {
            content: '';
            position: absolute;
            top: 0; left: -100%; width: 60%; height: 100%;
            background: linear-gradient(to right, rgba(255,255,255,0) 0%, rgba(255,255,255,0.3) 50%, rgba(255,255,255,0) 100%);
            transform: skewX(-20deg);
            animation: glare 4.5s infinite linear;
            pointer-events: none;
        }

        .carousel__cell.active {
            opacity: 1;
            box-shadow: 0 25px 65px rgba(0,0,0,0.95), 0 0 45px rgba(223, 182, 122, 0.6), inset 0 0 25px rgba(223, 182, 122, 0.25);
            border-color: rgba(223, 182, 122, 0.95);
        }
        
        .carousel__cell.active img {
            opacity: 1;
            transform: scale(1.04); 
            filter: contrast(105%) brightness(102%) saturate(112%);
        }

        @keyframes glare {
            0% { left: -100%; }
            25% { left: 200%; }
            100% { left: 200%; }
        }

        @keyframes fadeIn {
            0% { opacity: 0; transform: translateY(-10px); }
            100% { opacity: 1; transform: translateY(0); }
        }

        /* Bottom Controls */
        .bottom-actions {
            position: absolute;
            bottom: 6%;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            gap: 15px;
            z-index: 10;
            width: 90%;
            max-width: 500px;
            justify-content: center;
        }

        .action-btn {
            flex: 1;
            padding: 16px 22px;
            /* Liquid Glass Lens Body */
            background: linear-gradient(180deg, rgba(255, 252, 246, 0.14) 0%, rgba(20, 5, 11, 0.5) 100%);
            backdrop-filter: blur(24px) saturate(190%);
            -webkit-backdrop-filter: blur(24px) saturate(190%);
            border: 1px solid rgba(223, 182, 122, 0.35);
            border-top: 1.5px solid rgba(255, 252, 246, 0.75);
            border-left: 1px solid rgba(255, 252, 246, 0.45);
            box-shadow: 
                0 15px 35px rgba(0, 0, 0, 0.65), 
                0 0 25px rgba(168, 35, 76, 0.35),
                inset 0 1px 2px rgba(255, 255, 255, 0.6), 
                inset 0 -2px 6px rgba(0, 0, 0, 0.4);
            text-decoration: none;
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 3px;
            border-radius: 50px;
            cursor: pointer;
            text-align: center;
            position: relative;
            overflow: hidden;
            transition: all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
            font-family: 'Montserrat', sans-serif;
            font-weight: 700;
        }

        /* Metallic Text Embedded Inside the Glass */
        .action-btn span {
            position: relative;
            z-index: 2;
            display: inline-block;
            background: linear-gradient(
                135deg,
                #ffffff 0%,
                #ffe8ba 20%,
                #dfb67a 40%,
                #ffffff 55%,
                #b87340 72%,
                #ffe0a0 88%,
                #dfb67a 100%
            );
            background-size: 200% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            filter: drop-shadow(0 1px 0px rgba(255, 255, 255, 0.6)) 
                    drop-shadow(0 2px 5px rgba(0, 0, 0, 0.8));
            animation: textMetalShimmer 6s linear infinite;
        }

        /* Top Glass Convex Lens Highlight */
        .action-btn::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0;
            height: 48%;
            background: linear-gradient(to bottom, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.02));
            border-radius: 50px 50px 100px 100px / 25px 25px 15px 15px;
            pointer-events: none;
            z-index: 1;
        }

        /* Glass Sheen sweeping reflection */
        .action-btn::after {
            content: '';
            position: absolute;
            top: -50%; left: -100%;
            width: 100%; height: 200%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
            transform: rotate(35deg);
            transition: all 0.6s ease;
            z-index: 3;
            pointer-events: none;
        }

        .action-btn.confetti-btn {
            background: linear-gradient(180deg, rgba(255, 252, 246, 0.18) 0%, rgba(40, 15, 22, 0.55) 100%);
            border-color: rgba(223, 182, 122, 0.45);
        }

        @media (hover: hover) {
            .action-btn:hover {
                transform: translateY(-3px) scale(1.02); 
                background: linear-gradient(180deg, rgba(255, 252, 246, 0.22) 0%, rgba(168, 35, 76, 0.45) 100%);
                border-color: var(--accent-gold);
                box-shadow: 
                    0 20px 45px rgba(0, 0, 0, 0.8), 
                    0 0 35px rgba(223, 182, 122, 0.6),
                    inset 0 1px 3px rgba(255, 255, 255, 0.8);
            }
            .action-btn:hover::after {
                left: 120%;
            }
        }

        .action-btn:active {
            transform: translateY(1px) scale(0.97);
        }

        @keyframes textMetalShimmer {
            0% { background-position: 0% center; }
            100% { background-position: 200% center; }
        }

        #canvas-bg {
            position: absolute;
            top: 0; left: 0; width: 100%; height: 100%;
            z-index: 0;
            pointer-events: none;
        }

        @media (max-width: 600px) {
            h2 { font-size: 26px; }
            .tag-line { font-size: 9px; }
            p { font-size: 11px; }
            .scene { width: 170px; height: 250px; }
            .carousel__cell { width: 160px; height: 240px; left: 5px; top: 5px;}
            .bottom-actions { flex-direction: column; gap: 10px; bottom: 4%; }
            .action-btn { padding: 13px 18px; font-size: 10px; width: 100%; }
        }

    /* =========================================================
       CHAPTER 11: GRAND FINALE & CERTIFICATE CSS (Exact from page9.html)
       ========================================================= */
    :root {
            --primary-burgundy: #a8234c;
            --secondary-burgundy: #7a1534;
            --deep-burgundy: #420b1c;
            --accent-cream: #fffcf6;
            --accent-gold: #dfb67a;
            --coffee-caramel: #8f5a3e;
            --bg-deep: #14050b;
            --glass-bg: rgba(20, 5, 11, 0.62);
            --glass-border: rgba(223, 182, 122, 0.35);
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            -webkit-tap-highlight-color: transparent;
        }

        body {
            background-color: var(--bg-deep);
            color: var(--accent-cream);
            font-family: 'Poppins', sans-serif;
            overflow-x: hidden;
            scroll-behavior: smooth;
        }

        /* ---------------------------------
           1. Fixed Dynamic Background Blobs
        --------------------------------- */
        .bg-container {
            position: fixed;
            top: 0; left: 0; width: 100vw; height: 100vh;
            z-index: -2;
            overflow: hidden;
            pointer-events: none;
        }

        .blob {
            position: absolute;
            filter: blur(75px);
            opacity: 0.55;
            will-change: transform, border-radius;
        }

        .blob-1 {
            width: 85vw; max-width: 540px;
            height: 85vw; max-height: 540px;
            background: linear-gradient(135deg, var(--primary-burgundy), var(--deep-burgundy));
            top: 10%; left: -20%;
            border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%;
            animation: liquid 15s infinite linear, float 20s infinite alternate;
        }

        .blob-2 {
            width: 90vw; max-width: 640px;
            height: 90vw; max-height: 640px;
            background: linear-gradient(135deg, var(--accent-gold), var(--coffee-caramel));
            bottom: -10%; right: -20%;
            border-radius: 60% 40% 30% 70% / 50% 40% 60% 50%;
            animation: liquid 18s infinite linear reverse, float 25s infinite alternate;
            animation-delay: -3s;
        }

        /* ---------------------------------
           2. Falling Glass Petals
        --------------------------------- */
        #petal-container {
            position: fixed;
            top: 0; left: 0; width: 100vw; height: 100vh;
            pointer-events: none;
            z-index: 1; 
            overflow: hidden;
            transform: translateZ(0);
        }

        .petal {
            position: absolute;
            top: -25px;
            background: linear-gradient(135deg, rgba(223, 182, 122, 0.55), rgba(168, 35, 76, 0.4));
            border: 1px solid rgba(255, 252, 246, 0.35);
            border-radius: 18px 0px 18px 0px; 
            box-shadow: 0 0 10px rgba(168, 35, 76, 0.35);
            will-change: transform;
            animation: fall linear forwards;
        }

        @keyframes fall {
            to { transform: translateY(112vh) rotate(720deg) translateX(60px); }
        }

        /* ---------------------------------
           3. Intro Screen (100vh)
        --------------------------------- */
        .intro-screen {
            height: 100vh;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            text-align: center;
            padding: 20px;
            position: relative;
            z-index: 10;
        }

        .intro-tag {
            font-family: 'Space Mono', monospace;
            font-size: 0.75rem;
            letter-spacing: 5px;
            color: var(--accent-gold);
            text-transform: uppercase;
            opacity: 0;
            animation: slowFadeIn 2s ease forwards 0.3s;
            margin-bottom: 12px;
        }

        .intro-title {
            font-family: 'Bodoni Moda', 'Playfair Display', serif;
            font-size: clamp(3.2rem, 13vw, 5.2rem);
            font-style: italic;
            font-weight: 700;
            background: linear-gradient(
                135deg, 
                #ffffff 0%, 
                #ffe8ba 18%, 
                #dfb67a 34%, 
                #ffffff 50%, 
                #b86a3d 68%, 
                #ffe0a0 85%, 
                #dfb67a 100%
            );
            background-size: 200% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            filter: drop-shadow(0 1px 1px rgba(255, 240, 200, 0.6))
                    drop-shadow(0 4px 14px rgba(0, 0, 0, 0.75))
                    drop-shadow(0 0 25px rgba(223, 182, 122, 0.5));
            margin-bottom: 15px;
            opacity: 0;
            animation: slowFadeIn 2s ease forwards 0.8s, textMetalShimmer 8s linear infinite;
        }

        .intro-sub {
            font-family: 'Space Mono', monospace;
            font-size: 0.8rem;
            letter-spacing: 6px;
            color: rgba(255, 252, 246, 0.7);
            text-transform: uppercase;
            opacity: 0;
            animation: slowFadeIn 2s ease forwards 1.5s;
        }

        /* Scroll Down Indicator */
        .scroll-indicator {
            position: absolute;
            bottom: 40px;
            display: flex;
            flex-direction: column;
            align-items: center;
            opacity: 0;
            animation: slowFadeIn 2s ease forwards 2.5s;
        }

        .scroll-text {
            font-size: 0.65rem;
            letter-spacing: 5px;
            margin-bottom: 15px;
            color: rgba(223, 182, 122, 0.85);
            text-transform: uppercase;
        }

        .scroll-line {
            width: 1px;
            height: 55px;
            background: linear-gradient(to bottom, var(--accent-gold), transparent);
            animation: stretch 2s infinite ease-in-out;
        }

        /* ---------------------------------
           4. The Ultra Liquid Glass Letter
        --------------------------------- */
        .letter-wrapper {
            padding: 20px;
            position: relative;
            z-index: 10;
            padding-bottom: 140px;
        }

        .glass-letter {
            max-width: 650px;
            margin: 0 auto;
            background: var(--glass-bg);
            backdrop-filter: blur(34px) saturate(190%);
            -webkit-backdrop-filter: blur(34px) saturate(190%);
            border: 1px solid var(--glass-border);
            border-top: 1.5px solid rgba(255, 252, 246, 0.65);
            border-left: 1px solid rgba(255, 252, 246, 0.4);
            border-radius: 40px;
            padding: 85px 38px;
            box-shadow: 0 45px 90px rgba(0,0,0,0.85), 0 0 40px rgba(168, 35, 76, 0.3), inset 0 0 30px rgba(223, 182, 122, 0.08);
            position: relative;
            overflow: hidden;
        }

        .glass-letter::before {
            content: '';
            position: absolute;
            top: 0; left: -100%;
            width: 60%; height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,252,246,0.07), transparent);
            transform: skewX(-20deg);
            pointer-events: none;
            animation: letterGlare 6s infinite ease-in-out;
        }

        @keyframes letterGlare {
            0%, 70% { left: -100%; }
            100% { left: 200%; }
        }

        .letter-block {
            margin-bottom: 55px;
            opacity: 0;
            transform: translateY(40px);
            transition: all 1.2s cubic-bezier(0.25, 1, 0.5, 1);
        }

        .letter-block.visible {
            opacity: 1;
            transform: translateY(0);
        }

        .letter-text {
            font-size: 1.06rem;
            line-height: 2.15;
            color: rgba(255, 252, 246, 0.9);
            font-weight: 300;
            text-align: center;
        }

        .highlight {
            font-family: 'Playfair Display', serif;
            font-size: 1.25rem;
            font-style: italic;
            font-weight: 600;
            background: linear-gradient(to right, var(--accent-gold), #ffe3a8);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            padding: 0 4px;
        }

        .signature-block {
            text-align: center;
            margin-top: 70px;
            padding-top: 50px;
            display: flex;
            flex-direction: column;
            align-items: center;
            position: relative;
        }

        .signature-block::before {
            content: '';
            position: absolute;
            top: 0; left: 50%;
            transform: translateX(-50%);
            width: 70px; height: 1px;
            background: linear-gradient(90deg, transparent, var(--accent-gold), transparent);
        }

        .flower-icon {
            width: 48px;
            height: 48px;
            margin-bottom: 22px;
            filter: drop-shadow(0 0 14px rgba(223, 182, 122, 0.55));
        }

        .signature-text {
            font-family: 'Playfair Display', serif;
            font-size: 2.5rem;
            font-style: italic;
            font-weight: 700;
            background: linear-gradient(135deg, #ffffff 20%, var(--accent-gold) 70%, var(--primary-burgundy) 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            margin-bottom: 8px;
        }

        .sender-tag {
            font-family: 'Poppins', sans-serif;
            font-size: 0.95rem;
            color: var(--accent-gold);
            letter-spacing: 2px;
            margin-bottom: 15px;
        }

        .date-text {
            font-size: 0.75rem;
            letter-spacing: 5px;
            color: rgba(255, 252, 246, 0.55);
            text-transform: uppercase;
        }

        /* ---------------------------------
           5. Replay & Celebration Actions
        --------------------------------- */
        .action-container {
            margin-top: 50px;
            display: flex;
            gap: 16px;
            justify-content: center;
            flex-wrap: wrap;
            width: 100%;
        }

        .glass-btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 12px;
            padding: 16px 36px;
            /* Liquid Glass Lens Body */
            background: linear-gradient(180deg, rgba(255, 252, 246, 0.14) 0%, rgba(20, 5, 11, 0.5) 100%);
            backdrop-filter: blur(24px) saturate(190%);
            -webkit-backdrop-filter: blur(24px) saturate(190%);
            border: 1px solid rgba(223, 182, 122, 0.35);
            border-top: 1.5px solid rgba(255, 252, 246, 0.75);
            border-left: 1px solid rgba(255, 252, 246, 0.45);
            border-radius: 50px;
            box-shadow: 
                0 15px 35px rgba(0,0,0,0.65), 
                0 0 25px rgba(168, 35, 76, 0.35),
                inset 0 1px 2px rgba(255, 255, 255, 0.6), 
                inset 0 -2px 6px rgba(0, 0, 0, 0.4);
            font-size: 0.82rem;
            letter-spacing: 3px;
            text-transform: uppercase;
            text-decoration: none;
            transition: all 0.4s cubic-bezier(0.2, 0.8, 0.2, 1);
            cursor: pointer;
            font-family: 'Poppins', sans-serif;
            font-weight: 700;
            position: relative;
            overflow: hidden;
        }

        /* Metallic Text Embedded Inside the Glass */
        .glass-btn span {
            position: relative;
            z-index: 2;
            display: inline-block;
            background: linear-gradient(
                135deg,
                #ffffff 0%,
                #ffe8ba 20%,
                #dfb67a 40%,
                #ffffff 55%,
                #b87340 72%,
                #ffe0a0 88%,
                #dfb67a 100%
            );
            background-size: 200% auto;
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            filter: drop-shadow(0 1px 0px rgba(255, 255, 255, 0.6)) 
                    drop-shadow(0 2px 5px rgba(0, 0, 0, 0.8));
            animation: textMetalShimmer 6s linear infinite;
        }

        /* Top Glass Convex Lens Highlight */
        .glass-btn::before {
            content: '';
            position: absolute;
            top: 0; left: 0; right: 0;
            height: 48%;
            background: linear-gradient(to bottom, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.02));
            border-radius: 50px 50px 100px 100px / 25px 25px 15px 15px;
            pointer-events: none;
            z-index: 1;
        }

        /* Glass Sheen sweeping reflection */
        .glass-btn::after {
            content: '';
            position: absolute;
            top: -50%; left: -100%;
            width: 100%; height: 200%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
            transform: rotate(35deg);
            transition: all 0.6s ease;
            z-index: 3;
            pointer-events: none;
        }

        .glass-btn.replay-btn {
            background: linear-gradient(180deg, rgba(255, 252, 246, 0.16) 0%, rgba(35, 18, 12, 0.55) 100%);
            border-color: rgba(223, 182, 122, 0.45);
        }

        @media (hover: hover) {
            .glass-btn:hover {
                transform: translateY(-3px) scale(1.02);
                background: linear-gradient(180deg, rgba(255, 252, 246, 0.22) 0%, rgba(168, 35, 76, 0.45) 100%);
                border-color: var(--accent-gold);
                box-shadow: 
                    0 20px 45px rgba(0,0,0,0.8), 
                    0 0 35px rgba(223, 182, 122, 0.6),
                    inset 0 1px 3px rgba(255, 255, 255, 0.8);
            }
            .glass-btn:hover::after {
                left: 120%;
            }
        }

        .glass-btn:active {
            transform: translateY(1px) scale(0.97);
        }

        /* ---------------------------------
           Certificate Modal & Styling
        --------------------------------- */
        .cert-modal {
            display: none;
            position: fixed;
            top: 0; left: 0; width: 100vw; height: 100vh;
            background: rgba(10, 2, 6, 0.88);
            backdrop-filter: blur(25px);
            -webkit-backdrop-filter: blur(25px);
            z-index: 1000;
            align-items: center;
            justify-content: center;
            padding: 20px;
            opacity: 0;
            transition: opacity 0.5s ease;
        }

        .cert-modal.show {
            display: flex;
            opacity: 1;
        }

        .cert-card-wrap {
            max-width: 440px;
            width: 100%;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 20px;
            animation: certPop 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes certPop {
            0% { transform: scale(0.85) translateY(30px); opacity: 0; }
            100% { transform: scale(1) translateY(0); opacity: 1; }
        }

        #certCanvas {
            max-width: 100%;
            height: auto;
            border-radius: 18px;
            box-shadow: 0 25px 70px rgba(0,0,0,0.95), 0 0 40px rgba(223, 182, 122, 0.5);
        }

        .cert-actions {
            display: flex;
            gap: 12px;
            width: 100%;
            justify-content: center;
        }

        @keyframes textMetalShimmer {
            0% { background-position: 0% center; }
            100% { background-position: 200% center; }
        }

        @keyframes stretch {
            0% { transform: scaleY(0); transform-origin: top; }
            50% { transform: scaleY(1); transform-origin: top; }
            50.1% { transform: scaleY(1); transform-origin: bottom; }
            100% { transform: scaleY(0); transform-origin: bottom; }
        }

        @keyframes slowFadeIn {
            to { opacity: 1; }
        }

        @keyframes liquid {
            0% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
            34% { border-radius: 70% 30% 50% 50% / 30% 30% 70% 70%; }
            67% { border-radius: 100% 60% 60% 100% / 100% 100% 60% 60%; }
            100% { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
        }

        @keyframes float {
            0% { transform: translateY(0px) rotate(0deg); }
            100% { transform: translateY(22px) rotate(6deg); }
        }

        @media (max-width: 600px) {
            .glass-letter { padding: 60px 22px; border-radius: 30px; }
            .letter-text { font-size: 0.98rem; line-height: 2; }
            .signature-text { font-size: 2rem; }
            .action-container { flex-direction: column; gap: 12px; }
            .glass-btn { width: 100%; padding: 14px 20px; font-size: 0.78rem; }
        }

    /* Watermark styling */
    .wc-watermark-pill {
      position: fixed;
      bottom: 12px;
      left: 50%;
      transform: translateX(-50%);
      z-index: 99990;
      background: rgba(18, 14, 24, 0.72);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 99px;
      padding: 4px 14px;
      font-size: 10px;
      color: rgba(255, 255, 255, 0.75);
      letter-spacing: 0.5px;
      pointer-events: none;
    }
  </style>
</head>
<body>

  <!-- Background Liquid Blobs & Corner Florals -->
  <div class="bg-container">
    <div class="blob blob-1"></div>
    <div class="blob blob-2"></div>
  </div>

  <svg class="flower flower-tl" viewBox="0 0 100 100" fill="none">
    <path d="M50 10C55 25 75 30 90 30C75 35 70 55 70 70C65 55 45 50 30 50C45 45 50 25 50 10Z" stroke="#dfb67a" stroke-width="0.6"/>
    <path d="M50 30C52 38 60 40 68 40C60 42 58 50 58 58C56 50 48 48 40 48C48 46 50 38 50 30Z" stroke="#a8234c" stroke-width="0.6"/>
  </svg>
  <svg class="flower flower-br" viewBox="0 0 100 100" fill="none">
    <path d="M50 10C55 25 75 30 90 30C75 35 70 55 70 70C65 55 45 50 30 50C45 45 50 25 50 10Z" stroke="#dfb67a" stroke-width="0.6"/>
    <circle cx="50" cy="50" r="3" stroke="#ffe3a8" stroke-width="0.6"/>
  </svg>

  <!-- Continuous Audio & Luxury Vinyl Disc Player -->
  <audio id="continuousAudio" src="${escapeHtml(c.musicUrl || 'khat.mp3')}" loop preload="auto"></audio>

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
    <div class="curtain-pulse-disc">
      <svg viewBox="0 0 24 24" style="width:30px; height:30px; fill:#ffe3a8; margin-left:4px;">
        <path d="M8 5v14l11-7z"/>
      </svg>
    </div>
    <p style="font-family:'Space Mono', monospace; font-size:11px; letter-spacing:4px; color:#dfb67a; text-transform:uppercase; margin-bottom:12px;">AN EXPERIENCE FOR ${escapeHtml(c.recipientName).toUpperCase()}</p>
    <h2 style="font-family:'Playfair Display', serif; font-size:26px; color:#ffffff; font-weight:700; margin-bottom:12px; font-style:italic;">Tap Anywhere to Enter</h2>
    <p style="font-size:12px; color:rgba(255, 245, 225, 0.7); letter-spacing:1.5px; text-transform:uppercase;">Put on headphones & turn volume up 🎧</p>
  </div>

  <!-- ================= CHAPTER 01: CELESTIAL PREMIERE ================= -->
  <section class="experience-scene active" id="scene1" data-scene="1">
    <main class="glass-container">
      <div class="glass-card">
        <p class="top-label">EDITION 01 // PREMIERE</p>
        <h1 class="glass-title">
          ${escapeHtml(c.recipientName)}<br><span>Edition.</span>
        </h1>
        <div class="separator"></div>
        <p class="sub-text">${escapeHtml(c.tagline)}</p>
        <a href="javascript:void(0)" class="nav-btn" onclick="nextScene(2); playTapSound();">
          <span>START JOURNEY</span>
        </a>
      </div>
    </main>
  </section>

  <!-- ================= CHAPTER 02: DEFROST POLAROID ================= -->
  <section class="experience-scene" id="scene2" data-scene="2">
    <div class="polaroid-glass" id="polaroid-card">
      <div class="img-wrap" id="img-wrap">
        <div id="frost-overlay">
          <canvas id="canvas-frost"></canvas>
        </div>
        <img id="polaroid-img" src="${carouselImages[0] || 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="500" viewBox="0 0 400 500"><rect width="400" height="500" fill="%23250814"/><circle cx="200" cy="220" r="80" fill="%23dfb67a" opacity="0.2"/><text x="200" y="225" font-family="serif" font-size="32" fill="%23dfb67a" text-anchor="middle">✨</text><text x="200" y="270" font-family="sans-serif" font-size="14" fill="%23ffe3a8" text-anchor="middle" letter-spacing="2">EXCLUSIVE MEMORY</text></svg>'}" alt="${escapeHtml(c.recipientName)}">
        <div id="sparkle-burst">✨</div>
        <div id="instruction-tag">✦ Swipe to defrost photo ✦</div>
      </div>

      <div id="polaroid-info" style="opacity: 0; transform: translateY(10px); transition: all 0.8s ease;">
        <p class="polaroid-quote">"${escapeHtml(c.polaroidQuote)}"</p>
        <div class="gold-rule"></div>
        <h2 class="polaroid-title">${escapeHtml(c.recipientName)} Edition</h2>
        <p class="polaroid-sub">EST. ${escapeHtml(c.estDate)} • MEMORY VAULT</p>
        
        <a href="javascript:void(0)" class="nav-btn" onclick="nextScene(3); playTapSound();" style="margin-top: 15px;">
          <span>CONTINUE JOURNEY</span>
        </a>
      </div>
    </div>
  </section>

  <!-- ================= CHAPTER 03: CHAPTER VOW ================= -->
  <section class="experience-scene" id="scene3" data-scene="3">
    <main class="message-card" id="card">
      <p class="luxury-label">${escapeHtml(c.vowChapter)}</p>
      <span class="quote-icon">“</span>
      <p class="main-message">
        "${escapeHtml(c.vowQuote)}"
      </p>
      <div class="line"></div>
      <a href="javascript:void(0)" class="next-btn" onclick="nextScene(4); playTapSound();">
        <span>ACCESS VAULT</span>
      </a>
    </main>
  </section>

  <!-- ================= CHAPTER 04: BIOMETRIC SCANNER ================= -->
  <section class="experience-scene" id="scene4" data-scene="4">
    <div class="auth-card">
      <p class="label">SECURITY CLEARANCE // LEVEL S</p>

      <div id="scan-phase">
        <div class="scanner-container" id="scanner">
          <div class="ring"></div>
          <div class="ring"></div>
          <div class="circle-outer"></div>
          <div class="circle-inner-mask">
            <div class="circle-liquid-fill"></div>
          </div>
          <div class="scan-line"></div>
        </div>

        <div class="progress-text" id="progress">0%</div>
        <div class="instruction">Hold thumb to calibrate</div>
      </div>

      <div id="success-phase">
        <h2 class="access-granted">Access Granted.</h2>
        <a href="javascript:void(0)" class="next-btn" onclick="nextScene(5); playTapSound();">
          <span>ENTER VAULT &rarr;</span>
        </a>
      </div>
    </div>
  </section>

  <!-- ================= CHAPTER 05: WIPE FOR WISH ================= -->
  <section class="experience-scene" id="scene5" data-scene="5">
    <div class="text-box">
      <p class="tag-line">&bull; EXCLUSIVE BIRTHDAY TREAT &bull;</p>
      <h1 class="title">Wipe For Wish</h1>
      <p class="subtitle">Scratch ONE card to reveal your surprise gift</p>
    </div>

    <div class="stack">
      <!-- Surprise Wish 1 -->
      <div class="promise-card" id="card1">
        <div class="claimed-stamp" id="stamp1">✦ CLAIMED BY ${escapeHtml(c.recipientName)} ✦</div>
        <canvas class="mystery-canvas" id="canvas1"></canvas>
        <div class="card-content">
          <div class="gift-icon">💅✨</div>
          <div class="gift-title">${escapeHtml(c.scratchGift1Name)}</div>
          <div class="gift-note">${escapeHtml(c.scratchGift1Note)}</div>
        </div>
        <div class="locked-overlay" id="lock1">🔒 Locked</div>
      </div>

      <!-- Surprise Wish 2 -->
      <div class="promise-card" id="card2">
        <div class="claimed-stamp" id="stamp2">✦ CLAIMED BY ${escapeHtml(c.recipientName)} ✦</div>
        <canvas class="mystery-canvas" id="canvas2"></canvas>
        <div class="card-content">
          <div class="gift-icon">💄✨</div>
          <div class="gift-title">${escapeHtml(c.scratchGift2Name)}</div>
          <div class="gift-note">${escapeHtml(c.scratchGift2Note)}</div>
        </div>
        <div class="locked-overlay" id="lock2">🔒 Locked</div>
      </div>
    </div>

    <a href="javascript:void(0)" class="btn-continue" id="continueBtn" onclick="nextScene(6); playTapSound();">
      <span>CONTINUE TO TIMELINE &rarr;</span>
    </a>
  </section>

  <!-- ================= CHAPTER 06: THE TIMELINE & CLOCK ================= -->
  <section class="experience-scene" id="scene6" data-scene="6">
    <div class="glass-panel">
      <div class="header">
        <h1>The Timeline</h1>
        <p>${escapeHtml(c.timelineEst)}</p>
      </div>

      <!-- Phase 1: The Birthday Calendar -->
      <div id="calendar-phase">
        <div class="month-title">${escapeHtml(c.birthMonth)} <span>${escapeHtml(c.birthYear)}</span></div>
        <div class="weekdays">
          <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
        </div>
        <div class="days-grid" id="days-grid"></div>
        <div class="instruction">Tap your birthday date to unlock the clock, ${escapeHtml(c.recipientName)} ✨</div>
      </div>

      <!-- Phase 2: Live Time Spent Clock -->
      <div id="countdown-phase">
        <h2 class="countdown-title">Time Spent Shining</h2>
        <div class="since-tag">&bull; SINCE ${escapeHtml(c.estDate).toUpperCase()} &bull; 01:24 PM &bull;</div>
        
        <div class="timer-row">
          <div class="time-box">
            <span class="time-val" id="t-days">0000</span>
            <span class="time-label">Days</span>
          </div>
          <div class="time-box">
            <span class="time-val" id="t-hours">00</span>
            <span class="time-label">Hours</span>
          </div>
          <div class="time-box">
            <span class="time-val" id="t-mins">00</span>
            <span class="time-label">Mins</span>
          </div>
          <div class="time-box">
            <span class="time-val" id="t-secs">00</span>
            <span class="time-label">Secs</span>
          </div>
        </div>

        <p class="time-quote">"${escapeHtml(c.letterP1 || 'Every second of your existence has made the world a whole lot brighter.')}"</p>
        
        <a href="javascript:void(0)" class="btn-continue" onclick="nextScene(7); playTapSound();">
          <span>MAKE A WISH &rarr;</span>
        </a>
      </div>
    </div>
  </section>

  <!-- ================= CHAPTER 07: CANDLE BLOWOUT ================= -->
  <section class="experience-scene" id="scene7" data-scene="7">
    <canvas id="smokeCanvas"></canvas>

    <div class="candle-wrapper" id="candleWrapper">
      <div class="header-tag">&bull; ${escapeHtml(c.estDate).toUpperCase()} &bull; CEREMONY</div>
      <h1 class="instruction">${escapeHtml(c.candleInstruction)}</h1>
      
      <div class="candle-stand" id="candleTarget">
        <div class="flame-aura" id="flameAura"></div>
        <div class="candle-wick"></div>
        <div class="flame-core" id="flameCore"></div>
        <div class="candle-body"></div>
      </div>
    </div>

    <div class="message-reveal-box" id="revealBox">
      <div class="confetti-cannon">✨ 🕯️ ✨</div>
      <h2>
        <span class="line-1">${escapeHtml(c.candleRevealTitle)}</span>
        <span class="name-highlight">${escapeHtml(c.recipientName)}! ✨</span>
      </h2>
      <p class="revealed-wish">"${escapeHtml(c.candleWishMessage)}"</p>
      
      <a href="javascript:void(0)" class="glass-btn" onclick="nextScene(8); playHaptic();">
        <span>Proceed to Security Keypad &rarr;</span>
      </a>
    </div>
  </section>

  <!-- ================= CHAPTER 08: 6-DIGIT CIPHER KEYPAD ================= -->
  <section class="experience-scene" id="scene8" data-scene="8">
    <main class="terminal-card" id="terminal">
      <div class="scan-line" id="scanLine"></div>
      
      <p class="header">SYSTEM GATE // ACCESS</p>
      <p class="sub-header" id="subHeader">Hint: DDMMYY of your special day (${escapeHtml(c.passcode)})</p>

      <div id="pinSection">
        <div class="pin-container" id="pinContainer">
          <div class="pin-dot" id="dot0"></div>
          <div class="pin-dot" id="dot1"></div>
          <div class="pin-dot" id="dot2"></div>
          <div class="pin-dot" id="dot3"></div>
          <div class="pin-dot" id="dot4"></div>
          <div class="pin-dot" id="dot5"></div>
        </div>

        <div class="keypad-grid">
          <button class="keypad-btn" onclick="pressDigit('1')"><span class="digit">1</span><span class="letters">&nbsp;</span></button>
          <button class="keypad-btn" onclick="pressDigit('2')"><span class="digit">2</span><span class="letters">ABC</span></button>
          <button class="keypad-btn" onclick="pressDigit('3')"><span class="digit">3</span><span class="letters">DEF</span></button>
          <button class="keypad-btn" onclick="pressDigit('4')"><span class="digit">4</span><span class="letters">GHI</span></button>
          <button class="keypad-btn" onclick="pressDigit('5')"><span class="digit">5</span><span class="letters">JKL</span></button>
          <button class="keypad-btn" onclick="pressDigit('6')"><span class="digit">6</span><span class="letters">MNO</span></button>
          <button class="keypad-btn" onclick="pressDigit('7')"><span class="digit">7</span><span class="letters">PQRS</span></button>
          <button class="keypad-btn" onclick="pressDigit('8')"><span class="digit">8</span><span class="letters">TUV</span></button>
          <button class="keypad-btn" onclick="pressDigit('9')"><span class="digit">9</span><span class="letters">WXYZ</span></button>
          <button class="keypad-btn" onclick="clearPin()"><span class="digit" style="font-size:1rem;">CLEAR</span></button>
          <button class="keypad-btn" onclick="pressDigit('0')"><span class="digit">0</span><span class="letters">+</span></button>
          <button class="keypad-btn" onclick="deleteDigit()"><span class="digit" style="font-size:1.2rem;">⌫</span></button>
        </div>
      </div>

      <div id="decryptDisplay"></div>
      <p class="status-msg" id="statusMsg"></p>

      <a href="javascript:void(0)" id="nextBtn" class="action-btn" onclick="nextScene(9); playHaptic();">
        <span>Celestial Bloom &rarr;</span>
      </a>
    </main>
  </section>

  <!-- ================= CHAPTER 09: CELESTIAL BLOOM ================= -->
  <section class="experience-scene" id="scene9" data-scene="9">
    <div id="bloom-canvas-wrap" style="position:absolute; top:0; left:0; width:100%; height:100%; z-index:1;"></div>
    
    <div id="hint-text">✨ Tap Screen to Bloom ✨</div>

    <div id="letter-box">
      <div class="honoree-badge">&bull; FOREVER CHERISHED &bull;</div>
      <h2>${escapeHtml(c.recipientName)}</h2>
      <div class="message">
        ${escapeHtml(c.letterP1 || "Thank you for being my constant, my absolute favorite person to talk to, and always bringing your genuine brilliance everywhere you go.")}
      </div>
    </div>

    <a href="javascript:void(0)" id="next-btn" onclick="nextScene(10); playHaptic();">
      <span>Memory Realm &rarr;</span>
    </a>
  </section>

  <!-- ================= CHAPTER 10: 3D MEMORY CAROUSEL ================= -->
  <section class="experience-scene" id="scene10" data-scene="10">
    <div id="canvas-bg"></div>

    <div id="ui-top">
      <div class="tag-line">&bull; ${escapeHtml(c.estDate)} &bull; MEMORY REALM &bull;</div>
      <h2>${escapeHtml(c.recipientName)}'s Memory Realm</h2>
      <p>Swipe or Drag to Rotate</p>
    </div>

    <div class="scene">
      <div class="carousel" id="carousel">
        ${[
          { caption: "The One & Only", fallbackText: "Radiant Moment" },
          { caption: "Pure Joy", fallbackText: "Golden Memories" },
          { caption: "Golden Vibes", fallbackText: "Unforgettable Days" },
          { caption: "Endless Banter", fallbackText: "Endless Banter" },
          { caption: "Fierce & Bold", fallbackText: "Fierce & Bold" },
          { caption: "Timeless Bond", fallbackText: "Forever Cherished" }
        ].map((item, idx) => {
          const photoUrl = carouselImages[idx];
          return `<div class="carousel__cell${idx === 0 ? ' active' : ''}">
            ${photoUrl 
              ? `<img src="${photoUrl}" alt="${escapeHtml(c.recipientName)}">`
              : `<div style="width:100%; height:100%; background:${defaultGradients[idx]}; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:15px; text-align:center;">
                  <span style="font-size:32px; margin-bottom:8px;">✨</span>
                  <span style="font-family:'Playfair Display', serif; font-size:14px; color:#ffe3a8; font-weight:600;">${item.fallbackText}</span>
                </div>`
            }
            <div class="cell-caption">${item.caption}</div>
          </div>`;
        }).join('')}
      </div>
    </div>

    <div class="carousel-actions">
      <button class="action-btn confetti-btn" onclick="fireCelebration()">
        <span>🎉 Celebrate ${escapeHtml(c.recipientName)}!</span>
      </button>
      <a href="javascript:void(0)" class="action-btn" onclick="nextScene(11); playHaptic();">
        <span>Read Final Letter &rarr;</span>
      </a>
    </div>
  </section>

  <!-- ================= CHAPTER 11: GRAND FINALE & KEEPSAKE PASS ================= -->
  <section class="experience-scene" id="scene11" data-scene="11">
    <div id="petal-container"></div>

    <section class="intro-screen">
      <div class="intro-tag">CONFIDENTIAL PROTOCOL</div>
      <h1 class="intro-title">Dear ${escapeHtml(c.recipientName)},</h1>
      <p class="intro-sub">The Grand Final Letter &bull; ${escapeHtml(c.estDate)}</p>
      
      <div class="scroll-indicator">
        <span class="scroll-text">SCROLL DOWN</span>
        <div class="scroll-line"></div>
      </div>
    </section>

    <div class="letter-wrapper">
      <main class="glass-letter">
        <div class="letter-block">
          <p class="letter-text" style="font-family: 'Playfair Display', serif; font-size: 1.25rem; font-weight: 600; color: #ffe3a8; margin-bottom: 22px;">
            To someone truly extraordinary, ${escapeHtml(c.recipientName)} ❤️✨
          </p>
          <p class="letter-text">
            ${escapeHtml(c.letterP1)}
          </p>
        </div>

        <div class="letter-block">
          <p class="letter-text">
            ${escapeHtml(c.letterP2)}
          </p>
        </div>

        <div class="letter-block">
          <p class="letter-text">
            ${escapeHtml(c.letterP3)}
          </p>
        </div>

        <div class="letter-block">
          <p class="letter-text">
            ${c.letterQuestion || 'And in the end, I have a small question 🙈<br><em>Are you today’s date?</em> Coz you are a solid 10/10! ✨'}
          </p>
        </div>

        <div class="signature-section">
          <h2 class="signature-text">${escapeHtml(c.signature || `Happy Birthday, ${c.recipientName}!`)}</h2>
          <div class="sender-tag">With Love & Respect, ${escapeHtml(c.senderName)} 🤍</div>
          <p class="date-text">${escapeHtml(c.estDate)} &bull; FOREVER</p>
        </div>

        <div class="keepsake-actions">
          <button class="glass-btn" onclick="openCertificateModal()">
            <span>📜 Save Keepsake Pass</span>
          </button>
          <button class="glass-btn" onclick="fireFinaleConfetti()">
            <span>🎉 Celebrate ${escapeHtml(c.recipientName)}!</span>
          </button>
          <a href="javascript:void(0)" class="glass-btn replay-btn" onclick="nextScene(1); playHaptic();">
            <span>↺ Replay Experience</span>
          </a>
        </div>
      </main>
    </div>

    <!-- Keepsake Certificate Modal -->
    <div class="cert-modal-backdrop" id="certModalBackdrop" onclick="handleBackdropClick(event)">
      <div class="cert-modal-card">
        <canvas id="certCanvas" width="900" height="1200"></canvas>
        <div class="cert-actions">
          <button class="glass-btn" onclick="downloadKeepsake()">
            <span>💾 Save to Photos</span>
          </button>
          <button class="glass-btn replay-btn" onclick="closeCertModal()">
            <span>✕ Close</span>
          </button>
        </div>
      </div>
    </div>
  </section>

  ${c.showWatermark ? `<div class="wc-watermark-pill">♥ Made with WishCraft</div>` : ''}

  <!-- ================= MASTER CONTROLLER SCRIPT ================= -->
  <script>
    // Pure Haptic Feedback (Non-blocking)
    function triggerHaptic(type = 'light') {
      if ('vibrate' in navigator) {
        try {
          if (type === 'light') navigator.vibrate(18);
          else if (type === 'medium') navigator.vibrate(35);
          else if (type === 'pulse') navigator.vibrate(12);
          else if (type === 'scratch') navigator.vibrate(14);
          else if (type === 'error') navigator.vibrate([80, 40, 80]);
          else if (type === 'success') navigator.vibrate([25, 45, 30]);
        } catch(e) {}
      }
    }
    function playTapSound() { triggerHaptic('light'); }
    function playHaptic() { triggerHaptic('light'); }

    // -------------------------------------------------------------
    // Audio Autoplay & Vinyl Disc Controller
    // -------------------------------------------------------------
    const audio = document.getElementById('continuousAudio');
    const pill = document.getElementById('musicPill');
    const disc = document.getElementById('vinylDisc');
    const soundwaveBars = document.querySelectorAll('.soundwave-bar');
    const curtain = document.getElementById('enterCurtain');

    function updateAudioUI(isPlaying) {
      if (isPlaying) {
        disc.classList.add('spin');
        soundwaveBars.forEach(b => b.classList.remove('paused'));
      } else {
        disc.classList.remove('spin');
        soundwaveBars.forEach(b => b.classList.add('paused'));
      }
    }

    function unlockAndStartAudio() {
      if (audio) {
        audio.play().then(() => updateAudioUI(true)).catch(() => {});
      }
      if (curtain) {
        curtain.style.opacity = '0';
        setTimeout(() => { curtain.style.visibility = 'hidden'; }, 600);
      }
    }

    if (curtain) {
      curtain.addEventListener('click', unlockAndStartAudio, { once: true });
      curtain.addEventListener('touchstart', unlockAndStartAudio, { once: true });
    }

    if (pill) {
      pill.addEventListener('click', (e) => {
        e.stopPropagation();
        if (audio.paused) {
          audio.play().then(() => updateAudioUI(true));
        } else {
          audio.pause();
          updateAudioUI(false);
        }
      });
    }

    window.addEventListener('click', unlockAndStartAudio, { once: true });
    window.addEventListener('touchstart', unlockAndStartAudio, { once: true });

    // -------------------------------------------------------------
    // Master Scene Switching Engine
    // -------------------------------------------------------------
    let currentSceneNum = 1;
    function goToScene(step) {
      if (step < 1 || step > 11) return;
      currentSceneNum = step;

      document.querySelectorAll('.experience-scene').forEach(sc => {
        sc.classList.remove('active');
      });

      const target = document.getElementById('scene' + step);
      if (target) {
        target.classList.add('active');
        if (step === 11) {
          target.scrollTop = 0;
        }
      }

      // Initialize scene logic
      if (step === 1) initScene1Particles();
      if (step === 2) initScene2Frost();
      if (step === 4) initScene4Scanner();
      if (step === 5) initScene5Scratch();
      if (step === 6) initScene6Calendar();
      if (step === 7) initScene7Candle();
      if (step === 8) initScene8Keypad();
      if (step === 9) initScene9Bloom();
      if (step === 10) initScene10Carousel();
      if (step === 11) initScene11Letter();

      // Parent notification for Story Progression Bar in Template Studio
      try {
        if (window.parent && window.parent !== window) {
          window.parent.postMessage({ type: 'WC_SCENE_CHANGED', scene: step }, '*');
        }
      } catch(e) {}
    }
    window.nextScene = goToScene;
    window.goToScene = goToScene;

    // -------------------------------------------------------------
    // Scene 1: Particles
    // -------------------------------------------------------------
    function initScene1Particles() {
      const bg = document.querySelector('#scene1') || document.body;
      const exist = document.querySelectorAll('.particles');
      if (exist.length < 15) {
        const bgContainer = document.querySelector('.bg-container');
        for (let i = 0; i < 15; i++) {
          const particle = document.createElement('div');
          particle.classList.add('particles');
          particle.style.left = Math.random() * 100 + 'vw';
          particle.style.animationDuration = (Math.random() * 4 + 4) + 's';
          particle.style.animationDelay = Math.random() * 5 + 's';
          bgContainer.appendChild(particle);
        }
      }
    }

    // -------------------------------------------------------------
    // Scene 2: Defrost Canvas Wipe (Exact from page2.html)
    // -------------------------------------------------------------
    let frostInitialized = false;
    function initScene2Frost() {
      const card = document.getElementById('polaroid-card');
      if (card) {
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
      }
      if (frostInitialized) return;
      frostInitialized = true;

      const canvas = document.getElementById('canvas-frost');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const wrap = document.getElementById('img-wrap');
      const info = document.getElementById('polaroid-info');
      const sparkle = document.getElementById('sparkle-burst');
      const tag = document.getElementById('instruction-tag');

      function resizeFrost() {
        canvas.width = wrap.offsetWidth;
        canvas.height = wrap.offsetHeight;
        drawFrostTexture();
      }

      function drawFrostTexture() {
        const w = canvas.width;
        const h = canvas.height;
        ctx.fillStyle = 'rgba(235, 230, 235, 0.94)';
        ctx.fillRect(0, 0, w, h);

        const imgData = ctx.getImageData(0, 0, w, h);
        const data = imgData.data;
        for (let i = 0; i < data.length; i += 4) {
          const noise = (Math.random() - 0.5) * 35;
          data[i] = Math.min(255, Math.max(0, data[i] + noise));
          data[i+1] = Math.min(255, Math.max(0, data[i+1] + noise));
          data[i+2] = Math.min(255, Math.max(0, data[i+2] + noise));
        }
        ctx.putImageData(imgData, 0, 0);

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.lineWidth = 1;
        for (let i = 0; i < 40; i++) {
          ctx.beginPath();
          const sx = Math.random() * w;
          const sy = Math.random() * h;
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + (Math.random() - 0.5) * 40, sy + (Math.random() - 0.5) * 40);
          ctx.stroke();
        }
      }

      resizeFrost();
      window.addEventListener('resize', resizeFrost);

      let isDrawing = false;
      let cleared = false;

      function clearAt(x, y) {
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(x, y, 32, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(x, y, 42, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0,0,0,0.45)';
        ctx.fill();
        triggerHaptic('scratch');

        checkFrostProgress();
      }

      function checkFrostProgress() {
        if (cleared) return;
        const w = canvas.width;
        const h = canvas.height;
        const data = ctx.getImageData(0, 0, w, h, { willReadFrequently: true }).data;
        let transparent = 0;
        for (let i = 3; i < data.length; i += 32) {
          if (data[i] === 0) transparent++;
        }
        if (transparent / (data.length / 32) > 0.55) {
          cleared = true;
          canvas.style.transition = 'opacity 0.8s ease';
          canvas.style.opacity = '0';
          if (tag) tag.style.opacity = '0';
          if (info) {
            info.style.opacity = '1';
            info.style.transform = 'translateY(0)';
          }
          if (sparkle) {
            sparkle.classList.add('burst');
            triggerHaptic('success');
          }
        }
      }

      canvas.addEventListener('mousedown', (e) => {
        isDrawing = true;
        const r = canvas.getBoundingClientRect();
        clearAt(e.clientX - r.left, e.clientY - r.top);
      });
      window.addEventListener('mouseup', () => isDrawing = false);
      canvas.addEventListener('mousemove', (e) => {
        if (!isDrawing) return;
        const r = canvas.getBoundingClientRect();
        clearAt(e.clientX - r.left, e.clientY - r.top);
      });

      canvas.addEventListener('touchstart', (e) => {
        isDrawing = true;
        const r = canvas.getBoundingClientRect();
        const t = e.touches[0];
        clearAt(t.clientX - r.left, t.clientY - r.top);
      }, { passive: true });
      window.addEventListener('touchend', () => isDrawing = false);
      canvas.addEventListener('touchmove', (e) => {
        if (!isDrawing) return;
        const r = canvas.getBoundingClientRect();
        const t = e.touches[0];
        clearAt(t.clientX - r.left, t.clientY - r.top);
      }, { passive: true });
    }

    // -------------------------------------------------------------
    // Scene 4: Biometric Scanner (Exact from page4.html)
    // -------------------------------------------------------------
    let scannerInitialized = false;
    function initScene4Scanner() {
      if (scannerInitialized) return;
      scannerInitialized = true;

      const scanner = document.getElementById('scanner');
      const progressDisplay = document.getElementById('progress');
      const scanPhase = document.getElementById('scan-phase');
      const successPhase = document.getElementById('success-phase');
      const root = document.documentElement;

      let scanProgress = 0;
      let scanInterval = null;
      const totalDuration = 2000;
      const stepTime = 30;
      const increment = 100 / (totalDuration / stepTime);

      function startScan(e) {
        if (e && e.cancelable) e.preventDefault();
        if (scanProgress >= 100) return;

        scanner.classList.add('active');
        clearInterval(scanInterval);

        scanInterval = setInterval(() => {
          scanProgress += increment;
          if (Math.round(scanProgress) % 15 === 0) {
            triggerHaptic('pulse');
          }
          if (scanProgress >= 100) {
            scanProgress = 100;
            clearInterval(scanInterval);
            completeScan();
          }
          const raw = Math.floor(scanProgress);
          if (progressDisplay) progressDisplay.innerText = raw + '%';
          root.style.setProperty('--scan-fill-raw', raw);
          root.style.setProperty('--scan-fill', raw + '%');
        }, stepTime);
      }

      function cancelScan() {
        if (scanProgress >= 100) return;
        scanner.classList.remove('active');
        clearInterval(scanInterval);
        scanProgress = 0;
        if (progressDisplay) progressDisplay.innerText = '0%';
        root.style.setProperty('--scan-fill-raw', 0);
        root.style.setProperty('--scan-fill', '0%');
      }

      function completeScan() {
        scanner.classList.remove('active');
        triggerHaptic('success');
        setTimeout(() => {
          scanPhase.style.opacity = '0';
          setTimeout(() => {
            scanPhase.style.display = 'none';
            successPhase.style.display = 'flex';
            setTimeout(() => { successPhase.style.opacity = '1'; }, 50);
          }, 600);
        }, 300);
      }

      if (scanner) {
        scanner.addEventListener('mousedown', startScan);
        window.addEventListener('mouseup', cancelScan);
        scanner.addEventListener('touchstart', startScan, { passive: false });
        window.addEventListener('touchend', cancelScan);
        window.addEventListener('touchcancel', cancelScan);
      }
    }

    // -------------------------------------------------------------
    // Scene 5: Scratch Pads (Exact from page5.html)
    // -------------------------------------------------------------
    let scratchInitialized = false;
    let isGameClaimed = false;
    function initScene5Scratch() {
      if (scratchInitialized) return;
      scratchInitialized = true;
      isGameClaimed = false;

      function renderMysteryCanvas(canvasId, textLabel) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const card = canvas.parentElement;

        canvas.width = card.offsetWidth || 340;
        canvas.height = card.offsetHeight || 150;

        const w = canvas.width;
        const h = canvas.height;

        const grad = ctx.createLinearGradient(0, 0, w, h);
        grad.addColorStop(0, '#541224');
        grad.addColorStop(0.35, '#87213d');
        grad.addColorStop(0.65, '#dfb67a');
        grad.addColorStop(1, '#3b0b18');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);

        const imgData = ctx.getImageData(0, 0, w, h);
        const d = imgData.data;
        for (let i = 0; i < d.length; i += 4) {
          const noise = (Math.random() - 0.5) * 45;
          d[i] = Math.min(255, Math.max(0, d[i] + noise));
          d[i+1] = Math.min(255, Math.max(0, d[i+1] + noise));
          d[i+2] = Math.min(255, Math.max(0, d[i+2] + noise));
        }
        ctx.putImageData(imgData, 0, 0);

        ctx.strokeStyle = '#ffe3a8';
        ctx.lineWidth = 1.5;
        ctx.strokeRect(10, 10, w - 20, h - 20);

        ctx.fillStyle = '#ffffff';
        ctx.font = '600 13px "Space Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.letterSpacing = '3px';
        ctx.fillText(textLabel, w / 2, h / 2 - 10);

        ctx.fillStyle = 'rgba(255, 245, 225, 0.75)';
        ctx.font = '300 10.5px Poppins, sans-serif';
        ctx.fillText('WIPE TO SCRATCH & REVEAL', w / 2, h / 2 + 15);
      }

      function setupScratchListener(cvsId, cardId, stampId, otherCardId, otherLockId) {
        const canvas = document.getElementById(cvsId);
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        const card = document.getElementById(cardId);
        const stamp = document.getElementById(stampId);
        const otherCard = document.getElementById(otherCardId);
        const otherLock = document.getElementById(otherLockId);

        let isDrawing = false;
        let scratchMoves = 0;

        function scratch(x, y) {
          if (isGameClaimed) return;
          ctx.globalCompositeOperation = 'destination-out';
          ctx.beginPath();
          ctx.arc(x, y, 28, 0, Math.PI * 2);
          ctx.fill();

          triggerHaptic('scratch');
          scratchMoves++;
          if (scratchMoves % 15 === 0) {
            checkProgress();
          }
        }

        function checkProgress() {
          if (isGameClaimed) return;
          try {
            const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
            let transparent = 0;
            const step = 36;
            for (let i = 3; i < imgData.data.length; i += step * 4) {
              if (imgData.data[i] === 0) transparent++;
            }
            if (transparent / (imgData.data.length / (step * 4)) > 0.22) {
              claimWish(canvas, card, stamp, otherCard, otherLock);
            }
          } catch(e) {}
        }

        function claimWish(targetCanvas, targetCard, targetStamp, disabledCard, disabledLock) {
          isGameClaimed = true;
          targetCanvas.style.opacity = '0';
          setTimeout(() => { targetCanvas.style.display = 'none'; }, 800);
          targetCard.classList.add('claimed');
          targetStamp.style.display = 'block';
          disabledCard.classList.add('disabled');
          disabledLock.classList.add('show');
          triggerHaptic('success');
          confetti({
            particleCount: 75,
            spread: 75,
            origin: { y: 0.6 },
            colors: ['#dfb67a', '#a8234c', '#ffe3a8', '#fffcf6']
          });
          const continueBtn = document.getElementById('continueBtn');
          if (continueBtn) continueBtn.classList.add('active');
        }

        canvas.addEventListener('mousedown', (e) => {
          isDrawing = true;
          const r = canvas.getBoundingClientRect();
          scratch(e.clientX - r.left, e.clientY - r.top);
        });
        window.addEventListener('mouseup', () => isDrawing = false);
        canvas.addEventListener('mousemove', (e) => {
          if (!isDrawing) return;
          const r = canvas.getBoundingClientRect();
          scratch(e.clientX - r.left, e.clientY - r.top);
        });

        canvas.addEventListener('touchstart', (e) => {
          isDrawing = true;
          const r = canvas.getBoundingClientRect();
          const t = e.touches[0];
          scratch(t.clientX - r.left, t.clientY - r.top);
        }, { passive: true });
        window.addEventListener('touchend', () => isDrawing = false);
        canvas.addEventListener('touchmove', (e) => {
          if (!isDrawing) return;
          const r = canvas.getBoundingClientRect();
          const t = e.touches[0];
          scratch(t.clientX - r.left, t.clientY - r.top);
        }, { passive: true });
      }

      renderMysteryCanvas('canvas1', '✦ SURPRISE WISH 01 ✦');
      renderMysteryCanvas('canvas2', '✦ SURPRISE WISH 02 ✦');
      setupScratchListener('canvas1', 'card1', 'stamp1', 'card2', 'lock2');
      setupScratchListener('canvas2', 'card2', 'stamp2', 'card1', 'lock1');
    }

    // -------------------------------------------------------------
    // Scene 6: Timeline & Elapsed Clock (Exact from page6.html)
    // -------------------------------------------------------------
    let calendarInitialized = false;
    let liveTimerInterval = null;
    function initScene6Calendar() {
      if (calendarInitialized) return;
      calendarInitialized = true;

      const calendarPhase = document.getElementById('calendar-phase');
      const countdownPhase = document.getElementById('countdown-phase');
      const daysGrid = document.getElementById('days-grid');

      const birthDate = new Date('${c.targetDateTime}');
      const targetDay = birthDate.getDate();
      const firstDayOfMonth = new Date(birthDate.getFullYear(), birthDate.getMonth(), 1).getDay();
      const daysInMonth = new Date(birthDate.getFullYear(), birthDate.getMonth() + 1, 0).getDate();

      let gridHTML = "";
      for (let i = 0; i < firstDayOfMonth; i++) {
        gridHTML += '<div class="day empty"></div>';
      }
      for (let i = 1; i <= daysInMonth; i++) {
        if (i === targetDay) {
          gridHTML += '<div class="day target" onclick="lockDate()">' + i + '</div>';
        } else {
          gridHTML += '<div class="day">' + i + '</div>';
        }
      }
      daysGrid.innerHTML = gridHTML;

      window.lockDate = function() {
        triggerHaptic('success');
        calendarPhase.style.opacity = '0';
        calendarPhase.style.transform = 'scale(0.94)';
        setTimeout(() => {
          calendarPhase.style.display = 'none';
          countdownPhase.style.display = 'flex';
          void countdownPhase.offsetWidth;
          countdownPhase.style.opacity = '1';
          countdownPhase.style.transform = 'translateY(0)';
          startLiveTimer();
        }, 550);
      };

      function startLiveTimer() {
        updateElapsedTimer();
        clearInterval(liveTimerInterval);
        liveTimerInterval = setInterval(updateElapsedTimer, 1000);
      }

      function updateElapsedTimer() {
        const now = new Date().getTime();
        const elapsedMs = now - birthDate.getTime();
        const days = Math.floor(elapsedMs / (1000 * 60 * 60 * 24));
        const hours = Math.floor((elapsedMs % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((elapsedMs % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((elapsedMs % (1000 * 60)) / 1000);

        const dEl = document.getElementById('t-days');
        const hEl = document.getElementById('t-hours');
        const mEl = document.getElementById('t-mins');
        const sEl = document.getElementById('t-secs');
        if (dEl) dEl.innerText = days.toLocaleString();
        if (hEl) hEl.innerText = hours < 10 ? '0' + hours : hours;
        if (mEl) mEl.innerText = minutes < 10 ? '0' + minutes : minutes;
        if (sEl) sEl.innerText = seconds < 10 ? '0' + seconds : seconds;
      }
    }

    // -------------------------------------------------------------
    // Scene 7: Candle Blowout & Smoke (Exact from page7.html)
    // -------------------------------------------------------------
    let candleInitialized = false;
    function initScene7Candle() {
      if (candleInitialized) return;
      candleInitialized = true;

      const candleTarget = document.getElementById('candleTarget');
      const flameCore = document.getElementById('flameCore');
      const flameAura = document.getElementById('flameAura');
      const revealBox = document.getElementById('revealBox');
      const candleWrapper = document.getElementById('candleWrapper');
      const smokeCanvas = document.getElementById('smokeCanvas');
      const ctx = smokeCanvas.getContext('2d');

      let isBlown = false;
      let particles = [];

      function resizeSmoke() {
        smokeCanvas.width = window.innerWidth;
        smokeCanvas.height = window.innerHeight;
      }
      resizeSmoke();
      window.addEventListener('resize', resizeSmoke);

      class SmokeParticle {
        constructor(x, y) {
          this.x = x + (Math.random() - 0.5) * 8;
          this.y = y;
          this.size = Math.random() * 8 + 4;
          this.vx = (Math.random() - 0.5) * 2;
          this.vy = -(Math.random() * 2 + 1.5);
          this.alpha = 0.8;
          this.maxLife = Math.random() * 80 + 50;
          this.life = 0;
        }
        update() {
          this.x += this.vx;
          this.y += this.vy;
          this.vx += (Math.random() - 0.5) * 0.1;
          this.size += 0.45;
          this.life++;
          this.alpha = 0.8 * (1 - this.life / this.maxLife);
        }
        draw() {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(235, 230, 235, ' + Math.max(0, this.alpha) + ')';
          ctx.fill();
        }
      }

      function animateSmoke() {
        ctx.clearRect(0, 0, smokeCanvas.width, smokeCanvas.height);
        for (let i = particles.length - 1; i >= 0; i--) {
          particles[i].update();
          particles[i].draw();
          if (particles[i].life >= particles[i].maxLife) {
            particles.splice(i, 1);
          }
        }
        if (particles.length > 0) {
          requestAnimationFrame(animateSmoke);
        }
      }

      candleTarget.addEventListener('click', () => {
        if (isBlown) return;
        isBlown = true;

        triggerHaptic('success');
        flameCore.style.animation = 'none';
        flameCore.style.transform = 'scale(0)';
        flameCore.style.opacity = '0';
        flameAura.style.opacity = '0';

        const rect = flameCore.getBoundingClientRect();
        const sx = rect.left + rect.width / 2;
        const sy = rect.top;

        for (let i = 0; i < 45; i++) {
          setTimeout(() => {
            particles.push(new SmokeParticle(sx, sy));
            if (i === 0) animateSmoke();
          }, i * 35);
        }

        confetti({
          particleCount: 85,
          spread: 90,
          origin: { y: 0.6 },
          colors: ['#dfb67a', '#a8234c', '#ffe3a8', '#ffffff']
        });

        setTimeout(() => {
          candleWrapper.style.opacity = '0';
          setTimeout(() => {
            candleWrapper.style.display = 'none';
            revealBox.style.display = 'flex';
            setTimeout(() => { revealBox.style.opacity = '1'; revealBox.style.transform = 'scale(1)'; }, 50);
          }, 800);
        }, 1200);
      });
    }

    // -------------------------------------------------------------
    // Scene 8: 6-Digit Cipher Keypad (Exact from page8.html)
    // -------------------------------------------------------------
    let keypadInitialized = false;
    let enteredCode = "";
    const CORRECT_PASSWORD = "${escapeHtml(c.passcode)}";
    const ALT_CODES = ["121011", "151012", "201112", "121026"];

    function initScene8Keypad() {
      if (keypadInitialized) return;
      keypadInitialized = true;
      enteredCode = "";
      updatePinDots();
    }

    function updatePinDots() {
      for (let i = 0; i < 6; i++) {
        const dot = document.getElementById('dot' + i);
        if (dot) {
          if (i < enteredCode.length) dot.classList.add('active');
          else dot.classList.remove('active');
        }
      }
    }

    window.pressDigit = function(digit) {
      if (enteredCode.length >= 6) return;
      enteredCode += digit;
      triggerHaptic('light');
      updatePinDots();
      if (enteredCode.length === 6) {
        setTimeout(checkCode, 200);
      }
    };

    window.deleteDigit = function() {
      if (enteredCode.length > 0) {
        enteredCode = enteredCode.slice(0, -1);
        triggerHaptic('medium');
        updatePinDots();
      }
    };

    window.clearPin = function() {
      enteredCode = "";
      triggerHaptic('medium');
      updatePinDots();
    };

    function checkCode() {
      if (enteredCode === CORRECT_PASSWORD || ALT_CODES.includes(enteredCode)) {
        startDecryption();
      } else {
        showKeypadError();
      }
    }

    function showKeypadError() {
      triggerHaptic('error');
      const terminal = document.getElementById('terminal');
      const statusMsg = document.getElementById('statusMsg');
      if (terminal) {
        terminal.style.borderColor = "#ff3366";
        terminal.animate([
          { transform: 'translateX(0)' },
          { transform: 'translateX(-10px)' },
          { transform: 'translateX(10px)' },
          { transform: 'translateX(-10px)' },
          { transform: 'translateX(0)' }
        ], { duration: 400 });
      }
      if (statusMsg) {
        statusMsg.style.color = "#ff3366";
        statusMsg.innerText = "ACCESS_DENIED. INVALID CODE.";
      }
      setTimeout(() => {
        enteredCode = "";
        updatePinDots();
        if (terminal) terminal.style.borderColor = "rgba(223, 182, 122, 0.3)";
        if (statusMsg) statusMsg.innerText = "";
      }, 1400);
    }

    function startDecryption() {
      triggerHaptic('success');
      const pinSection = document.getElementById('pinSection');
      const subHeader = document.getElementById('subHeader');
      const decryptDisplay = document.getElementById('decryptDisplay');
      const statusMsg = document.getElementById('statusMsg');
      const scanLine = document.getElementById('scanLine');
      const nextBtn = document.getElementById('nextBtn');

      pinSection.style.display = 'none';
      subHeader.style.display = 'none';
      decryptDisplay.style.display = 'block';
      statusMsg.style.color = "#dfb67a";
      statusMsg.innerText = "DECRYPTING LAYERS...";

      const targetText = "WELCOME " + "${escapeHtml(c.recipientName).toUpperCase()}";
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*<>";
      let iterations = 0;

      const interval = setInterval(() => {
        decryptDisplay.innerText = targetText.split('')
          .map((char, index) => {
            if (index < iterations) return targetText[index];
            return chars[Math.floor(Math.random() * chars.length)];
          }).join('');

        iterations += 1 / 2;
        if (iterations >= targetText.length) {
          clearInterval(interval);
          triggerHaptic('success');
          decryptDisplay.style.background = "linear-gradient(to right, #fff, #dfb67a)";
          decryptDisplay.style.webkitBackgroundClip = "text";
          statusMsg.innerText = "PROTOCOL SUCCESSFUL.";
          if (scanLine) scanLine.style.display = 'none';
          if (nextBtn) nextBtn.style.display = 'block';
        }
      }, 50);
    }

    // -------------------------------------------------------------
    // Scene 9: Celestial Bloom with Three.js (Exact from next.html)
    // -------------------------------------------------------------
    let bloomInitialized = false;
    function initScene9Bloom() {
      if (bloomInitialized) return;
      bloomInitialized = true;

      const container = document.getElementById('bloom-canvas-wrap');
      if (!container || typeof THREE === 'undefined') return;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
      camera.position.z = 80;

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      container.appendChild(renderer.domElement);

      const particleCount = 700;
      const geometry = new THREE.BufferGeometry();
      const positions = new Float32Array(particleCount * 3);
      const velocities = [];

      for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 5;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 5;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 5;

        velocities.push({
          x: (Math.random() - 0.5) * 0.4,
          y: (Math.random() - 0.5) * 0.4,
          z: (Math.random() - 0.5) * 0.4
        });
      }

      geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const material = new THREE.PointsMaterial({
        color: 0xdfb67a,
        size: 1.2,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
      });
      const points = new THREE.Points(geometry, material);
      scene.add(points);

      let isBloomed = false;
      function animate() {
        requestAnimationFrame(animate);
        const pos = points.geometry.attributes.position.array;
        for (let i = 0; i < particleCount; i++) {
          pos[i * 3] += velocities[i].x;
          pos[i * 3 + 1] += velocities[i].y;
          pos[i * 3 + 2] += velocities[i].z;
        }
        points.geometry.attributes.position.needsUpdate = true;
        points.rotation.y += 0.003;
        renderer.render(scene, camera);
      }
      animate();

      function triggerBloom() {
        if (isBloomed) return;
        isBloomed = true;
        triggerHaptic('success');
        for (let i = 0; i < particleCount; i++) {
          velocities[i].x *= 6.5;
          velocities[i].y *= 6.5;
          velocities[i].z *= 6.5;
        }
        const hint = document.getElementById('hint-text');
        const box = document.getElementById('letter-box');
        const nxt = document.getElementById('next-btn');
        if (hint) hint.style.opacity = '0';
        if (box) box.classList.add('show');
        if (nxt) nxt.style.bottom = '5%';
      }

      window.addEventListener('click', triggerBloom, { once: true });
      window.addEventListener('touchstart', triggerBloom, { once: true });
    }

    // -------------------------------------------------------------
    // Scene 10: 3D Memory Carousel Cylinder (Exact from final.html)
    // -------------------------------------------------------------
    let carouselInitialized = false;
    function initScene10Carousel() {
      if (carouselInitialized) return;
      carouselInitialized = true;

      const carousel = document.getElementById('carousel');
      const cells = carousel ? carousel.querySelectorAll('.carousel__cell') : [];
      const cellCount = cells.length;
      const cellWidth = 220;
      const radius = Math.round((cellWidth / 2) / Math.tan(Math.PI / cellCount));

      cells.forEach((cell, i) => {
        const cellAngle = i * (360 / cellCount);
        cell.style.transform = 'rotateY(' + cellAngle + 'deg) translateZ(' + radius + 'px)';
      });

      let currentAngle = 0;
      let isDragging = false;
      let startX = 0;
      let previousAngle = 0;
      let autoRotateSpeed = 0.15;

      function updateActiveCell() {
        const norm = ((-currentAngle % 360) + 360) % 360;
        const activeIdx = Math.round(norm / (360 / cellCount)) % cellCount;
        cells.forEach((c, idx) => {
          if (idx === activeIdx) c.classList.add('active');
          else c.classList.remove('active');
        });
      }

      function startDrag(e) {
        isDragging = true;
        autoRotateSpeed = 0;
        startX = e.pageX || (e.touches && e.touches[0].pageX);
        previousAngle = currentAngle;
      }
      function onDrag(e) {
        if (!isDragging) return;
        const x = e.pageX || (e.touches && e.touches[0].pageX);
        const dx = (x - startX) * 0.45;
        currentAngle = previousAngle + dx;
        carousel.style.transform = 'translateZ(' + (-radius) + 'px) rotateY(' + currentAngle + 'deg)';
        updateActiveCell();
      }
      function endDrag() {
        if (!isDragging) return;
        isDragging = false;
        autoRotateSpeed = 0.15;
      }

      document.addEventListener('mousedown', startDrag);
      document.addEventListener('mousemove', onDrag);
      document.addEventListener('mouseup', endDrag);
      document.addEventListener('touchstart', startDrag, { passive: true });
      document.addEventListener('touchmove', onDrag, { passive: true });
      document.addEventListener('touchend', endDrag);

      function animateCylinder() {
        if (!isDragging && autoRotateSpeed > 0) {
          currentAngle -= autoRotateSpeed;
        carousel.style.transform = 'translateZ(' + (-radius) + 'px) rotateY(' + currentAngle + 'deg)';
          updateActiveCell();
        }
        requestAnimationFrame(animateCylinder);
      }
      animateCylinder();

      window.fireCelebration = function() {
        triggerHaptic('success');
        confetti({
          particleCount: 85,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#dfb67a', '#a8234c', '#ffe3a8']
        });
      };
    }

    // -------------------------------------------------------------
    // Scene 11: Keepsake Certificate Canvas (Exact from page9.html)
    // -------------------------------------------------------------
    let letterInitialized = false;
    function initScene11Letter() {
      if (letterInitialized) return;
      letterInitialized = true;
      drawLifetimeCertificate();
    }

    window.openCertificateModal = function() {
      triggerHaptic('medium');
      const m = document.getElementById('certModalBackdrop');
      if (m) m.classList.add('show');
    };
    window.closeCertModal = function() {
      const m = document.getElementById('certModalBackdrop');
      if (m) m.classList.remove('show');
    };
    window.handleBackdropClick = function(e) {
      if (e.target.id === 'certModalBackdrop') closeCertModal();
    };

    window.fireFinaleConfetti = function() {
      triggerHaptic('success');
      confetti({
        particleCount: 110,
        spread: 100,
        origin: { y: 0.5 },
        colors: ['#dfb67a', '#a8234c', '#ffe3a8', '#ffffff']
      });
    };

    function drawLifetimeCertificate() {
      const canvas = document.getElementById('certCanvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      const W = 900;
      const H = 1200;

      // Deep Burgundy Damask Gradient
      const bgGrad = ctx.createRadialGradient(W/2, 540, 100, W/2, 540, 700);
      bgGrad.addColorStop(0, '#380a18');
      bgGrad.addColorStop(0.45, '#1e050e');
      bgGrad.addColorStop(0.85, '#100207');
      bgGrad.addColorStop(1, '#070103');
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // Gold Stardust
      ctx.fillStyle = 'rgba(255, 227, 168, 0.2)';
      const starCoords = [[110, 180], [790, 190], [150, 480], [760, 470], [120, 890], [770, 910], [450, 80], [280, 240]];
      starCoords.forEach(([sx, sy]) => {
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

      // Crown
      ctx.fillStyle = '#dfb67a';
      ctx.font = '28px serif';
      ctx.textAlign = 'center';
      ctx.fillText('👑', W / 2, 120);

      ctx.font = '700 13px "Space Mono", monospace';
      ctx.fillStyle = '#ffe3a8';
      ctx.fillText('WISHCRAFT SOVEREIGN ARCHIVE', W / 2, 165);

      ctx.font = 'italic 700 38px "Playfair Display", serif';
      ctx.fillStyle = '#ffffff';
      ctx.fillText("${escapeHtml(c.keepsakeTitle)}", W / 2, 235);

      ctx.font = '600 12px Poppins, sans-serif';
      ctx.fillStyle = 'rgba(255, 252, 246, 0.7)';
      ctx.fillText("${escapeHtml(c.keepsakeSubtitle)}", W / 2, 320);

      // Honoree Name
      ctx.font = 'italic 700 54px "Playfair Display", serif';
      const nameGrad = ctx.createLinearGradient(150, 0, 750, 0);
      nameGrad.addColorStop(0, '#ffffff');
      nameGrad.addColorStop(0.5, '#dfb67a');
      nameGrad.addColorStop(1, '#ffe3a8');
      ctx.fillStyle = nameGrad;
      ctx.fillText("${escapeHtml(c.recipientName)}", W / 2, 410);

      // Gold Divider
      ctx.strokeStyle = '#dfb67a';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(300, 440);
      ctx.lineTo(600, 440);
      ctx.stroke();

      // Perks Checklist
      const perks = [
        "Permanent, unconditional bond with zero expiration date",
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
      ctx.fillText("PASS SERIAL: WC-VG-LIFETIME-PASS", W / 2, 1110);
    }

    window.downloadKeepsake = function() {
      const cvs = document.getElementById('certCanvas');
      if (!cvs) return;
      const link = document.createElement('a');
      link.download = '${escapeHtml(c.recipientName)}_Lifetime_Keepsake_Pass.png';
      link.href = cvs.toDataURL('image/png');
      link.click();
    };

    // Auto-initialize first scene
    document.addEventListener('DOMContentLoaded', () => {
      initScene1Particles();
    });
  </script>
</body>
</html>`;
  }

  const WishCraftTemplate_VelvetGlass = {
    name: 'velvet-glass',
    title: 'Liquid Glass // Velvet Memory Realm',
    build: buildVelvetGlassTemplateHtml
  };

  if (typeof window !== 'undefined') {
    window.WishCraftTemplate_VelvetGlass = WishCraftTemplate_VelvetGlass;
    window.WishCraftTemplates = window.WishCraftTemplates || {};
    window.WishCraftTemplates['velvet-glass'] = WishCraftTemplate_VelvetGlass;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = WishCraftTemplate_VelvetGlass;
  }
})(typeof window !== 'undefined' ? window : globalThis);
