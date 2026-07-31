const fs = require('fs');
const path = require('path');

const procedures = [
    {
        slug: 'cirurgia-intima-laser',
        title: 'Cirurgia Íntima com Laser CO₂',
        image: 'assets/cirurgia-intima-laser.webp',
        description: 'A cirurgia íntima com laser de CO₂ representa um avanço extraordinário na ginecologia moderna. Utilizando tecnologia de ponta, o laser promove a vaporização precisa dos tecidos e estimula de forma intensa a produção de novo colágeno. Este procedimento é indicado para correções funcionais e estéticas da região vulvar, oferecendo uma recuperação sensivelmente mais rápida, menos edema e mínimo desconforto pós-operatório quando comparado às técnicas tradicionais.'
    },
    {
        slug: 'laser-co2-deka',
        title: 'Laser CO₂ DEKA para Ginecologia',
        image: 'assets/laser-co2-deka.webp',
        description: 'O Laser CO₂ DEKA é padrão ouro mundial em tratamentos ginecológicos regenerativos. Através de pulsos de energia controlados, ele atua diretamente na mucosa vaginal, promovendo a neocolagênese e restabelecendo o trofismo, a elasticidade e a lubrificação natural da região. É ideal para mulheres que sofrem com atrofia vaginal, ressecamento ou incontinência urinária leve, proporcionando melhora significativa da qualidade de vida de forma rápida e segura.'
    },
    {
        slug: 'ginecologia-regenerativa',
        title: 'Ginecologia regenerativa funcional e estética',
        image: 'assets/ginecologia-regenerativa.webp',
        description: 'A ginecologia regenerativa é uma área da medicina que utiliza tecnologias e técnicas para restaurar a função, a saúde e a aparência da região íntima feminina. Ela trata condições como flacidez, ressecamento, atrofia, perda de sensibilidade e incontinência urinária leve, por meio de recursos como laser, bioestimuladores e outros protocolos regenerativos. Muitas mulheres convivem com esses incômodos em silêncio, por vergonha ou por acreditarem que são consequências inevitáveis da idade, dos partos ou da menopausa. Não são. Existem tratamentos seguros, minimamente invasivos e realizados em consultório que podem melhorar significativamente esses quadros. Recuperar o conforto, a função e a confiança na própria intimidade transforma a qualidade de vida de uma forma que vai muito além da estética.'
    },
    {
        slug: 'harmonizacao-intima',
        title: 'Harmonização íntima',
        image: 'assets/harmonizacao-intima.webp',
        description: 'A harmonização íntima engloba um conjunto de procedimentos minimamente invasivos planejados para resgatar a simetria, o volume e a jovialidade da região vulvar. Utilizando técnicas como preenchimento com ácido hialurônico, bioestimuladores de colágeno e tecnologias regenerativas, conseguimos devolver a firmeza dos grandes lábios e suavizar imperfeições, elevando a autoestima e proporcionando maior conforto no dia a dia e nos momentos de intimidade.'
    },
    {
        slug: 'sexualidade-feminina',
        title: 'Sexualidade feminina',
        image: 'assets/sexualidade-feminina.webp',
        description: 'O cuidado com a sexualidade feminina vai além do aspect física, integrando saúde emocional, bem-estar hormonal e integridade funcional. Dispomos de abordagens personalizadas para tratar queixas como dor na relação sexual (dispareunia), perda de libido e alterações de sensibilidade. Através de terapias hormonais otimizadas, regeneração da mucosa vaginal e suporte especializado, ajudamos você a reencontrar o prazer e a vivenciar sua sexualidade de forma plena e saudável.'
    },
    {
        slug: 'implantes-inabsorviveis',
        title: 'Implantes hormonais inabsorvíveis',
        image: 'assets/implantes-inabsorviveis.webp',
        description: 'Os implantes hormonais inabsorvíveis são dispositivos de liberação sustentada inseridos de forma subcutânea para oferecer um tratamento hormonal preciso, contínuo e altamente individualizado. Indicados para o manejo de sintomas da menopausa, endometriose e reposição hormonal personalizada, eles evitam as oscilações típicas das vias orais ou transdérmicas, garantindo maior estabilidade, bem-estar e praticidade para a paciente ao longo de vários meses.'
    },
    {
        slug: 'ginecologia-preventiva',
        title: 'Ginecologia preventiva',
        image: 'assets/ginecologia-preventiva.webp',
        description: 'A ginecologia preventiva é o pilar fundamental para a longevidade e a saúde da mulher. Focada no rastreio precoce de patologias ginecológicas, exames periódicos detalhados e orientações de estilo de vida, ela visa antecipar riscos e promover intervenções oportunas. Nosso atendimento oferece um espaço acolhedor e criterioso para acompanhar cada fase do ciclo vital feminino, garantindo segurança e tranquilidade em todas as etapas.'
    },
    {
        slug: 'reposicao-hormonal',
        title: 'Terapia de reposição hormonal',
        image: 'assets/reposicao-hormonal.webp',
        description: 'A Terapia de Reposição Hormonal (TRH) é uma ferramenta terapêutica essencial para devolver a vitalidade, a clareza mental e a saúde óssea e cardiovascular durante o climatério e a menopausa. Através de uma avaliação metabólica e hormonal minuciosa, elaboramos esquemas de reposição individualizados (preferencialmente com hormônios bioidênticos), tratando sintomas como fogachos, insônia e fadiga com o máximo de segurança clínica.'
    },
    {
        slug: 'reconstrucao-perineal',
        title: 'Reconstrução perineal',
        image: 'assets/reconstrucao-perineal.webp',
        description: 'A reconstrução perineal é um procedimento cirúrgico ou reconstrutivo focado em restabelecer a integridade anatômica e funcional dos tecidos do períneo, frequentemente afetados por partos vaginais, traumas ou envelhecimento natural. O tratamento visa corrigir o alargamento do canal vaginal e a fraqueza muscular associada, melhorando a sustentação pélvica, prevenindo distopias genitais e otimizando o conforto nas relações íntimas.'
    },
    {
        slug: 'prevencao',
        title: 'Prevenção',
        image: 'assets/prevencao.webp',
        description: 'Adotar uma postura ativa na prevenção é o melhor caminho para uma vida vibrante e saudável. Nosso protocolo de prevenção ginecológica e metabólica envolve consultas regulares, rastreamento ativo de desequilíbrios hormonais e inflamação crônica, além de aconselhamento preventivo personalizado. Cuidar de si hoje é o investimento que garante um envelhecimento ativo, autônomo e cheio de bem-estar.'
    },
    {
        slug: 'preenchimento-vulvar',
        title: 'Preenchimento vulvar',
        image: 'assets/preenchimento-vulvar.webp',
        description: 'O preenchimento vulvar com ácido hialurônico de alta qualidade é indicado para restaurar o volume perdido dos grandes lábios vulvares devido ao envelhecimento, perda ponderal ou alterações hormonais. Além do ganho estético evidente, devolvendo o aspecto jovial e a simetria, o procedimento tem função protetora essencial, pois restabelece a barreira física de proteção da fenda vulvar e reduz o atrito e desconforto com roupas justas.'
    },
    {
        slug: 'bioestimuladores',
        title: 'Bioestimuladores',
        image: 'assets/bioestimuladores.webp',
        description: 'Os bioestimuladores de colágeno aplicados na região íntima são uma escolha extraordinária para combater a flacidez cutânea vulvar. Substâncias biocompatíveis são aplicadas de forma minimamente invasiva para estimular as células locais a produzirem novas fibras de colágeno progressivamente. O resultado é uma pele mais firme, espessa e revitalizada, devolvendo a elasticidade e a firmeza natural da vulva.'
    },
    {
        slug: 'implantes-absorviveis',
        title: 'Implantes hormonais - hormônios absorvíveis e inabsorvíveis',
        image: 'assets/implantes-absorviveis.webp',
        description: 'Os implantes hormonais absorvíveis (pellets bioabsorvíveis) são inseridos subcutaneamente e liberam hormônios de forma gradual e fisiológica diretamente na corrente sanguínea. Ao final do período de tratamento, são totalmente absorvidos pelo organismo, eliminando a necessidade de remoção. É uma alternativa moderna e extremamente conveniente para a reposição hormonal, oferecendo estabilidade terapêutica e alta adesão ao tratamento.'
    },
    {
        slug: 'laqueadura-miomectomia',
        title: 'Laqueadura e Miomectomia',
        image: 'assets/laqueadura-miomectomia.webp',
        description: 'Realizamos procedimentos cirúrgicos ginecológicos como Laqueadura (planejamento familiar definitivo) e Miomectomia (remoção de miomas uterinos preservando o útero) utilizando técnicas minimamente invasivas. Priorizamos abordagens modernas que garantem máxima preservação da anatomia feminina, menor tempo de internação, redução significativa da dor pós-operatória e uma recuperação rápida para que você retorne brevemente às suas atividades.'
    },
    {
        slug: 'perineoplastia',
        title: 'Perineoplastia',
        image: 'assets/perineoplastia.webp',
        description: 'A perineoplastia é a cirurgia plástica reconstrutiva do períneo que visa reaproximar os músculos pélvicos enfraquecidos e remover o excesso de mucosa vaginal. Indicada para corrigir a sensação de amplitude vaginal (canal frouxo) e melhorar a sustentação dos órgãos pélvicos, a cirurgia restabelece o tônus e a integridade da região íntima, promovendo benefícios significativos para a função miccional, evacuatória e sexual.'
    },
    {
        slug: 'plastica-capuz-clitoris',
        title: 'Plástica do capuz e do clitóris',
        image: 'assets/plastica-capuz-clitoris.webp',
        description: 'A cirurgia plástica do capuz clitoridiano (clitoroplastia ou redução do capuz) visa corrigir o excesso de pele que recobre o clitóris, promovendo maior harmonia estética e funcional. O procedimento expõe adequadamente o clitóris sem alterar sua sensibilidade vital, eliminando o desconforto físico ao vestir roupas justas ou praticar atividades físicas, além de melhorar o estímulo e a satisfação sexual feminina.'
    },
    {
        slug: 'ninfoplastia-laser-convencional',
        title: 'Cirurgia íntima a laser e convencional Ninfoplastia',
        image: 'assets/ninfoplastia-laser-convencional.webp',
        description: 'A ninfoplastia (ou labioplastia menor e maior) é a cirurgia de redução e remodelação dos lábios vaginais. Combinando a precisão do laser de CO₂ com técnicas convencionais refinadas, conseguimos remover o excesso de tecido com sangramento mínimo e cicatrização acelerada. O procedimento soluciona desconfortos estéticos e físicos (como dor ao sentar, caminhar ou durante a relação íntima), devolvendo a harmonia e o bem-estar.'
    },
    {
        slug: 'lase-intimo',
        title: 'Lase íntimo',
        image: 'assets/lase-intimo.webp',
        description: 'O lase íntimo utiliza ondas eletromagnéticas ou feixes de laser específicos para realizar um micro-rejuvenescimento térmico no canal vaginal e na vulva. O aquecimento controlado estimula intensamente o fluxo sanguíneo local, a produção de colágeno e a regeneração celular. É um tratamento altamente eficaz, indolor e realizado em consultório, indicado para combater a frouxidão vaginal, secura e incontinência urinária leve.'
    },
    {
        slug: 'clareamento-intimo',
        title: 'Clareamento íntimo',
        image: 'assets/clareamento-intimo.webp',
        description: 'O clareamento íntimo combina peelings químicos especializados, tecnologia a laser de alta precisão e formulações clareadoras home care exclusivas para suavizar a hiperpigmentação indesejada da região vulvar, perianal e interna das coxas. O tratamento é seguro, confortável e altamente eficaz, devolvendo a uniformidade do tom da pele e resgatando a autoconfiança e a satisfação estética da mulher com seu próprio corpo.'
    }
];

const template = (p) => `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dra. Lauriene Pereira | ${p.title}</title>
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Jost:wght@200;300;400;500;600;700&family=Playfair+Display:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="style.css">
    <style>
        .spec-hero-banner {
            background-color: var(--bg-black);
            padding: 140px 24px 60px 24px;
            text-align: center;
            border-bottom: 1px solid rgba(198, 25, 51, 0.15);
        }
        .spec-hero-title {
            font-family: var(--font-serif);
            font-size: clamp(2rem, 5vw, 3.5rem);
            font-style: italic;
            color: #F34156; /* Figma specified rose color */
            line-height: 1.2;
            margin: 0 max(20px, 5%) 20px max(20px, 5%);
            font-weight: 400;
        }
        .spec-content-section {
            background-color: var(--bg-white); /* Figma specified peach/cream background */
            padding: 80px 24px;
        }
        .spec-content-container {
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            gap: 60px;
            align-items: center;
            flex-wrap: wrap;
        }
        .spec-image-col {
            flex: 1;
            min-width: 300px;
            max-width: 480px;
        }
        .spec-image-col img {
            width: 100%;
            border-radius: 12px;
            box-shadow: 0 15px 30px rgba(0,0,0,0.15);
            display: block;
        }
        .spec-text-col {
            flex: 1.2;
            min-width: 300px;
        }
        .spec-text-col p {
            color: var(--text-dark-gray);
            font-family: var(--font-primary);
            font-size: 17px;
            line-height: 1.8;
            margin-bottom: 24px;
            text-align: justify;
        }
        .spec-cta-btn {
            display: inline-block;
            padding: 12px 32px;
            background-color: #671B1F; /* Dark wine red */
            color: #FFFDF7;
            text-decoration: none;
            border-radius: 6px;
            font-family: var(--font-primary);
            font-weight: 500;
            transition: background 0.3s;
        }
        .spec-cta-btn:hover {
            background-color: #8b252b;
        }
        @media (max-width: 768px) {
            .spec-content-container {
                flex-direction: column;
                gap: 40px;
            }
            .spec-image-col {
                max-width: 100%;
            }
        }
    </style>
</head>
<body class="home-body">

<!-- HEADER: Menu Pílula -->
<header id="pill-header">
    <nav class="pill-nav">
        <a href="index.html#inicio" class="nav-logo">
            <img src="assets/logo_pl.svg" alt="PL" class="nav-logo-img">
        </a>
        <div class="nav-links">
            <a href="index.html#inicio" class="nav-item">Início</a>
            <a href="sobre.html" class="nav-item">Dra. Lauriene Pereira</a>
            <a href="procedimentos.html" class="nav-item">Tratamentos</a>
            <a href="index.html#clinica" class="nav-item">A Clínica</a>
        </div>
    </nav>
</header>

<!-- HERO -->
<section class="spec-hero-banner">
    <div class="container">
        <h1 class="spec-hero-title">${p.title}</h1>
    </div>
</section>

<!-- MAIN CONTENT -->
<section class="spec-content-section">
    <div class="spec-content-container">
        <div class="spec-image-col">
            <img src="${p.image}" alt="${p.title}">
        </div>
        <div class="spec-text-col">
            <p>${p.description}</p>
            <a href="https://wa.me/5561999142202?text=Olá,%20gostaria%20de%20saber%20mais%20sobre%20${encodeURIComponent(p.title)}" class="spec-cta-btn" target="_blank">Agende uma consulta</a>
        </div>
    </div>
</section>

<!-- SEC FORM & CONSULTATION -->
<section class="section-pad" style="background: var(--bg-white); padding-top: 50px; border-top: 1px solid rgba(103, 29, 35, 0.15);">
    <div class="container" style="max-width: 1200px; display: flex; gap: 40px; align-items: center; flex-wrap: wrap;">
        <div style="flex: 1; min-width: 300px;">
            <img src="assets/figma_lauriene_-_home_-_desktop_img_10.png" alt="Dra. Lauriene no consultório" style="width: 100%; background: transparent; border-radius: 8px;">
        </div>
        <div class="contact-form-card" style="flex: 1.2; min-width: 300px;">
            <h2><span class="serif-italic">Agende</span> uma consulta comigo</h2>
            <form action="#" style="display: flex; flex-direction: column; gap: 20px;">
                <div style="display: flex; flex-direction: column; gap: 6px;">
                    <label>Seu nome</label>
                    <input type="text" placeholder="Digite seu nome completo">
                </div>
                <div style="display: flex; flex-direction: column; gap: 6px;">
                    <label>Seu whatsapp</label>
                    <input type="tel" placeholder="DDD + Whatsapp">
                </div>
                <div style="display: flex; flex-direction: column; gap: 6px;">
                    <label>Qual o tratamento?</label>
                    <input type="text" value="${p.title}" readonly>
                </div>
                <button type="submit" class="btn-submit-gold">Agende sua consulta</button>
            </form>
        </div>
    </div>
</section>

<!-- FOOTER -->
<footer class="home-footer" style="background: var(--bg-wine-medium); padding: 60px 0; border-top: 1px solid rgba(255,255,255,0.1);">
    <div class="container">
        <div class="footer-grid" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 30px;">
            <div class="footer-links" style="display: flex; gap: 24px;">
                <a href="sobre.html" style="color: var(--text-white); text-decoration: none; font-size: 14px; font-family: var(--font-primary);">Dra. Lauriene Pereira</a>
                <a href="procedimentos.html" style="color: var(--text-white); text-decoration: none; font-size: 14px; font-family: var(--font-primary);">Tratamentos</a>
                <a href="index.html#clinica" style="color: var(--text-white); text-decoration: none; font-size: 14px; font-family: var(--font-primary);">A Clínica</a>
            </div>
            <div class="footer-logo-area">
                <img src="assets/figma_lauriene_-_home_-_desktop_img_9.png" alt="PL Monograma Logo" class="footer-logo-img">
            </div>
            <div class="footer-social" style="display: flex; gap: 16px;">
                <a href="#" aria-label="Instagram" style="color: var(--text-white);"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg></a>
                <a href="#" aria-label="Facebook" style="color: var(--text-white);"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/></svg></a>
            </div>
        </div>
        <div class="footer-copy" style="text-align: center; margin-top: 40px; font-size: 12px; color: var(--text-gray); font-family: var(--font-primary);">
            Dra. Lauriene Pereira @ 2026. Todos os direitos reservados
        </div>
    </div>
</footer>

<!-- Floating WhatsApp Button -->
<a href="https://wa.me/5561999142202?text=Olá!%20Vim%20pelo%20site%20da%20Dra.%20Lauriene%20e%20gostaria%20de%20agendar%20uma%20consulta." class="whatsapp-float" target="_blank" aria-label="Fale conosco no WhatsApp">
    <svg viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.66.986 3.284 1.48 4.903 1.481 5.482 0 9.94-4.461 9.943-9.947.002-2.658-1.01-5.155-2.85-6.997C16.804 1.847 14.306.83(11.643.83c-5.485 0-9.945 4.462-9.948 9.948-.001 1.942.502 3.834 1.455 5.51L2.14 21.843l5.507-1.455-.001-.002L6.647 19.15zM17.8 14.612c-.314-.157-1.854-.915-2.143-1.02-.289-.105-.5-.157-.712.157-.21.314-.814 1.02-.997 1.23-.183.21-.366.236-.68.079-.314-.157-1.328-.489-2.529-1.561-.935-.834-1.567-1.865-1.75-2.179-.183-.314-.02-.484.137-.64.141-.141.314-.366.471-.55.157-.183.21-.314.314-.524.105-.21.052-.393-.026-.55-.079-.157-.712-1.716-.976-2.348-.258-.62-.519-.536-.712-.546-.183-.01-.393-.01-.603-.01s-.55.079-.838.393c-.289.314-1.101 1.074-1.101 2.619s1.127 3.038 1.284 3.248c.157.21 2.219 3.388 5.376 4.75.752.324 1.339.518 1.796.663.758.241 1.447.207 1.992.126.607-.09 1.854-.759 2.117-1.468.263-.709.263-1.314.183-1.442-.079-.126-.289-.21-.603-.367z"/></svg>
</a>

<script src="script.js"></script>
</body>
</html>
`;

procedures.forEach(p => {
    const filename = `${p.slug}.html`;
    const filepath = path.join(__dirname, filename);
    fs.writeFileSync(filepath, template(p), 'utf8');
    console.log(`Generated ${filename}`);
});
console.log('All 19 subpages generated successfully!');
