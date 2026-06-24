const fs = require('fs');
const path = require('path');

const figmaTreePath = path.join(__dirname, '../unavitta/figma_tree.json');

const d = require(figmaTreePath);
const canvas = d.document.children.find(c => c.name === 'Laurienne');
const home = canvas.children.find(c => c.name === 'Lauriene Pereira - Home - Desktop');
const sec01 = home.children.find(c => c.name === 'Sec01');

console.log('--- Sec01 (Hero) Fills ---');
if (sec01.fills) {
    console.log(JSON.stringify(sec01.fills, null, 2));
}

console.log('--- Sec01 Children ---');
sec01.children.forEach(c => {
    console.log(`Node: "${c.name}" | Type: ${c.type} | ID: ${c.id}`);
    if (c.fills) {
        console.log('Fills:', JSON.stringify(c.fills.map(f => ({ type: f.type, imageRef: f.imageRef })), null, 2));
    }
    if (c.children) {
        c.children.forEach(cc => {
            console.log(`  Sub-Node: "${cc.name}" | Type: ${cc.type} | ID: ${cc.id}`);
            if (cc.fills) {
                console.log('  Fills:', JSON.stringify(cc.fills.map(f => ({ type: f.type, imageRef: f.imageRef })), null, 2));
            }
        });
    }
});
