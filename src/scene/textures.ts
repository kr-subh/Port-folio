import * as THREE from 'three';

/**
 * Creates high-resolution canvas textures for the 3D letterpress paper,
 * printed cobalt ink sheet, and project posters.
 */

export function createPaperTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 2048;
  const ctx = canvas.getContext('2d')!;

  // Warm uncoated paper base
  ctx.fillStyle = '#F5F2E8';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle organic paper grain
  const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const noise = (Math.random() - 0.5) * 12;
    data[i] = Math.min(255, Math.max(0, data[i] + noise));
    data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise - 1));
    data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise - 3));
  }
  ctx.putImageData(imgData, 0, 0);

  // Faint press registration lines along edges
  ctx.strokeStyle = 'rgba(197, 154, 68, 0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(30, 30, canvas.width - 60, canvas.height - 60);

  ctx.strokeStyle = 'rgba(30, 33, 39, 0.15)';
  ctx.lineWidth = 1;
  ctx.setLineDash([8, 8]);
  ctx.strokeRect(45, 45, canvas.width - 90, canvas.height - 90);
  ctx.setLineDash([]);

  // Printer corner marks
  const markSize = 25;
  const corners = [
    [30, 30],
    [canvas.width - 30, 30],
    [30, canvas.height - 30],
    [canvas.width - 30, canvas.height - 30]
  ];
  ctx.strokeStyle = 'rgba(11, 60, 155, 0.3)';
  ctx.lineWidth = 1.5;
  corners.forEach(([cx, cy]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, markSize / 2, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx - markSize, cy);
    ctx.lineTo(cx + markSize, cy);
    ctx.moveTo(cx, cy - markSize);
    ctx.lineTo(cx, cy + markSize);
    ctx.stroke();
  });

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.generateMipmaps = true;
  texture.anisotropy = 16;
  return texture;
}

export function createInkedSheetTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 2048;
  const ctx = canvas.getContext('2d')!;

  // Transparent background so only the printed cobalt ink appears
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const cobaltColor = '#0B3C9B';
  const deepCobalt = '#07266E';

  // Master Border Filigree
  ctx.strokeStyle = cobaltColor;
  ctx.lineWidth = 6;
  ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80);

  ctx.lineWidth = 2;
  ctx.strokeRect(52, 52, canvas.width - 104, canvas.height - 104);

  // Top Title Plate
  ctx.fillStyle = cobaltColor;
  ctx.textAlign = 'center';
  ctx.font = '900 32px "Cinzel Decorative", Georgia, serif';
  ctx.fillText('MOTION PRESS SPECIMEN SHEET', canvas.width / 2, 100);

  ctx.font = '600 16px "Space Grotesk", sans-serif';
  ctx.fillStyle = deepCobalt;
  ctx.fillText('SAIF ULLAH JAFRI  •  FULL-STACK DEVELOPER  •  FOUNDRY EDITION', canvas.width / 2, 130);

  ctx.beginPath();
  ctx.moveTo(120, 150);
  ctx.lineTo(canvas.width - 120, 150);
  ctx.lineWidth = 2;
  ctx.stroke();

  // 5 Distinct Skill Plates arranged down the sheet
  // As the paper moves under the roller, these reveal sequentially!
  const skillsData = [
    {
      title: '01. JAVASCRIPT',
      subtitle: 'CORE RUNTIMES & ECMASCRIPT SPECIFICATION',
      badge: 'LANGUAGE CORE',
      meta: 'V8 Engine • Asynchronous Event Loop • Closures • TypeScript'
    },
    {
      title: '02. REACT',
      subtitle: 'REACTIVE CLIENT ARCHITECTURE & R3F',
      badge: 'FRONTEND STACK',
      meta: 'Concurrent Hooks • Context State • Virtual DOM • 3D WebGL'
    },
    {
      title: '03. NODE.JS',
      subtitle: 'HIGH-CONCURRENCY SERVER RUNTIME',
      badge: 'BACKEND SERVICES',
      meta: 'Non-Blocking I/O • Event Streams • Worker Clusters • Microservices'
    },
    {
      title: '04. EXPRESS.JS',
      subtitle: 'ROBUST RESTFUL API ROUTING & MIDDLEWARE',
      badge: 'API FRAMEWORK',
      meta: 'Middleware Pipeline • JWT Auth • Payload Sanitization • CORS'
    },
    {
      title: '05. MONGODB',
      subtitle: 'DISTRIBUTED DOCUMENT DATA LAYER',
      badge: 'DATABASE ARCHITECTURE',
      meta: 'Aggregation Pipelines • ACID Transactions • Replica Sets • Mongoose'
    }
  ];

  const startY = 220;
  const blockHeight = 310;

  skillsData.forEach((skill, idx) => {
    const y = startY + idx * blockHeight;

    // Card frame
    ctx.strokeStyle = 'rgba(11, 60, 155, 0.4)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(70, y, canvas.width - 140, blockHeight - 40);

    // Badge ribbon
    ctx.fillStyle = cobaltColor;
    ctx.fillRect(85, y + 15, 160, 26);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 12px "Space Grotesk", sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(skill.badge, 95, y + 33);

    // Title in bold letterpress woodtype style
    ctx.fillStyle = cobaltColor;
    ctx.font = '900 48px "Playfair Display", Georgia, serif';
    ctx.fillText(skill.title, 85, y + 90);

    // Subtitle
    ctx.fillStyle = deepCobalt;
    ctx.font = '600 18px "Space Grotesk", sans-serif';
    ctx.fillText(skill.subtitle, 85, y + 125);

    // Decorative divider line
    ctx.beginPath();
    ctx.moveTo(85, y + 150);
    ctx.lineTo(canvas.width - 85, y + 150);
    ctx.strokeStyle = 'rgba(11, 60, 155, 0.2)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Metadata details
    ctx.fillStyle = '#07266E';
    ctx.font = '500 16px "JetBrains Mono", monospace';
    ctx.fillText(`SPECIFICATION: ${skill.meta}`, 85, y + 195);

    // Letterpress imprint mark
    ctx.textAlign = 'right';
    ctx.font = 'italic 14px "Playfair Display", serif';
    ctx.fillStyle = 'rgba(11, 60, 155, 0.6)';
    ctx.fillText('HOT COBALT IMPRESSION • 300 GSM', canvas.width - 85, y + 240);
  });

  // Bottom footer stamp
  ctx.textAlign = 'center';
  ctx.font = '700 14px "JetBrains Mono", monospace';
  ctx.fillStyle = cobaltColor;
  ctx.fillText('• MOTION PRESS VERIFIED SPECIMEN — ALL PASSES TESTED •', canvas.width / 2, canvas.height - 60);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.generateMipmaps = true;
  texture.anisotropy = 16;
  return texture;
}

export function createPosterTexture(
  title: string,
  category: string,
  tagline: string,
  badge: string,
  stack: string[],
  metrics: string,
  accentIsCobalt: boolean
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1448; // Standard DIN A poster aspect ratio (approx 1:1.414)
  const ctx = canvas.getContext('2d')!;

  const bg = accentIsCobalt ? '#08256E' : '#F6F3EB';
  const textPrimary = accentIsCobalt ? '#F6F3EB' : '#1E2127';
  const textAccent = accentIsCobalt ? '#C59A44' : '#0B3C9B';
  const borderCol = accentIsCobalt ? 'rgba(197, 154, 68, 0.6)' : 'rgba(11, 60, 155, 0.6)';

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Ornate double border
  ctx.strokeStyle = borderCol;
  ctx.lineWidth = 8;
  ctx.strokeRect(35, 35, canvas.width - 70, canvas.height - 70);

  ctx.lineWidth = 2;
  ctx.strokeRect(50, 50, canvas.width - 100, canvas.height - 100);

  // Corner fleurons / geometric accents
  const corners = [
    [50, 50],
    [canvas.width - 50, 50],
    [50, canvas.height - 50],
    [canvas.width - 50, canvas.height - 50]
  ];
  ctx.fillStyle = textAccent;
  corners.forEach(([cx, cy]) => {
    ctx.fillRect(cx - 8, cy - 8, 16, 16);
  });

  // Top Category Pill
  ctx.fillStyle = textAccent;
  ctx.textAlign = 'center';
  ctx.font = '700 16px "JetBrains Mono", monospace';
  ctx.fillText(badge.toUpperCase(), canvas.width / 2, 110);

  ctx.fillStyle = textPrimary;
  ctx.font = '600 18px "Space Grotesk", sans-serif';
  ctx.fillText(category.toUpperCase(), canvas.width / 2, 150);

  // Decorative Rule
  ctx.strokeStyle = borderCol;
  ctx.beginPath();
  ctx.moveTo(100, 180);
  ctx.lineTo(canvas.width - 100, 180);
  ctx.stroke();

  // Huge Editorial Title
  ctx.fillStyle = textPrimary;
  ctx.font = '900 64px "Playfair Display", Georgia, serif';
  
  // Wrap title if needed
  if (title.length > 15) {
    const words = title.split(' ');
    const half = Math.ceil(words.length / 2);
    const line1 = words.slice(0, half).join(' ');
    const line2 = words.slice(half).join(' ');
    ctx.fillText(line1, canvas.width / 2, 280);
    ctx.fillText(line2, canvas.width / 2, 350);
  } else {
    ctx.fillText(title, canvas.width / 2, 310);
  }

  // Tagline
  ctx.fillStyle = textAccent;
  ctx.font = 'italic 600 24px "Playfair Display", Georgia, serif';
  ctx.fillText(`“${tagline}”`, canvas.width / 2, 430);

  // Center Graphic Motif: Algorithmic / Architectural Plate
  ctx.strokeStyle = borderCol;
  ctx.lineWidth = 2;
  ctx.strokeRect(100, 480, canvas.width - 200, 360);

  // Abstract grid lines inside motif
  ctx.strokeStyle = accentIsCobalt ? 'rgba(255, 255, 255, 0.15)' : 'rgba(11, 60, 155, 0.12)';
  for (let x = 140; x < canvas.width - 100; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 480);
    ctx.lineTo(x, 840);
    ctx.stroke();
  }
  for (let y = 520; y < 840; y += 40) {
    ctx.beginPath();
    ctx.moveTo(100, y);
    ctx.lineTo(canvas.width - 100, y);
    ctx.stroke();
  }

  // Central Stamp
  ctx.fillStyle = textPrimary;
  ctx.font = '800 28px "Cinzel Decorative", Georgia, serif';
  ctx.fillText('ENGINEERING SPECIFICATION', canvas.width / 2, 640);
  ctx.font = '600 20px "JetBrains Mono", monospace';
  ctx.fillStyle = textAccent;
  ctx.fillText(metrics, canvas.width / 2, 690);

  // Tech Stack Pills at the bottom
  ctx.fillStyle = textPrimary;
  ctx.font = '700 18px "Space Grotesk", sans-serif';
  ctx.fillText('PRODUCTION ARCHITECTURE STACK:', canvas.width / 2, 920);

  const stackStr = stack.join('  •  ');
  ctx.font = '600 18px "JetBrains Mono", monospace';
  ctx.fillStyle = textAccent;
  ctx.fillText(stackStr, canvas.width / 2, 960);

  // Interactive Call to action at base of poster
  ctx.fillStyle = accentIsCobalt ? '#C59A44' : '#0B3C9B';
  ctx.fillRect(canvas.width / 2 - 200, 1080, 400, 70);
  ctx.fillStyle = accentIsCobalt ? '#1E2127' : '#FFFFFF';
  ctx.font = '800 22px "Space Grotesk", sans-serif';
  ctx.fillText('CLICK TO OPEN CASE STUDY', canvas.width / 2, 1124);

  // Base Signature
  ctx.fillStyle = textPrimary;
  ctx.font = 'italic 16px "Playfair Display", Georgia, serif';
  ctx.fillText('Motion Press Foundry  •  Saif Ullah Jafri Collection  •  2024', canvas.width / 2, 1360);

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.generateMipmaps = true;
  texture.anisotropy = 16;
  return texture;
}
