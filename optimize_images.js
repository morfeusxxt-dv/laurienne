const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const assetsDir = path.join(__dirname, 'assets');

const imagesToOptimize = [
    // Procedures
    'cirurgia-intima-laser.png',
    'laser-co2-deka.png',
    'ginecologia-regenerativa.png',
    'harmonizacao-intima.png',
    'sexualidade-feminina.png',
    'implantes-inabsorviveis.png',
    'ginecologia-preventiva.png',
    'reposicao-hormonal.png',
    'reconstrucao-perineal.png',
    'prevencao.png',
    'preenchimento-vulvar.png',
    'bioestimuladores.png',
    'implantes-absorviveis.png',
    'laqueadura-miomectomia.png',
    'perineoplastia.png',
    'plastica-capuz-clitoris.png',
    'ninfoplastia-laser-convencional.png',
    'lase-intimo.png',
    'clareamento-intimo.png',

    // Resultados
    'resultados_img_17.png',
    'resultados_img_16.png',
    'resultados_bg.png'
];

async function optimize() {
    for (const imgName of imagesToOptimize) {
        const srcPath = path.join(assetsDir, imgName);
        if (!fs.existsSync(srcPath)) {
            console.log(`File not found: ${imgName}`);
            continue;
        }

        const ext = path.extname(imgName);
        const baseName = path.basename(imgName, ext);
        const destPath = path.join(assetsDir, `${baseName}.webp`);

        console.log(`Optimizing ${imgName} -> ${baseName}.webp...`);

        // Read metadata first
        const image = sharp(srcPath);
        const metadata = await image.metadata();

        let pipeline = sharp(srcPath);

        // Resize if too large
        if (imgName === 'resultados_bg.png') {
            // Background image can be slightly larger, e.g., 1400px wide
            if (metadata.width > 1400) {
                pipeline = pipeline.resize(1400);
            }
        } else {
            // Card and side photos: max width 600px is more than enough
            if (metadata.width > 600) {
                pipeline = pipeline.resize(600);
            }
        }

        // Convert to webp with 80% quality
        await pipeline
            .webp({ quality: 82 })
            .toFile(destPath);

        const srcSize = fs.statSync(srcPath).size;
        const destSize = fs.statSync(destPath).size;
        console.log(`Saved ${baseName}.webp - Size reduced from ${(srcSize/1024/1024).toFixed(2)} MB to ${(destSize/1024).toFixed(1)} KB (${Math.round((1 - destSize/srcSize)*100)}% reduction)`);
    }
    console.log('All images optimized to WebP!');
}

optimize().catch(console.error);
