const fs = require('fs');
const path = require('path');

const figmaTreePath = path.join(__dirname, '../unavitta/figma_tree.json');
const assetsDir = path.join(__dirname, 'assets');

if (!fs.existsSync(assetsDir)) {
    fs.mkdirSync(assetsDir, { recursive: true });
}

async function run() {
    if (!fs.existsSync(figmaTreePath)) {
        console.error('figma_tree.json not found at ' + figmaTreePath);
        process.exit(1);
    }

    const d = require(figmaTreePath);
    const canvas = d.document.children.find(c => c.name === 'Laurienne');
    if (!canvas) {
        console.error('Canvas "Laurienne" not found in figma_tree.json');
        process.exit(1);
    }

    // Frames of interest
    const pages = [
        { name: 'Home', id: '100:1713', prefix: 'home' },
        { name: 'Sobre', id: '119:2505', prefix: 'sobre' },
        { name: 'Cirurgias', id: '135:1080', prefix: 'cirurgias' }
    ];

    console.log('Fetching image mappings from Figma API...');
    const figmaToken = 'figd_Qa5isn1k0gGKqdYYKHP2RojYNZ1AFaduKTfzquL_';
    const imagesRes = await fetch('https://api.figma.com/v1/files/AWCaEXHDfc2cabKIdcnAAs/images', {
        headers: { 'X-Figma-Token': figmaToken }
    });
    if (!imagesRes.ok) {
        throw new Error('Figma images API failed: ' + imagesRes.statusText);
    }
    const imagesData = await imagesRes.json();
    const imageRefToUrl = imagesData.meta.images;

    // Helper to traverse a node and collect imageRefs
    function collectImageRefs(node, refs = []) {
        if (node.fills) {
            node.fills.forEach(f => {
                if (f.type === 'IMAGE' && f.imageRef) {
                    if (!refs.includes(f.imageRef)) {
                        refs.push(f.imageRef);
                    }
                }
            });
        }
        if (node.children) {
            node.children.forEach(c => collectImageRefs(c, refs));
        }
        return refs;
    }

    const downloadedRefs = {}; // Keep track of what we downloaded

    for (const page of pages) {
        const pageNode = canvas.children.find(c => c.id === page.id);
        if (!pageNode) {
            console.log(`Page frame for "${page.name}" (ID ${page.id}) not found, skipping.`);
            continue;
        }

        const pageRefs = collectImageRefs(pageNode);
        console.log(`Found ${pageRefs.length} images in page "${page.name}".`);

        for (let i = 0; i < pageRefs.length; i++) {
            const ref = pageRefs[i];
            const url = imageRefToUrl[ref];
            if (!url) {
                console.log(`Warning: No URL found for imageRef "${ref}"`);
                continue;
            }

            const destName = `figma_lauriene_-_${page.prefix}_-_desktop_img_${i}.png`;
            const destPath = path.join(assetsDir, destName);

            // If we already downloaded this ref, copy/write it as well
            if (downloadedRefs[ref]) {
                fs.copyFileSync(downloadedRefs[ref], destPath);
                console.log(`Copied duplicate imageRef "${ref}" -> ${destName}`);
                continue;
            }

            console.log(`Downloading image ${i+1}/${pageRefs.length} for ${page.name}...`);
            const response = await fetch(url);
            if (!response.ok) {
                console.log(`Failed to download ${url}`);
                continue;
            }
            const buffer = Buffer.from(await response.arrayBuffer());
            fs.writeFileSync(destPath, buffer);
            downloadedRefs[ref] = destPath;
            console.log(`Saved ${destName}`);
        }
    }

    console.log('All downloads completed!');
}

run().catch(console.error);
