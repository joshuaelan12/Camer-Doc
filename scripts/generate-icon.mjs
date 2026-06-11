import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const SIZE = 1024;

// CamerDoc icon: blue rounded square + white medical cross + stethoscope arc
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">
  <!-- Background -->
  <rect width="1024" height="1024" rx="220" ry="220" fill="#1a73e8"/>

  <!-- Stethoscope head (chest-piece) -->
  <circle cx="512" cy="620" r="110" fill="none" stroke="white" stroke-width="52"/>
  <circle cx="512" cy="620" r="48" fill="white"/>

  <!-- Stethoscope tube arc -->
  <path d="M310 480 Q210 480 210 360 Q210 240 330 240 Q380 240 380 290"
        fill="none" stroke="white" stroke-width="52" stroke-linecap="round"/>
  <path d="M714 480 Q814 480 814 360 Q814 240 694 240 Q644 240 644 290"
        fill="none" stroke="white" stroke-width="52" stroke-linecap="round"/>

  <!-- Tube from earpieces down to chest-piece -->
  <path d="M380 290 Q380 390 512 390 Q644 390 644 290"
        fill="none" stroke="white" stroke-width="52" stroke-linecap="round"/>
  <line x1="512" y1="390" x2="512" y2="510" stroke="white" stroke-width="52" stroke-linecap="round"/>

  <!-- Earpiece dots -->
  <circle cx="310" cy="480" r="30" fill="white"/>
  <circle cx="714" cy="480" r="30" fill="white"/>
</svg>`;

await sharp(Buffer.from(svg))
  .resize(SIZE, SIZE)
  .png()
  .toFile(join(ROOT, 'assets', 'icon-only.png'));

// Splash screen: blue fill, centered logo at 400px
const splashSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2732 2732" width="2732" height="2732">
  <rect width="2732" height="2732" fill="#1a73e8"/>
  <g transform="translate(1166,1166)">
    <!-- Same icon scaled to 400px within the splash -->
    <svg viewBox="0 0 1024 1024" width="400" height="400">
      <circle cx="512" cy="620" r="110" fill="none" stroke="white" stroke-width="52"/>
      <circle cx="512" cy="620" r="48" fill="white"/>
      <path d="M310 480 Q210 480 210 360 Q210 240 330 240 Q380 240 380 290"
            fill="none" stroke="white" stroke-width="52" stroke-linecap="round"/>
      <path d="M714 480 Q814 480 814 360 Q814 240 694 240 Q644 240 644 290"
            fill="none" stroke="white" stroke-width="52" stroke-linecap="round"/>
      <path d="M380 290 Q380 390 512 390 Q644 390 644 290"
            fill="none" stroke="white" stroke-width="52" stroke-linecap="round"/>
      <line x1="512" y1="390" x2="512" y2="510" stroke="white" stroke-width="52" stroke-linecap="round"/>
      <circle cx="310" cy="480" r="30" fill="white"/>
      <circle cx="714" cy="480" r="30" fill="white"/>
    </svg>
  </g>
  <!-- App name -->
  <text x="1366" y="1700" font-family="Arial, sans-serif" font-size="120" font-weight="bold"
        fill="white" text-anchor="middle" letter-spacing="4">CamerDoc</text>
</svg>`;

await sharp(Buffer.from(splashSvg))
  .resize(2732, 2732)
  .png()
  .toFile(join(ROOT, 'assets', 'splash.png'));

// Background for adaptive icon (solid blue)
await sharp({
  create: { width: 1024, height: 1024, channels: 3, background: { r: 26, g: 115, b: 232 } }
})
  .png()
  .toFile(join(ROOT, 'assets', 'icon-background.png'));

console.log('Generated: assets/icon-only.png, assets/icon-background.png, assets/splash.png');
