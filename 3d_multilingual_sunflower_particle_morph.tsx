import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import * as THREE from 'three';

// ============================================================================
// 1. MULTILINGUAL DATASET: 117 AUTHENTIC "I LOVE YOU" TRANSLATIONS
// ============================================================================
const TRANSLATIONS_117 = [
  { lang: "English", text: "I love you" },
  { lang: "Nepali", text: "म तिमीलाई माया गर्छु" },
  { lang: "Hindi", text: "मैं तुमसे प्यार करता हूँ" },
  { lang: "Japanese", text: "愛してる" },
  { lang: "Korean", text: "사랑해" },
  { lang: "Mandarin Chinese", text: "我爱你" },
  { lang: "Cantonese", text: "我愛你" },
  { lang: "French", text: "Je t'aime" },
  { lang: "Spanish", text: "Te amo" },
  { lang: "German", text: "Ich liebe dich" },
  { lang: "Italian", text: "Ti amo" },
  { lang: "Portuguese", text: "Eu te amo" },
  { lang: "Russian", text: "Я тебя люблю" },
  { lang: "Arabic", text: "أحبك" },
  { lang: "Bengali", text: "আমি তোমায় ভালোবাসি" },
  { lang: "Punjabi", text: "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ" },
  { lang: "Marathi", text: "मी तुझ्यावर प्रेम करतो" },
  { lang: "Tamil", text: "நான் உன்னை காதலிக்கிறேன்" },
  { lang: "Telugu", text: "నేను నిన్ను ప్రేమిస్తున్నాను" },
  { lang: "Gujarati", text: "હું તને પ્રેમ કરું છું" },
  { lang: "Kannada", text: "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ" },
  { lang: "Malayalam", text: "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു" },
  { lang: "Urdu", text: "میں تم سے پیار کرتا ہوں" },
  { lang: "Turkish", text: "Seni seviyorum" },
  { lang: "Persian", text: "دوستت دارم" },
  { lang: "Vietnamese", text: "Anh yêu em" },
  { lang: "Thai", text: "ฉันรักคุณ" },
  { lang: "Indonesian", text: "Aku cinta kamu" },
  { lang: "Malay", text: "Saya cintakan awak" },
  { lang: "Tagalog", text: "Mahal kita" },
  { lang: "Swahili", text: "Nakupenda" },
  { lang: "Dutch", text: "Ik hou van jou" },
  { lang: "Polish", text: "Kocham cię" },
  { lang: "Ukrainian", text: "Я тебе кохаю" },
  { lang: "Greek", text: "Σ' αγαπώ" },
  { lang: "Hebrew", text: "אני אוהב אותך" },
  { lang: "Swedish", text: "Jag älskar dig" },
  { lang: "Norwegian", text: "Jeg elsker deg" },
  { lang: "Danish", text: "Jeg elsker dig" },
  { lang: "Finnish", text: "Minä rakastan sinua" },
  { lang: "Icelandic", text: "Ég elska þig" },
  { lang: "Czech", text: "Miluji tě" },
  { lang: "Slovak", text: "Ľúbim ťa" },
  { lang: "Hungarian", text: "Szeretlek" },
  { lang: "Romanian", text: "Te iubesc" },
  { lang: "Bulgarian", text: "Обичам те" },
  { lang: "Serbian", text: "Волим те" },
  { lang: "Croatian", text: "Volim te" },
  { lang: "Slovenian", text: "Ljubim te" },
  { lang: "Bosnian", text: "Volim te" },
  { lang: "Albanian", text: "Të dua" },
  { lang: "Macedonian", text: "Те сакам" },
  { lang: "Lithuanian", text: "Aš tave myliu" },
  { lang: "Latvian", text: "Es tevi mīlu" },
  { lang: "Estonian", text: "Ma armastan sind" },
  { lang: "Georgian", text: "მიყვარხარ" },
  { lang: "Armenian", text: "Ես քեզ սիրում եմ" },
  { lang: "Azerbaijani", text: "Mən səni sevirəm" },
  { lang: "Kazakh", text: "Мен сені сүйемін" },
  { lang: "Uzbek", text: "Men seni sevaman" },
  { lang: "Kyrgyz", text: "Мен сени сүйөм" },
  { lang: "Tajik", text: "Ман туро дӯст медорам" },
  { lang: "Turkmen", text: "Men seni söýýärin" },
  { lang: "Mongolian", text: "Би чамд хайртай" },
  { lang: "Tibetan", text: "ང་ཁྱོད་ལ་དགའ་པོ་ཡོད" },
  { lang: "Burmese", text: "မင်းကိုချစ်တယ်" },
  { lang: "Khmer", text: "បងស្រលាញ់អូន" },
  { lang: "Lao", text: "ຂ້ອຍຮັກເຈົ້າ" },
  { lang: "Sinhala", text: "මම ඔයාට ආදරෙයි" },
  { lang: "Amharic", text: "እወድሻለሁ" },
  { lang: "Yoruba", text: "Mo nifẹ rẹ" },
  { lang: "Igbo", text: "A hụrụ m gị n'anya" },
  { lang: "Hausa", text: "Ina son ki" },
  { lang: "Zulu", text: "Ngiyakuthanda" },
  { lang: "Xhosa", text: "Ndiyakuthanda" },
  { lang: "Afrikaans", text: "Ek het jou lief" },
  { lang: "Somali", text: "Waan ku jeclahay" },
  { lang: "Malagasy", text: "Tiako ianao" },
  { lang: "Shona", text: "Ndinokuda" },
  { lang: "Chichewa", text: "Ndimakukonda" },
  { lang: "Kinyarwanda", text: "Ndagukunda" },
  { lang: "Tigrinya", text: "የፍቅረኪ እየ" },
  { lang: "Oromo", text: "Sin jaalladha" },
  { lang: "Irish", text: "Tá grá agam duit" },
  { lang: "Scottish Gaelic", text: "Tha gaol agam ort" },
  { lang: "Welsh", text: "Rwy'n dy garu di" },
  { lang: "Breton", text: "Da garout a ran" },
  { lang: "Basque", text: "Maite zaitut" },
  { lang: "Catalan", text: "T'estimo" },
  { lang: "Galician", text: "Quérote" },
  { lang: "Asturian", text: "Quiérote" },
  { lang: "Maltese", text: "Inħobbok" },
  { lang: "Luxembourgish", text: "Ech hunn dech gär" },
  { lang: "Frisian", text: "Ik hâld fan dy" },
  { lang: "Corsican", text: "Ti tengu caru" },
  { lang: "Sardinian", text: "T'amo" },
  { lang: "Sicilian", text: "T'amu" },
  { lang: "Hawaiian", text: "Aloha wau iā ʻoe" },
  { lang: "Maori", text: "Aroha ahau ki a koe" },
  { lang: "Samoan", text: "Ou te alofa ia te oe" },
  { lang: "Tongan", text: "Ofa atu" },
  { lang: "Fijian", text: "Au domoni iko" },
  { lang: "Tahitian", text: "Ua here vau ia oe" },
  { lang: "Cebuano", text: "Gihigugma tika" },
  { lang: "Ilocano", text: "Ay-ayaten ka" },
  { lang: "Javanese", text: "Aku tresna sampeyan" },
  { lang: "Sundanese", text: "Abdi bogoh ka anjeun" },
  { lang: "Balinese", text: "Tiang tresna teken ragane" },
  { lang: "Pashto", text: "زه تا سره مینه لرم" },
  { lang: "Kurdish", text: "Ez ji te hez dikim" },
  { lang: "Sindhi", text: "مان توهان سان پيار ڪريان ٿو" },
  { lang: "Odia", text: "ମୁଁ ତୁମକୁ ଭଲପାଏ" },
  { lang: "Assamese", text: "মই তোমাক ভাল পাওঁ" },
  { lang: "Maithili", text: "हम अहाँ सँ प्रेम करैत छी" },
  { lang: "Quechua", text: "Kuyaykim" },
  { lang: "Guarani", text: "Rohayhu" },
  { lang: "Esperanto", text: "Mi amas vin" }
];

const TOTAL_PARTICLES = 22186;
const TOTAL_LANGUAGES = TRANSLATIONS_117.length; // 117

// ============================================================================
// 2. CANVAS TEXTURE ATLAS GENERATOR (12 x 10 grid = 120 slots for 117 items)
// ============================================================================
function createMultilingualAtlas() {
  const cols = 12;
  const rows = 10;
  const cellW = 256;
  const cellH = 64;

  const canvas = document.createElement('canvas');
  canvas.width = cols * cellW;   // 3072px
  canvas.height = rows * cellH;  // 640px
  const ctx = canvas.getContext('2d');

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (let i = 0; i < TRANSLATIONS_117.length; i++) {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const cx = col * cellW + cellW / 2;
    const cy = row * cellH + cellH / 2;
    const phrase = TRANSLATIONS_117[i].text;

    // Dynamically adjust font size so long scripts (Tamil, Malayalam, etc.) fit crisply
    let fontSize = 26;
    if (phrase.length > 22) fontSize = 18;
    else if (phrase.length > 16) fontSize = 21;
    else if (phrase.length > 11) fontSize = 23;

    ctx.font = `600 ${fontSize}px "Inter", "Noto Sans", "Noto Sans Devanagari", "Noto Sans JP", "Noto Sans KR", "Noto Sans Arabic", system-ui, sans-serif`;

    ctx.font = `700 ${fontSize}px "Inter", "Noto Sans", "Noto Sans Devanagari", "Noto Sans JP", "Noto Sans KR", "Noto Sans Arabic", system-ui, sans-serif`;

    // Solid double-pass glyph rendering with crisp dark micro-outline for dense, legible word strokes
    ctx.lineJoin = 'round';
    ctx.lineWidth = 3.2;
    ctx.strokeStyle = 'rgba(24, 18, 12, 0.88)';
    ctx.strokeText(phrase, cx, cy);

    ctx.fillStyle = '#ffffff';
    ctx.fillText(phrase, cx, cy);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;
  texture.generateMipmaps = false;
  texture.needsUpdate = true;

  return { texture, cols, rows };
}

// ============================================================================
// 3. PARAMETRIC 3D SUNFLOWER & POLLEN NEBULA GEOMETRY BUILDER
// ============================================================================
function buildSunflowerTargets(count, langCount, cols, rows) {
  const scatterPositions = new Float32Array(count * 3);
  const sunflowerPositions = new Float32Array(count * 3);
  const sunflowerRotations = new Float32Array(count * 3);
  const scatterRotations = new Float32Array(count * 3);
  const uvOffsets = new Float32Array(count * 2);
  const instanceColors = new Float32Array(count * 3);
  const randomSeeds = new Float32Array(count * 3);

  // Rich espresso/umber seed head tones + sunlit golden-marigold ray petal tones
  const seedPalette = [
    new THREE.Color('#4a2511'), // Rich Roast Brown
    new THREE.Color('#633217'), // Warm Umber Brown
    new THREE.Color('#7c3f1d'), // Chestnut Brown
    new THREE.Color('#964d24'), // Roasted Sienna
    new THREE.Color('#b45f2c')  // Golden Bronze Rim
  ];

  const petalPalette = [
    new THREE.Color('#d97706'), // Deep Marigold Base
    new THREE.Color('#f59e0b'), // Warm Saffron Gold
    new THREE.Color('#fbbf24'), // Vibrant Sunflower Yellow
    new THREE.Color('#facc15'), // Sunlit Canary
    new THREE.Color('#fef08a')  // Luminous Sunlight Tip
  ];

  const stemLeafPalette = [
    new THREE.Color('#14532d'), // Deep Botanical Forest Green
    new THREE.Color('#166534'), // Rich Leaf Emerald
    new THREE.Color('#15803d'), // Vibrant Sunflower Stalk Green
    new THREE.Color('#22c55e'), // Sun-Kissed Leaf Vein
    new THREE.Color('#65a30d')  // Warm Chartreuse Highlight
  ];

  const potPalette = [
    new THREE.Color('#7c2d12'), // Deep Kiln Terracotta
    new THREE.Color('#9a3412'), // Classic Clay Terracotta
    new THREE.Color('#c2410c'), // Warm Sunlit Clay
    new THREE.Color('#ea580c')  // Rim Highlight Terracotta
  ];

  const soilColor = new THREE.Color('#1c120c');

  const goldenAngle = Math.PI * (3 - Math.sqrt(5)); // ~2.39996 rad (137.508 deg)
  const dummy = new THREE.Object3D();

  // Partition 22,186 particles across two potted sunflowers:
  // 26% -> Vogel's phyllotaxis seed discs (2 flowers)
  // 34% -> Multi-tiered lanceolate ray petals (2 flowers)
  // 25% -> Curved botanical stems + large low heart-shaped leaves
  // 11% -> Terracotta flowerpot & dark potting soil bed
  //  4% -> Floating golden pollen stardust motes
  const seedCount = Math.floor(count * 0.26);
  const petalCount = Math.floor(count * 0.34);
  const stemLeafCount = Math.floor(count * 0.25);
  const potCount = Math.floor(count * 0.11);

  const flowerCoreEnd = seedCount + petalCount;
  const stemLeafEnd = flowerCoreEnd + stemLeafCount;
  const potEnd = stemLeafEnd + potCount;

  // Define two sunflowers rising from the pot: one taller on the right, one slightly shorter on the left
  const flowers = [
    {
      headX: -1.42,
      headY: 1.55,
      headZ: 0.35,
      baseX: -0.35,
      baseZ: 0.10,
      discRadius: 1.24,
      maxPetalLength: 1.44,
      yaw: 0.22,
      pitch: -0.06,
      leaves: [
        { side: -1, vAttach: 0.22, span: 2.35 },
        { side: 1, vAttach: 0.36, span: 1.85 }
      ]
    },
    {
      headX: 1.32,
      headY: 2.25,
      headZ: 0.20,
      baseX: 0.35,
      baseZ: -0.08,
      discRadius: 1.42,
      maxPetalLength: 1.66,
      yaw: -0.20,
      pitch: -0.04,
      leaves: [
        { side: 1, vAttach: 0.18, span: 2.55 },
        { side: -1, vAttach: 0.32, span: 1.95 }
      ]
    }
  ];

  const potTopY = -2.45;
  const potBottomY = -3.85;
  const headQuat = new THREE.Quaternion();
  const headEuler = new THREE.Euler();
  const localPos = new THREE.Vector3();

  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const i2 = i * 2;

    // 1. Assign language atlas UV offset
    const langIdx = i % langCount;
    const col = langIdx % cols;
    const row = Math.floor(langIdx / cols);
    uvOffsets[i2] = col / cols;
    uvOffsets[i2 + 1] = 1.0 - (row + 1) / rows;

    // 2. Deterministic pseudo-random seeds for organic variation & shader motion
    const s1 = ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1;
    const s2 = ((Math.sin(i * 78.233) * 29413.1731) % 1 + 1) % 1;
    const s3 = ((Math.sin(i * 39.425) * 61532.8917) % 1 + 1) % 1;
    randomSeeds[i3] = s1;
    randomSeeds[i3 + 1] = s2;
    randomSeeds[i3 + 2] = s3;

    // 3. Scattered Pollen Nebula Cloud (initial state)
    const thetaScatter = s1 * Math.PI * 2;
    const phiScatter = Math.acos(2 * s2 - 1);
    const radiusScatter = 3.2 + Math.cbrt(s3) * 10.5;

    scatterPositions[i3] = radiusScatter * Math.sin(phiScatter) * Math.cos(thetaScatter);
    scatterPositions[i3 + 1] = radiusScatter * Math.sin(phiScatter) * Math.sin(thetaScatter) * 0.78;
    scatterPositions[i3 + 2] = radiusScatter * Math.cos(phiScatter);

    scatterRotations[i3] = (s1 - 0.5) * 0.9;
    scatterRotations[i3 + 1] = (s2 - 0.5) * 1.4;
    scatterRotations[i3 + 2] = (s3 - 0.5) * 0.6;

    // 4. Parametric 3D Potted Twin Sunflowers
    if (i < seedCount) {
      // A. INNER BROWN SEED HEADS (Vogel's Phyllotaxis Spiral + Convex Dome Cushion)
      const fIdx = i % 2;
      const fl = flowers[fIdx];
      const subI = Math.floor(i / 2);
      const subTotal = Math.ceil(seedCount / 2);

      const u = subI / subTotal; // 0 (center) -> 1 (disc perimeter)
      const angle = subI * goldenAngle;
      const r = fl.discRadius * Math.sqrt(u);

      const domeZ = Math.cos(u * Math.PI * 0.5) * 0.42 + Math.sin(u * 42.0) * 0.018;
      localPos.set(Math.cos(angle) * r, Math.sin(angle) * r, domeZ);

      headEuler.set(fl.pitch, fl.yaw, 0, 'YXZ');
      headQuat.setFromEuler(headEuler);
      localPos.applyQuaternion(headQuat);

      const sx = fl.headX + localPos.x;
      const sy = fl.headY + localPos.y;
      const sz = fl.headZ + localPos.z;

      sunflowerPositions[i3] = sx;
      sunflowerPositions[i3 + 1] = sy;
      sunflowerPositions[i3 + 2] = sz;

      dummy.position.set(sx, sy, sz);
      dummy.lookAt(
        fl.headX + localPos.x * 1.35 + Math.sin(fl.yaw) * 2.5,
        fl.headY + localPos.y * 1.35,
        fl.headZ + localPos.z + Math.cos(fl.yaw) * 2.5
      );
      dummy.rotateZ(angle + Math.PI * 0.5);

      sunflowerRotations[i3] = dummy.rotation.x;
      sunflowerRotations[i3 + 1] = dummy.rotation.y;
      sunflowerRotations[i3 + 2] = dummy.rotation.z;

      const c = new THREE.Color();
      if (u < 0.55) {
        c.lerpColors(seedPalette[0], seedPalette[1], u / 0.55);
      } else if (u < 0.85) {
        c.lerpColors(seedPalette[1], seedPalette[2], (u - 0.55) / 0.30);
      } else {
        c.lerpColors(seedPalette[3], seedPalette[4], (u - 0.85) / 0.15);
      }

      instanceColors[i3] = c.r;
      instanceColors[i3 + 1] = c.g;
      instanceColors[i3 + 2] = c.b;
    } else if (i < flowerCoreEnd) {
      // B. MULTI-TIERED LANCEOLATE RAY PETALS (2 SUNFLOWERS)
      const pIdx = i - seedCount;
      const fIdx = pIdx % 2;
      const fl = flowers[fIdx];
      const subPIdx = Math.floor(pIdx / 2);
      const subPetalCount = Math.ceil(petalCount / 2);

      const numPetalsPerTier = 24;
      const tierCount = 3;

      const tier = subPIdx % tierCount;
      const petalSlot = Math.floor(subPIdx / tierCount) % numPetalsPerTier;
      const withinPetal = Math.floor(subPIdx / (tierCount * numPetalsPerTier)) /
        Math.ceil(subPetalCount / (tierCount * numPetalsPerTier));

      const tierAngleOffset = tier * (Math.PI / numPetalsPerTier) + (s1 - 0.5) * 0.015;
      const baseAngle = (petalSlot / numPetalsPerTier) * Math.PI * 2 + tierAngleOffset;

      const t = Math.pow(withinPetal, 0.85);
      const tierScale = 0.88 + tier * 0.09;
      const pLen = fl.maxPetalLength * tierScale;

      const widthEnvelope = Math.sin(Math.pow(t, 0.72) * Math.PI);
      const lateralSpread = (s2 - 0.5) * 2.0 * widthEnvelope * 0.19;

      const radialDist = fl.discRadius * 0.88 + t * pLen;
      const petalAngle = baseAngle + lateralSpread / Math.max(0.5, radialDist);

      const forwardArch = Math.sin(t * Math.PI) * (0.21 - tier * 0.06);
      const tipDroop = -Math.pow(t, 2.3) * (0.26 + tier * 0.10);
      const tierDepthOffset = -tier * 0.10;
      const midribCrease = (1.0 - Math.abs(s2 - 0.5) * 2.0) * 0.045 * widthEnvelope;

      localPos.set(
        Math.cos(petalAngle) * radialDist,
        Math.sin(petalAngle) * radialDist - Math.pow(t, 2.4) * 0.12,
        forwardArch + tipDroop + tierDepthOffset + midribCrease
      );

      headEuler.set(fl.pitch, fl.yaw, 0, 'YXZ');
      headQuat.setFromEuler(headEuler);
      localPos.applyQuaternion(headQuat);

      const px = fl.headX + localPos.x;
      const py = fl.headY + localPos.y;
      const pz = fl.headZ + localPos.z;

      sunflowerPositions[i3] = px;
      sunflowerPositions[i3 + 1] = py;
      sunflowerPositions[i3 + 2] = pz;

      dummy.position.set(px, py, pz);
      dummy.lookAt(
        fl.headX + localPos.x * 1.15 + Math.sin(fl.yaw) * 3.0,
        fl.headY + localPos.y * 1.15,
        fl.headZ + localPos.z + Math.cos(fl.yaw) * 3.0
      );
      dummy.rotateZ(petalAngle);
      dummy.rotateY((t - 0.35) * 0.38);

      sunflowerRotations[i3] = dummy.rotation.x;
      sunflowerRotations[i3 + 1] = dummy.rotation.y;
      sunflowerRotations[i3 + 2] = dummy.rotation.z;

      const c = new THREE.Color();
      if (t < 0.25) {
        c.lerpColors(petalPalette[0], petalPalette[1], t / 0.25);
      } else if (t < 0.72) {
        c.lerpColors(petalPalette[1], petalPalette[2], (t - 0.25) / 0.47);
      } else {
        c.lerpColors(petalPalette[2], petalPalette[4], (t - 0.72) / 0.28);
      }
      if (tier === 2) {
        c.lerp(petalPalette[0], 0.18);
      }

      instanceColors[i3] = c.r;
      instanceColors[i3 + 1] = c.g;
      instanceColors[i3 + 2] = c.b;
    } else if (i < stemLeafEnd) {
      // C. TWO BOTANICAL STEMS & LARGE LOW HEART-SHAPED LEAVES
      const slIdx = i - flowerCoreEnd;
      const fIdx = slIdx % 2;
      const fl = flowers[fIdx];
      const subSlIdx = Math.floor(slIdx / 2);
      const subSlTotal = Math.ceil(stemLeafCount / 2);
      const stalkCount = Math.floor(subSlTotal * 0.36);

      const yBottom = potTopY - 0.05;
      const yTop = fl.headY - 0.12;

      const getStemCenter = (v) => {
        const sy = yBottom + v * (yTop - yBottom);
        const curveX = THREE.MathUtils.lerp(fl.baseX, fl.headX, Math.pow(v, 0.85)) +
          Math.sin(v * Math.PI) * (fIdx === 0 ? -0.22 : 0.22);
        const curveZ = THREE.MathUtils.lerp(fl.baseZ, fl.headZ - 0.12, Math.pow(v, 1.4));
        return { x: curveX, y: sy, z: curveZ };
      };

      if (subSlIdx < stalkCount) {
        // Cylindrical stalk rising from soil bed to each flower receptacle
        const v = subSlIdx / stalkCount;
        const center = getStemCenter(v);
        const stalkRadius = 0.20 - v * 0.045;
        const theta = subSlIdx * goldenAngle * 3.0;

        const sx = center.x + Math.cos(theta) * stalkRadius;
        const sz = center.z + Math.sin(theta) * stalkRadius;

        sunflowerPositions[i3] = sx;
        sunflowerPositions[i3 + 1] = center.y;
        sunflowerPositions[i3 + 2] = sz;

        dummy.position.set(sx, center.y, sz);
        dummy.lookAt(sx * 2.0 - center.x, center.y, sz * 2.0 - center.z);
        dummy.rotateZ(Math.PI * 0.5 + (s1 - 0.5) * 0.18);

        sunflowerRotations[i3] = dummy.rotation.x;
        sunflowerRotations[i3 + 1] = dummy.rotation.y;
        sunflowerRotations[i3 + 2] = dummy.rotation.z;

        const c = new THREE.Color().lerpColors(stemLeafPalette[0], stemLeafPalette[2], 0.35 + 0.65 * Math.abs(Math.sin(theta)));
        instanceColors[i3] = c.r;
        instanceColors[i3 + 1] = c.g;
        instanceColors[i3 + 2] = c.b;
      } else {
        // Broad heart-shaped sunflower leaves positioned low on each stalk
        const leafSubIdx = subSlIdx - stalkCount;
        const leafCfg = fl.leaves[leafSubIdx % fl.leaves.length];
        const side = leafCfg.side;
        const attach = getStemCenter(leafCfg.vAttach);

        const uLeaf = Math.pow(s1, 0.72);
        const wSide = (s2 - 0.5) * 2.0;

        const cordateWidth = Math.sin(Math.pow(uLeaf, 0.56) * Math.PI) * (1.36 - uLeaf * 0.32);
        const serration = 1.0 + 0.065 * Math.sin(uLeaf * 38.0);
        const localAlong = uLeaf * leafCfg.span;
        const localAcross = wSide * cordateWidth * 1.05 * serration;

        const archY = Math.sin(uLeaf * Math.PI * 0.70) * 0.58 - Math.pow(uLeaf, 2.15) * 0.72;
        const midribCup = Math.abs(wSide) * 0.20;
        const twistZ = localAcross * 0.85 + Math.sin(uLeaf * 4.0) * 0.14;

        const lx = attach.x + side * (0.14 + localAlong);
        const ly = attach.y + archY + midribCup;
        const lz = attach.z + 0.12 + twistZ;

        sunflowerPositions[i3] = lx;
        sunflowerPositions[i3 + 1] = ly;
        sunflowerPositions[i3 + 2] = lz;

        dummy.position.set(lx, ly, lz);
        dummy.lookAt(lx, ly + 2.5, lz + 0.95);
        dummy.rotateZ(side * (0.28 - uLeaf * 0.45));

        sunflowerRotations[i3] = dummy.rotation.x;
        sunflowerRotations[i3 + 1] = dummy.rotation.y;
        sunflowerRotations[i3 + 2] = dummy.rotation.z;

        const veinFactor = 1.0 - Math.min(1.0, Math.abs(wSide) * 2.4);
        const c = new THREE.Color().lerpColors(stemLeafPalette[1], stemLeafPalette[3], veinFactor * 0.65 + uLeaf * 0.25);
        if (Math.abs(wSide) > 0.85) {
          c.lerp(stemLeafPalette[4], 0.35);
        }
        instanceColors[i3] = c.r;
        instanceColors[i3 + 1] = c.g;
        instanceColors[i3 + 2] = c.b;
      }
    } else if (i < potEnd) {
      // D. TERRACOTTA FLOWERPOT & POTTING SOIL BED
      const potIdx = i - stemLeafEnd;
      const soilCount = Math.floor(potCount * 0.18);

      if (potIdx < soilCount) {
        // Dark potting soil disc inside the pot rim
        const uSoil = potIdx / soilCount;
        const rSoil = Math.sqrt(uSoil) * 1.16;
        const thetaSoil = potIdx * goldenAngle;

        const sx = Math.cos(thetaSoil) * rSoil;
        const sy = potTopY - 0.04 + (s1 - 0.5) * 0.05;
        const sz = Math.sin(thetaSoil) * rSoil;

        sunflowerPositions[i3] = sx;
        sunflowerPositions[i3 + 1] = sy;
        sunflowerPositions[i3 + 2] = sz;

        sunflowerRotations[i3] = Math.PI * 0.5 + (s2 - 0.5) * 0.25;
        sunflowerRotations[i3 + 1] = thetaSoil;
        sunflowerRotations[i3 + 2] = (s3 - 0.5) * 0.25;

        const c = soilColor.clone().offsetHSL(0, 0, (s1 - 0.5) * 0.04);
        instanceColors[i3] = c.r;
        instanceColors[i3 + 1] = c.g;
        instanceColors[i3 + 2] = c.b;
      } else {
        // Tapered terracotta pot wall with rolled upper collar rim
        const wallIdx = potIdx - soilCount;
        const wallTotal = potCount - soilCount;
        const hNorm = wallIdx / wallTotal; // 0 (bottom) -> 1 (top rim)
        const theta = wallIdx * goldenAngle * 2.0;

        const isRim = hNorm > 0.84;
        const baseRadius = 0.88 + hNorm * 0.36;
        const rimBulge = isRim ? 0.11 * Math.sin(((hNorm - 0.84) / 0.16) * Math.PI) : 0.0;
        const rPot = baseRadius + rimBulge;

        const px = Math.cos(theta) * rPot;
        const py = potBottomY + hNorm * (potTopY - potBottomY);
        const pz = Math.sin(theta) * rPot;

        sunflowerPositions[i3] = px;
        sunflowerPositions[i3 + 1] = py;
        sunflowerPositions[i3 + 2] = pz;

        dummy.position.set(px, py, pz);
        dummy.lookAt(px * 2.0, py, pz * 2.0);
        dummy.rotateZ((s1 - 0.5) * 0.08);

        sunflowerRotations[i3] = dummy.rotation.x;
        sunflowerRotations[i3 + 1] = dummy.rotation.y;
        sunflowerRotations[i3 + 2] = dummy.rotation.z;

        const c = new THREE.Color();
        if (isRim) {
          c.lerpColors(potPalette[2], potPalette[3], 0.5 + 0.5 * Math.sin(theta));
        } else {
          c.lerpColors(potPalette[0], potPalette[2], hNorm * 0.75 + 0.25 * Math.cos(theta));
        }
        instanceColors[i3] = c.r;
        instanceColors[i3 + 1] = c.g;
        instanceColors[i3 + 2] = c.b;
      }
    } else {
      // E. AMBIENT FLOATING GOLDEN POLLEN MOTES
      const haloAngle = s1 * Math.PI * 2;
      const haloDist = 2.6 + s2 * 3.8;
      const hx = Math.cos(haloAngle) * haloDist;
      const hy = 0.2 + (s3 - 0.5) * 6.8;
      const hz = Math.sin(haloAngle) * haloDist * 0.85;

      sunflowerPositions[i3] = hx;
      sunflowerPositions[i3 + 1] = hy;
      sunflowerPositions[i3 + 2] = hz;

      sunflowerRotations[i3] = (s2 - 0.5) * 0.3;
      sunflowerRotations[i3 + 1] = (s1 - 0.5) * 0.6;
      sunflowerRotations[i3 + 2] = (s3 - 0.5) * 0.25;

      const c = new THREE.Color().lerpColors(petalPalette[2], petalPalette[4], s3);
      instanceColors[i3] = c.r;
      instanceColors[i3 + 1] = c.g;
      instanceColors[i3 + 2] = c.b;
    }
  }

  return {
    scatterPositions,
    sunflowerPositions,
    sunflowerRotations,
    scatterRotations,
    uvOffsets,
    instanceColors,
    randomSeeds
  };
}

// ============================================================================
// 4. CUSTOM GLSL SHADERS FOR GPU PARTICLE MORPH & BREEZE SWAY
// ============================================================================
const VERTEX_SHADER = /* glsl */ `
  uniform float uProgress;
  uniform float uTime;
  uniform vec2 uCellScale;

  attribute vec3 aScatterPos;
  attribute vec3 aTargetPos;
  attribute vec3 aScatterRot;
  attribute vec3 aTargetRot;
  attribute vec2 aUvOffset;
  attribute vec3 aColor;
  attribute vec3 aSeed;

  varying vec2 vUv;
  varying vec3 vColor;
  varying float vAlpha;

  mat3 rotationMatrixEuler(vec3 r) {
    float cx = cos(r.x), sx = sin(r.x);
    float cy = cos(r.y), sy = sin(r.y);
    float cz = cos(r.z), sz = sin(r.z);

    mat3 rx = mat3(
      1.0, 0.0, 0.0,
      0.0, cx, -sx,
      0.0, sx,  cx
    );
    mat3 ry = mat3(
      cy,  0.0, sy,
      0.0, 1.0, 0.0,
      -sy, 0.0, cy
    );
    mat3 rz = mat3(
      cz, -sz, 0.0,
      sz,  cz, 0.0,
      0.0, 0.0, 1.0
    );
    return rz * ry * rx;
  }

  void main() {
    vUv = aUvOffset + uv * uCellScale;
    vColor = aColor;

    // Staggered per-particle arrival so seeds, stem, leaves, and petals assemble organically
    float delay = aSeed.x * 0.24;
    float localP = clamp((uProgress - delay) / (1.0 - 0.24), 0.0, 1.0);
    float ease = localP * localP * (3.0 - 2.0 * localP);

    // Subtle swirl vortex during mid-flight transition
    float arc = sin(ease * 3.14159265);
    vec3 midSwirl = vec3(
      cos(aSeed.y * 6.2831 + uTime * 0.8) * 1.4 * arc,
      sin(aSeed.z * 6.2831 + uTime * 0.6) * 1.1 * arc,
      sin(aSeed.x * 6.2831) * 1.4 * arc
    );

    // Gentle floating pollen drift when scattered
    vec3 cloudDrift = vec3(
      sin(uTime * 0.55 + aSeed.x * 12.0) * 0.35,
      cos(uTime * 0.45 + aSeed.y * 10.0) * 0.35,
      sin(uTime * 0.50 + aSeed.z * 14.0) * 0.35
    ) * (1.0 - ease);

    // Subtle warm summer breeze swaying the flower head, upper stem, and leaves
    float heightFactor = clamp((aTargetPos.y + 2.45) / 5.5, 0.0, 1.0);
    vec3 windSway = vec3(
      sin(uTime * 1.45 + aTargetPos.y * 0.45) * 0.14 * heightFactor,
      cos(uTime * 1.25 + aTargetPos.x * 0.4) * 0.05 * heightFactor,
      sin(uTime * 1.15 + aTargetPos.z * 0.5) * 0.08 * heightFactor
    ) * ease;

    vec3 worldCenter = mix(aScatterPos, aTargetPos, ease) + midSwirl + cloudDrift + windSway;
    vec3 euler = mix(aScatterRot, aTargetRot, ease);

    // Slightly scale up text tags once formed in the sunflower for crisp readability & solid coverage
    float scaleBoost = mix(0.95, 1.38, ease);
    vec3 transformed = rotationMatrixEuler(euler) * (position * scaleBoost) + worldCenter;

    vAlpha = mix(0.88, 1.0, ease);

    gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform sampler2D uAtlas;

  varying vec2 vUv;
  varying vec3 vColor;
  varying float vAlpha;

  void main() {
    vec4 texel = texture2D(uAtlas, vUv);
    if (texel.a < 0.18) discard;

    // Tint cleanly with the particle's botanical color and boost glyph luminance so every word tag is solid & opaque
    vec3 tinted = vColor * (0.65 + texel.r * 0.55);
    gl_FragColor = vec4(tinted, 1.0 * vAlpha);
  }
`;

// ============================================================================
// 5. MAIN REACT APPLICATION & VANILLA THREE.JS VIEWPORT
// ============================================================================
export default function App() {
  const mountRef = useRef(null);

  // Playback & interaction states
  const [isAssembled, setIsAssembled] = useState(true);
  const [morphSpeed, setMorphSpeed] = useState(1.0);
  const [autoOrbit, setAutoOrbit] = useState(true);
  const [editorSweepTrigger, setEditorSweepTrigger] = useState(0);
  const [replayTrigger, setReplayTrigger] = useState(0);
  const [showHud, setShowHud] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLang, setSelectedLang] = useState(TRANSLATIONS_117[1]); // Nepali default highlight

  // Live counters (updated smoothly without React re-render thrashing)
  const [sentenceCount, setSentenceCount] = useState(0);
  const [languageCount, setLanguageCount] = useState(0);
  const [morphPhaseLabel, setMorphPhaseLabel] = useState('assembling');

  // Refs synced to animation loop
  const stateRef = useRef({
    isAssembled: true,
    morphSpeed: 1.0,
    autoOrbit: true,
    progress: 0,
    sweepTime: 0,
    isSweeping: false
  });

  useEffect(() => {
    stateRef.current.isAssembled = isAssembled;
  }, [isAssembled]);

  useEffect(() => {
    stateRef.current.morphSpeed = morphSpeed;
  }, [morphSpeed]);

  useEffect(() => {
    stateRef.current.autoOrbit = autoOrbit;
  }, [autoOrbit]);

  const handleReplay = useCallback(() => {
    stateRef.current.progress = 0;
    stateRef.current.isAssembled = true;
    setIsAssembled(true);
    setReplayTrigger((n) => n + 1);
  }, []);

  const handleToggleBloom = useCallback(() => {
    setIsAssembled((prev) => !prev);
  }, []);

  const handleEditorSweep = useCallback(() => {
    stateRef.current.progress = 0;
    stateRef.current.isAssembled = true;
    stateRef.current.isSweeping = true;
    stateRef.current.sweepTime = 0;
    setIsAssembled(true);
    setEditorSweepTrigger((n) => n + 1);
  }, []);

  const filteredLanguages = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return TRANSLATIONS_117;
    return TRANSLATIONS_117.filter(
      (item) =>
        item.lang.toLowerCase().includes(q) ||
        item.text.toLowerCase().includes(q)
    );
  }, [searchTerm]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene, Camera & Renderer
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#0c0906');
    scene.fog = new THREE.FogExp2('#0c0906', 0.032);

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 120);
    camera.position.set(0, -0.15, 11.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(renderer.domElement);

    // Build Multilingual Texture Atlas & InstancedBufferGeometry
    const { texture, cols, rows } = createMultilingualAtlas();
    const {
      scatterPositions,
      sunflowerPositions,
      sunflowerRotations,
      scatterRotations,
      uvOffsets,
      instanceColors,
      randomSeeds
    } = buildSunflowerTargets(TOTAL_PARTICLES, TOTAL_LANGUAGES, cols, rows);

    const basePlane = new THREE.PlaneGeometry(0.54, 0.135);
    const instancedGeo = new THREE.InstancedBufferGeometry();
    instancedGeo.index = basePlane.index;
    instancedGeo.attributes.position = basePlane.attributes.position;
    instancedGeo.attributes.uv = basePlane.attributes.uv;
    instancedGeo.instanceCount = TOTAL_PARTICLES;

    instancedGeo.setAttribute('aScatterPos', new THREE.InstancedBufferAttribute(scatterPositions, 3));
    instancedGeo.setAttribute('aTargetPos', new THREE.InstancedBufferAttribute(sunflowerPositions, 3));
    instancedGeo.setAttribute('aScatterRot', new THREE.InstancedBufferAttribute(scatterRotations, 3));
    instancedGeo.setAttribute('aTargetRot', new THREE.InstancedBufferAttribute(sunflowerRotations, 3));
    instancedGeo.setAttribute('aUvOffset', new THREE.InstancedBufferAttribute(uvOffsets, 2));
    instancedGeo.setAttribute('aColor', new THREE.InstancedBufferAttribute(instanceColors, 3));
    instancedGeo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(randomSeeds, 3));

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uProgress: { value: 0 },
        uTime: { value: 0 },
        uAtlas: { value: texture },
        uCellScale: { value: new THREE.Vector2(1 / cols, 1 / rows) }
      },
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      transparent: false,
      depthWrite: true,
      depthTest: true,
      side: THREE.DoubleSide
    });

    const sunflowerGroup = new THREE.Group();
    const particleMesh = new THREE.Mesh(instancedGeo, material);
    particleMesh.frustumCulled = false;
    sunflowerGroup.add(particleMesh);
    scene.add(sunflowerGroup);

    // Subtle warm golden-hour radial backlight glow behind the sunflower
    const glowCanvas = document.createElement('canvas');
    glowCanvas.width = 256;
    glowCanvas.height = 256;
    const gCtx = glowCanvas.getContext('2d');
    const grad = gCtx.createRadialGradient(128, 128, 8, 128, 128, 128);
    grad.addColorStop(0, 'rgba(251, 191, 36, 0.24)');
    grad.addColorStop(0.45, 'rgba(217, 119, 6, 0.08)');
    grad.addColorStop(1, 'rgba(12, 9, 6, 0)');
    gCtx.fillStyle = grad;
    gCtx.fillRect(0, 0, 256, 256);

    const glowTex = new THREE.CanvasTexture(glowCanvas);
    const glowSprite = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTex,
        transparent: true,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    );
    glowSprite.position.set(0, 1.85, -1.2);
    glowSprite.scale.set(11, 11, 1);
    scene.add(glowSprite);

    // Interactive Orbit, Zoom & Pan Controls (Mouse + Touch)
    const orbit = {
      theta: 0,
      phi: Math.PI * 0.5,
      radius: 11.4,
      target: new THREE.Vector3(0, -0.35, 0),
      isDragging: false,
      isPanning: false,
      prevX: 0,
      prevY: 0,
      pinchDist: 0
    };

    const domEl = renderer.domElement;

    const onPointerDown = (e) => {
      stateRef.current.isSweeping = false;
      if (e.button === 2 || e.shiftKey) {
        orbit.isPanning = true;
      } else {
        orbit.isDragging = true;
      }
      orbit.prevX = e.clientX;
      orbit.prevY = e.clientY;
    };

    const onPointerMove = (e) => {
      if (!orbit.isDragging && !orbit.isPanning) return;
      const dx = e.clientX - orbit.prevX;
      const dy = e.clientY - orbit.prevY;
      orbit.prevX = e.clientX;
      orbit.prevY = e.clientY;

      if (orbit.isPanning) {
        orbit.target.x -= dx * 0.01;
        orbit.target.y += dy * 0.01;
      } else {
        orbit.theta -= dx * 0.0065;
        orbit.phi = THREE.MathUtils.clamp(orbit.phi - dy * 0.0065, 0.25, Math.PI - 0.25);
      }
    };

    const onPointerUp = () => {
      orbit.isDragging = false;
      orbit.isPanning = false;
    };

    const onWheel = (e) => {
      e.preventDefault();
      stateRef.current.isSweeping = false;
      orbit.radius = THREE.MathUtils.clamp(orbit.radius + e.deltaY * 0.008, 4.2, 24.0);
    };

    const onContextMenu = (e) => e.preventDefault();

    const onTouchStart = (e) => {
      stateRef.current.isSweeping = false;
      if (e.touches.length === 1) {
        orbit.isDragging = true;
        orbit.prevX = e.touches[0].clientX;
        orbit.prevY = e.touches[0].clientY;
      } else if (e.touches.length === 2) {
        orbit.isDragging = false;
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        orbit.pinchDist = Math.hypot(dx, dy);
      }
    };

    const onTouchMove = (e) => {
      if (e.touches.length === 1 && orbit.isDragging) {
        const dx = e.touches[0].clientX - orbit.prevX;
        const dy = e.touches[0].clientY - orbit.prevY;
        orbit.prevX = e.touches[0].clientX;
        orbit.prevY = e.touches[0].clientY;
        orbit.theta -= dx * 0.007;
        orbit.phi = THREE.MathUtils.clamp(orbit.phi - dy * 0.007, 0.25, Math.PI - 0.25);
      } else if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy);
        if (orbit.pinchDist > 0) {
          const delta = orbit.pinchDist - dist;
          orbit.radius = THREE.MathUtils.clamp(orbit.radius + delta * 0.03, 4.2, 24.0);
        }
        orbit.pinchDist = dist;
      }
    };

    const onTouchEnd = () => {
      orbit.isDragging = false;
      orbit.pinchDist = 0;
    };

    domEl.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    domEl.addEventListener('wheel', onWheel, { passive: false });
    domEl.addEventListener('contextmenu', onContextMenu);
    domEl.addEventListener('touchstart', onTouchStart, { passive: true });
    domEl.addEventListener('touchmove', onTouchMove, { passive: true });
    domEl.addEventListener('touchend', onTouchEnd);

    // Resize Observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Animation Loop
    let frameId;
    let lastTime = performance.now();
    let lastHudUpdate = 0;

    const animate = (now) => {
      frameId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      material.uniforms.uTime.value += dt;

      // Update morph progress
      const targetP = stateRef.current.isAssembled ? 1.0 : 0.0;
      const step = dt * 0.24 * stateRef.current.morphSpeed;
      if (stateRef.current.progress < targetP) {
        stateRef.current.progress = Math.min(targetP, stateRef.current.progress + step);
      } else if (stateRef.current.progress > targetP) {
        stateRef.current.progress = Math.max(targetP, stateRef.current.progress - step);
      }
      material.uniforms.uProgress.value = stateRef.current.progress;

      // Camera Choreography: "Code Editor Intro" sweep or interactive orbit
      if (stateRef.current.isSweeping) {
        stateRef.current.sweepTime += dt * stateRef.current.morphSpeed;
        const st = Math.min(1, stateRef.current.sweepTime / 4.2);
        const easeSweep = st * st * (3 - 2 * st);

        orbit.theta = THREE.MathUtils.lerp(-0.95, 0.0, easeSweep);
        orbit.phi = THREE.MathUtils.lerp(1.22, Math.PI * 0.5, easeSweep);
        orbit.radius = THREE.MathUtils.lerp(16.8, 11.4, easeSweep);
        orbit.target.set(
          THREE.MathUtils.lerp(-2.2, 0, easeSweep),
          THREE.MathUtils.lerp(1.4, -0.35, easeSweep),
          0
        );

        if (st >= 1) {
          stateRef.current.isSweeping = false;
        }
      } else if (stateRef.current.autoOrbit && !orbit.isDragging && !orbit.isPanning) {
        orbit.theta += dt * 0.22;
      }

      const sinPhi = Math.sin(orbit.phi);
      camera.position.x = orbit.target.x + orbit.radius * sinPhi * Math.sin(orbit.theta);
      camera.position.y = orbit.target.y + orbit.radius * Math.cos(orbit.phi);
      camera.position.z = orbit.target.z + orbit.radius * sinPhi * Math.cos(orbit.theta);
      camera.lookAt(orbit.target);

      // Throttled live HUD counter updates (~12 fps)
      if (now - lastHudUpdate > 80) {
        lastHudUpdate = now;
        const p = stateRef.current.progress;
        setSentenceCount(Math.round(p * TOTAL_PARTICLES));
        setLanguageCount(Math.round(p * TOTAL_LANGUAGES));

        if (p >= 0.995) {
          setMorphPhaseLabel('bloomed');
        } else if (stateRef.current.isAssembled) {
          setMorphPhaseLabel('assembling');
        } else {
          setMorphPhaseLabel('scattered');
        }
      }

      renderer.render(scene, camera);
    };

    frameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener('resize', handleResize);
      domEl.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      domEl.removeEventListener('wheel', onWheel);
      domEl.removeEventListener('contextmenu', onContextMenu);
      domEl.removeEventListener('touchstart', onTouchStart);
      domEl.removeEventListener('touchmove', onTouchMove);
      domEl.removeEventListener('touchend', onTouchEnd);

      basePlane.dispose();
      instancedGeo.dispose();
      material.dispose();
      texture.dispose();
      glowTex.dispose();
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, [replayTrigger, editorSweepTrigger]);

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#0c0906] text-stone-200 select-none font-mono">
      {/* Full-Viewport 3D WebGL Canvas */}
      <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

      {/* Top-Right Minimal HUD Toggle */}
      <button
        onClick={() => setShowHud((v) => !v)}
        className="fixed top-5 right-5 z-30 px-2.5 py-1 text-xs text-stone-400 hover:text-stone-100 bg-stone-950/70 border border-stone-800 rounded transition cursor-pointer"
      >
        {showHud ? 'hide ui' : 'show ui'}
      </button>

      {showHud && (
        <>
          {/* Top-Left Minimal Counter Telemetry */}
          <div className="fixed top-5 left-5 z-20 space-y-1 text-xs text-stone-400 bg-stone-950/70 border border-stone-800/90 px-3.5 py-3 rounded">
            <div className="text-stone-300 tracking-wide">
              sunflower.3d <span className="text-stone-500">[{morphPhaseLabel}]</span>
            </div>

            <div className="pt-1 flex items-center justify-between gap-6">
              <span className="text-stone-500">sentences</span>
              <span className="text-stone-200">
                {sentenceCount.toLocaleString()} / {TOTAL_PARTICLES.toLocaleString()}
              </span>
            </div>

            <div className="flex items-center justify-between gap-6">
              <span className="text-stone-500">languages</span>
              <span className="text-stone-200">
                {languageCount} / {TOTAL_LANGUAGES}
              </span>
            </div>

            <div className="pt-1.5 mt-1.5 border-t border-stone-800/80 flex items-center justify-between gap-4">
              <span className="text-stone-500 truncate">{selectedLang.lang.toLowerCase()}</span>
              <span className="text-amber-200/90 font-sans truncate">{selectedLang.text}</span>
            </div>
          </div>

          {/* Bottom-Right Minimal Language Index */}
          <div className="hidden md:flex flex-col fixed bottom-16 right-5 z-20 w-60 max-h-56 p-3 rounded bg-stone-950/75 border border-stone-800/90 text-xs">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="filter 117 languages..."
              className="w-full px-2 py-1 mb-2 rounded bg-stone-900/90 border border-stone-800 text-xs text-stone-200 placeholder-stone-600 focus:outline-none focus:border-stone-600"
            />
            <div className="overflow-y-auto space-y-0.5 pr-1">
              {filteredLanguages.map((item) => (
                <button
                  key={item.lang}
                  onClick={() => setSelectedLang(item)}
                  className={`w-full text-left px-1.5 py-1 rounded flex items-center justify-between gap-2 transition cursor-pointer ${
                    selectedLang.lang === item.lang
                      ? 'bg-stone-800 text-amber-200'
                      : 'hover:bg-stone-900 text-stone-400'
                  }`}
                >
                  <span className="truncate text-stone-500">{item.lang.toLowerCase()}</span>
                  <span className="truncate font-sans text-right">{item.text}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Bottom-Left / Center Minimal Controls */}
          <div className="fixed bottom-5 left-5 z-20 flex flex-wrap items-center gap-1.5 text-xs">
            <button
              onClick={handleReplay}
              className="px-3 py-1.5 rounded bg-stone-900/85 hover:bg-stone-800 border border-stone-700/80 text-stone-200 transition cursor-pointer"
            >
              replay
            </button>

            <button
              onClick={handleToggleBloom}
              className="px-3 py-1.5 rounded bg-stone-900/85 hover:bg-stone-800 border border-stone-700/80 text-stone-200 transition cursor-pointer"
            >
              {isAssembled ? 'scatter' : 'bloom'}
            </button>

            <button
              onClick={handleEditorSweep}
              className="px-3 py-1.5 rounded bg-stone-900/85 hover:bg-stone-800 border border-stone-700/80 text-stone-200 transition cursor-pointer"
            >
              camera sweep
            </button>

            <button
              onClick={() => setAutoOrbit((o) => !o)}
              className={`px-3 py-1.5 rounded border transition cursor-pointer ${
                autoOrbit
                  ? 'bg-stone-800 border-stone-600 text-stone-100'
                  : 'bg-stone-950/75 border-stone-800 text-stone-500 hover:text-stone-300'
              }`}
            >
              orbit: {autoOrbit ? 'on' : 'off'}
            </button>

            <div className="flex items-center gap-2 px-2.5 py-1.5 rounded bg-stone-950/75 border border-stone-800 text-stone-400">
              <span>speed</span>
              <input
                type="range"
                min="0.4"
                max="2.5"
                step="0.1"
                value={morphSpeed}
                onChange={(e) => setMorphSpeed(parseFloat(e.target.value))}
                className="w-14 accent-stone-400 cursor-pointer"
              />
            </div>
          </div>
        </>
      )}
    </div>
  );
}