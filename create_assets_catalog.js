const fs = require('fs');
const path = require('path');

const assetsDir = path.join(__dirname, 'assets');
const catalogFile = path.join(__dirname, 'assets_catalog.html');

if (!fs.existsSync(assetsDir)) {
    console.error('assets directory not found!');
    process.exit(1);
}

const files = fs.readdirSync(assetsDir).filter(f => f.endsWith('.png') || f.endsWith('.svg'));

let html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <title>Catálogo de Imagens - Dra. Lauriane</title>
    <style>
        body {
            background-color: #160608;
            color: #FFFDF7;
            font-family: sans-serif;
            padding: 40px;
        }
        h1 {
            color: #C61933;
        }
        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 24px;
        }
        .card {
            background: #210b0e;
            border-radius: 8px;
            padding: 16px;
            text-align: center;
            border: 1px solid rgba(198, 25, 51, 0.2);
        }
        .card img {
            max-width: 100%;
            height: 200px;
            object-fit: contain;
            background-color: #0C0202;
            border-radius: 4px;
            margin-bottom: 12px;
        }
        .card p {
            font-size: 13px;
            word-break: break-all;
            margin: 0;
            color: #E0D0D2;
        }
    </style>
</head>
<body>
    <h1>Catálogo de Imagens Extraídas - Dra. Lauriane</h1>
    <p>Use este catálogo para identificar as imagens correspondentes. Os arquivos estão localizados na pasta <code>assets/</code>.</p>
    <br>
    <div class="grid">
`;

files.forEach(f => {
    html += `
        <div class="card">
            <img src="assets/${f}" alt="${f}">
            <p><strong>${f}</strong></p>
        </div>
    `;
});

html += `
    </div>
</body>
</html>
`;

fs.writeFileSync(catalogFile, html);
console.log('Saved catalog to ' + catalogFile);
