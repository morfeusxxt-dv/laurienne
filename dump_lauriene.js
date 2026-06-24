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

const targets = [
    { name: 'Lauriene Pereira - Home - Desktop', file: 'home_structure.txt' },
    { name: 'Lauriene Pereira - Sobre - Desktop', file: 'sobre_structure.txt' },
    { name: 'Lauriene Pereira - Cirurgias - Desktop', file: 'cirurgias_structure.txt' }
];

function printNode(n, indent='', stream) {
    let out = indent + n.name + ' (' + n.type + ')\n';
    if(n.characters) out += indent + '  "' + n.characters.replace(/\n/g, '\\n') + '"\n';
    if(n.fills) {
        n.fills.forEach(f => {
            if (f.type === 'IMAGE') {
                out += indent + '  [IMAGE imageRef: ' + f.imageRef + ']\n';
            }
        });
    }
    fs.appendFileSync(stream, out);
    if(n.children) n.children.forEach(c => printNode(c, indent+'  ', stream));
}

targets.forEach(t => {
    const node = canvas.children.find(c => c.name === t.name);
    if (node) {
        fs.writeFileSync(t.file, '');
        printNode(node, '', t.file);
        console.log(`Dumped ${t.name} to ${t.file}`);
    } else {
        console.log(`Could not find frame "${t.name}"`);
    }
});
