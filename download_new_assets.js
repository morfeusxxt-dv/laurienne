const fs = require('fs');
const path = require('path');

const assetsDir = path.join(__dirname, 'assets');
if (!fs.existsSync(assetsDir)) {
    fs.mkdirSync(assetsDir, { recursive: true });
}

const figmaToken = 'figd_Qa5isn1k0gGKqdYYKHP2RojYNZ1AFaduKTfzquL_';

const imageMap = {
    // Procedures
    '60e6a137516789d3284720cf0fed269dfe3ff3dd': 'cirurgia-intima-laser.png',
    '4ddf9eda34d3938bda380a224fde37125b943f4c': 'laser-co2-deka.png',
    'ca4469cd812a5c6d423c6987fa3b8f58ee88d3b6': 'ginecologia-regenerativa.png',
    'b140b08f210971773207b91877c8d2bc772b2eb4': 'harmonizacao-intima.png',
    'eacd60678724c7fa3a4c8d57078d5d99b12a13be': 'sexualidade-feminina.png',
    '28056be6e21684c14241c738b9d7979b4d592de8': 'implantes-inabsorviveis.png',
    '894c95c03005930548e4e1bbeac16cdf8ff1aa7f': 'ginecologia-preventiva.png',
    '9521470dab7f1369c8a13d58cf9f625abeecb395': 'reposicao-hormonal.png',
    '2983122e081a8df4fb1cd56249b3fcc5f3de4499': 'reconstrucao-perineal.png',
    '29d30af422949e059c1f1c26eb428279693509b6': 'prevencao.png',
    'f795f7f2fc676372c539894bb4de8db2c8c6d473': 'preenchimento-vulvar.png',
    '85aca2d0ccdb3c0234cbb35ec0c5d2f3cabe2e43': 'bioestimuladores.png',
    'a866d7a2d85be4884c9a8fea4daf6e1adf37bd24': 'implantes-absorviveis.png',
    'e45ca550a7386a8c2035e98d9d718ca5b9844640': 'laqueadura-miomectomia.png',
    'ce661c9ac091493d2b05a1629d5fa26f9e537929': 'perineoplastia.png',
    'e083fd7665c83177ef2bada4105d8c1e32224f23': 'plastica-capuz-clitoris.png',
    '2f66fbc8d20245b878af91612e71b42939dd0fd3': 'ninfoplastia-laser-convencional.png',
    '1f7a240fa62d19cb5d065701fe358068cee7ed10': 'lase-intimo.png',
    '773ec633316680d4b0f2c0c15657500d37e55a51': 'clareamento-intimo.png',

    // Resultados Reais
    '8cc1b5b11b6968379d461334c2967fade0ad3d47': 'resultados_img_17.png',
    'fd7a8328fa80a9a8b8b259f2b4632f56449dc4b1': 'resultados_img_16.png',
    'e5328a1bde45dd052b189406db1df4aa0b0d1950': 'resultados_bg.png'
};

async function downloadAll() {
    console.log('Fetching image mappings from Figma API...');
    const imagesRes = await fetch('https://api.figma.com/v1/files/AWCaEXHDfc2cabKIdcnAAs/images', {
        headers: { 'X-Figma-Token': figmaToken }
    });
    if (!imagesRes.ok) {
        throw new Error('Figma images API failed: ' + imagesRes.statusText);
    }
    const imagesData = await imagesRes.json();
    const imageRefToUrl = imagesData.meta.images;

    for (const [ref, name] of Object.entries(imageMap)) {
        const url = imageRefToUrl[ref];
        if (!url) {
            console.log(`Warning: No URL found for ref ${ref} (${name})`);
            continue;
        }

        const destPath = path.join(assetsDir, name);
        console.log(`Downloading ${name}...`);
        const response = await fetch(url);
        if (!response.ok) {
            console.log(`Failed to download ${name} from ${url}`);
            continue;
        }
        const buffer = Buffer.from(await response.arrayBuffer());
        fs.writeFileSync(destPath, buffer);
        console.log(`Successfully saved ${name}`);
    }
    console.log('All new assets downloaded!');
}

downloadAll().catch(console.error);
