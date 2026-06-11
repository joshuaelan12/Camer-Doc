import sharp from 'sharp';
import { mkdirSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const SRC  = join(ROOT, 'assets', 'icon-only.png');
const BG   = join(ROOT, 'assets', 'icon-background.png');
const SPL  = join(ROOT, 'assets', 'splash.png');

function ensure(dir) { mkdirSync(dir, { recursive: true }); }

async function write(src, dest, size, circle = false) {
  ensure(dirname(dest));
  let img = sharp(src).resize(size, size, { fit: 'contain', background: { r: 26, g: 115, b: 232, alpha: 1 } });
  if (circle) {
    const mask = Buffer.from(
      `<svg><circle cx="${size/2}" cy="${size/2}" r="${size/2}" fill="white"/></svg>`
    );
    img = img.composite([{ input: mask, blend: 'dest-in' }]);
  }
  await img.png().toFile(dest);
  console.log(`  ${dest.replace(ROOT, '.')} (${size}px)`);
}

// ─── Android ──────────────────────────────────────────────────────────────────
const ANDROID_RES = join(ROOT, 'android', 'app', 'src', 'main', 'res');

const androidDensities = [
  { dir: 'mipmap-mdpi',    size: 48  },
  { dir: 'mipmap-hdpi',    size: 72  },
  { dir: 'mipmap-xhdpi',   size: 96  },
  { dir: 'mipmap-xxhdpi',  size: 144 },
  { dir: 'mipmap-xxxhdpi', size: 192 },
];

console.log('\nAndroid launcher icons:');
for (const { dir, size } of androidDensities) {
  const base = join(ANDROID_RES, dir);
  await write(SRC, join(base, 'ic_launcher.png'),           size);
  await write(SRC, join(base, 'ic_launcher_round.png'),     size, true);
  await write(SRC, join(base, 'ic_launcher_foreground.png'), size);
  await write(BG,  join(base, 'ic_launcher_background.png'), size);
}

// Android splash (drawable)
console.log('\nAndroid splash:');
const drawableDir = join(ANDROID_RES, 'drawable');
ensure(drawableDir);
await sharp(SPL).resize(1080, 1920, { fit: 'cover' }).png().toFile(join(drawableDir, 'splash.png'));
console.log('  ./android/.../drawable/splash.png (1080x1920)');

// ─── iOS ──────────────────────────────────────────────────────────────────────
const IOS_ICONS = join(ROOT, 'ios', 'App', 'App', 'Assets.xcassets', 'AppIcon.appiconset');
ensure(IOS_ICONS);

const iosSizes = [
  { name: 'Icon-20@1x.png',   size: 20  },
  { name: 'Icon-20@2x.png',   size: 40  },
  { name: 'Icon-20@3x.png',   size: 60  },
  { name: 'Icon-29@1x.png',   size: 29  },
  { name: 'Icon-29@2x.png',   size: 58  },
  { name: 'Icon-29@3x.png',   size: 87  },
  { name: 'Icon-40@1x.png',   size: 40  },
  { name: 'Icon-40@2x.png',   size: 80  },
  { name: 'Icon-40@3x.png',   size: 120 },
  { name: 'Icon-60@2x.png',   size: 120 },
  { name: 'Icon-60@3x.png',   size: 180 },
  { name: 'Icon-76@1x.png',   size: 76  },
  { name: 'Icon-76@2x.png',   size: 152 },
  { name: 'Icon-83.5@2x.png', size: 167 },
  { name: 'Icon-1024.png',    size: 1024 },
];

console.log('\niOS icons:');
for (const { name, size } of iosSizes) {
  await write(SRC, join(IOS_ICONS, name), size);
}

// iOS Contents.json
import { writeFileSync } from 'fs';
const contents = {
  images: iosSizes.map(({ name, size }) => {
    const scale = name.includes('@3x') ? '3x' : name.includes('@2x') ? '2x' : '1x';
    const baseSize = `${Math.round(size / (scale === '3x' ? 3 : scale === '2x' ? 2 : 1))}x${Math.round(size / (scale === '3x' ? 3 : scale === '2x' ? 2 : 1))}`;
    return { filename: name, idiom: size >= 76 ? 'ipad' : 'iphone', scale, size: baseSize };
  }),
  info: { author: 'xcode', version: 1 },
};
writeFileSync(join(IOS_ICONS, 'Contents.json'), JSON.stringify(contents, null, 2));
console.log('  ./ios/.../AppIcon.appiconset/Contents.json');

// iOS Splash
const IOS_SPLASH = join(ROOT, 'ios', 'App', 'App', 'Assets.xcassets', 'Splash.imageset');
ensure(IOS_SPLASH);
await sharp(SPL).resize(2732, 2732, { fit: 'cover' }).png().toFile(join(IOS_SPLASH, 'splash.png'));
writeFileSync(join(IOS_SPLASH, 'Contents.json'), JSON.stringify({
  images: [{ filename: 'splash.png', idiom: 'universal', scale: '1x' }],
  info: { author: 'xcode', version: 1 },
}, null, 2));
console.log('  ./ios/.../Splash.imageset/splash.png (2732x2732)');

console.log('\nDone.');
