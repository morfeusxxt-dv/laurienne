const fs = require('fs');
const path = require('path');

const figmaTreePath = path.join(__dirname, '../unavitta/figma_tree.json');

if (!fs.existsSync(figmaTreePath)) {
    console.error('figma_tree.json not found!');
    process.exit(1);
}

const d = require(figmaTreePath);
const canvas = d.document.children.find(c => c.name === 'Laurienne');
if (!canvas) {
    console.error('Canvas "Laurienne" not found!');
    process.exit(1);
}

const colors = new Set();
const nodesByColor = {};

function rgbToHex(r, g, b) {
    const toHex = (c) => {
        const hex = Math.round(c * 255).toString(16).toUpperCase();
        return hex.length === 1 ? '0' + hex : hex;
    };
    return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function traverse(n) {
    // Check fills
    if (n.fills) {
        n.fills.forEach(f => {
            if (f.type === 'SOLID' && f.color) {
                const hex = rgbToHex(f.color.r, f.color.g, f.color.b);
                const opacity = f.opacity !== undefined ? f.opacity : 1;
                const colorStr = `${hex} (Opacity: ${Math.round(opacity * 100)}%)`;
                colors.add(colorStr);
                if (!nodesByColor[colorStr]) nodesByColor[colorStr] = [];
                if (nodesByColor[colorStr].length < 5) {
                    nodesByColor[colorStr].push(`${n.name} (${n.type})`);
                }
            }
        });
    }
    // Check background/backgroundColor
    if (n.backgroundColor) {
        const hex = rgbToHex(n.backgroundColor.r, n.backgroundColor.g, n.backgroundColor.b);
        const opacity = n.backgroundColor.a !== undefined ? n.backgroundColor.a : 1;
        const colorStr = `${hex} (Opacity: ${Math.round(opacity * 100)}%)`;
        colors.add(colorStr);
        if (!nodesByColor[colorStr]) nodesByColor[colorStr] = [];
        if (nodesByColor[colorStr].length < 5) {
            nodesByColor[colorStr].push(`${n.name} (${n.type}) [background]`);
        }
    }
    const children = n.children;
    if (children) {
        children.forEach(traverse);
    }
}

traverse(canvas);

console.log('--- UNIQUE COLORS IN LAURIENNE CANVAS ---');
Array.from(colors).sort().forEach(c => {
    console.log(`\nColor: ${c}`);
    console.log(`Used in: ${nodesByColor[c].join(', ')}`);
});
