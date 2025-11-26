// Simple image optimization script using sharp
// Usage: node scripts/optimize-images.js <sourceDir> <outDir>
// Example: node scripts/optimize-images.js public/images public/images-optimized

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

async function optimizeImage(src, dest) {
  try {
    await sharp(src)
      .resize({ width: 1600 })
      .jpeg({ quality: 78 })
      .toFile(dest);
    console.log('Optimized', src, '->', dest);
  } catch (err) {
    console.error('Failed to optimize', src, err.message);
  }
}

async function walkAndOptimize(srcDir, outDir) {
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir, { recursive: true });
  const items = fs.readdirSync(srcDir);
  for (const it of items) {
    const full = path.join(srcDir, it);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      await walkAndOptimize(full, path.join(outDir, it));
    } else {
      const ext = path.extname(it).toLowerCase();
      if (['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) {
        const outFile = path.join(outDir, it.replace(/\.(png|jpg|jpeg|webp)$/i, '.jpg'));
        await optimizeImage(full, outFile);
      }
    }
  }
}

(async function(){
  const [,, srcDir, outDir] = process.argv;
  if (!srcDir || !outDir) {
    console.error('Usage: node scripts/optimize-images.js <sourceDir> <outDir>');
    process.exit(1);
  }
  await walkAndOptimize(srcDir, outDir);
})();
