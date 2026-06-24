const fs = require('fs');
const path = require('path');

const figmaToken = 'figd_Qa5isn1k0gGKqdYYKHP2RojYNZ1AFaduKTfzquL_';
const fileKey = 'AWCaEXHDfc2cabKIdcnAAs';
const logoNodeId = '119:2497';
const assetsDir = path.join(__dirname, 'assets');

if (!fs.existsSync(assetsDir)) {
    fs.mkdirSync(assetsDir, { recursive: true });
}

async function run() {
    console.log('Fetching SVG export URL from Figma API...');
    const url = `https://api.figma.com/v1/images/${fileKey}?ids=${logoNodeId}&format=svg`;
    const res = await fetch(url, {
        headers: { 'X-Figma-Token': figmaToken }
    });
    
    if (!res.ok) {
        throw new Error('Figma API export request failed: ' + res.statusText);
    }
    
    const data = await res.json();
    const svgUrl = data.images[logoNodeId];
    if (!svgUrl) {
        throw new Error('Could not find SVG URL in Figma response');
    }
    
    console.log('Downloading SVG from ' + svgUrl);
    const svgRes = await fetch(svgUrl);
    if (!svgRes.ok) {
        throw new Error('Failed to download SVG file');
    }
    
    const svgText = await svgRes.text();
    const destPath = path.join(assetsDir, 'logo_pl.svg');
    fs.writeFileSync(destPath, svgText);
    console.log('Saved vector logo to ' + destPath);
}

run().catch(console.error);
