const fs = require('fs');
const path = require('path');

// Determine path to figma_tree.json
const possiblePaths = [
    path.join(__dirname, '../unavitta/figma_tree.json'),
    path.join(__dirname, 'figma_tree.json'),
    path.join(__dirname, 'unavitta/figma_tree.json')
];

let figmaTreePath = null;
for (const p of possiblePaths) {
    if (fs.existsSync(p)) {
        figmaTreePath = p;
        break;
    }
}

if (!figmaTreePath) {
    console.error('Error: figma_tree.json not found in expected locations.');
    process.exit(1);
}

const figmaData = require(figmaTreePath);

// Helper to convert Figma RGB/RGBA to CSS Hex or RGBA
function formatFigmaColor(color, opacity = 1) {
    if (!color) return 'transparent';
    const r = Math.round(color.r * 255);
    const g = Math.round(color.g * 255);
    const b = Math.round(color.b * 255);
    const a = color.a !== undefined ? color.a * opacity : opacity;
    
    if (a === 1) {
        const toHex = (val) => val.toString(16).padStart(2, '0').toUpperCase();
        return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
    }
    return `rgba(${r}, ${g}, ${b}, ${parseFloat(a.toFixed(2))})`;
}

// Convert Figma Gradient to CSS Linear Gradient
function formatGradient(fill) {
    if (!fill.gradientHandlePositions || !fill.gradientStops) return 'transparent';
    const stops = fill.gradientStops.map(s => {
        const color = formatFigmaColor(s.color);
        const position = Math.round(s.position * 100);
        return `${color} ${position}%`;
    }).join(', ');
    return `linear-gradient(to bottom, ${stops})`; // Simplification of gradient direction
}

// Extract Fill styles
function getFillsStyle(node) {
    if (!node.fills || node.fills.length === 0) return {};
    
    const styles = {};
    const visibleFills = node.fills.filter(f => f.visible !== false);
    
    if (visibleFills.length > 0) {
        const fill = visibleFills[0]; // Take primary fill
        if (fill.type === 'SOLID') {
            styles['background-color'] = formatFigmaColor(fill.color, fill.opacity);
        } else if (fill.type === 'GRADIENT_LINEAR') {
            styles['background'] = formatGradient(fill);
        } else if (fill.type === 'IMAGE') {
            styles['background-image'] = `url('assets/figma_image_${fill.imageRef}.png')`;
            styles['background-size'] = 'cover';
            styles['background-position'] = 'center';
            styles['background-repeat'] = 'no-repeat';
        }
    }
    return styles;
}

// Extract Typography styles
function getTypographyStyle(node) {
    if (node.type !== 'TEXT' || !node.style) return {};
    
    const s = node.style;
    const styles = {};
    
    if (s.fontFamily) styles['font-family'] = `'${s.fontFamily}', sans-serif`;
    if (s.fontSize) styles['font-size'] = `${s.fontSize}px`;
    if (s.fontWeight) styles['font-weight'] = s.fontWeight;
    
    if (s.lineHeightPx) {
        styles['line-height'] = `${parseFloat((s.lineHeightPx / (s.fontSize || 16)).toFixed(2))}`;
    }
    if (s.letterSpacing) {
        styles['letter-spacing'] = `${parseFloat(s.letterSpacing.toFixed(2))}px`;
    }
    if (s.textAlignHorizontal) {
        styles['text-align'] = s.textAlignHorizontal.toLowerCase();
    }
    if (s.textCase === 'UPPER') {
        styles['text-transform'] = 'uppercase';
    }
    
    return styles;
}

// Extract Border/Stroke styles
function getBordersStyle(node) {
    const styles = {};
    if (node.strokes && node.strokes.length > 0 && node.strokes.some(s => s.visible !== false)) {
        const stroke = node.strokes.find(s => s.visible !== false);
        const weight = node.strokeWeight || 1;
        const color = formatFigmaColor(stroke.color, stroke.opacity);
        styles['border'] = `${weight}px solid ${color}`;
    }
    
    // Corner radius
    if (node.cornerRadius !== undefined) {
        styles['border-radius'] = `${node.cornerRadius}px`;
    } else if (node.rectangleCornerRadii) {
        const [tl, tr, br, bl] = node.rectangleCornerRadii;
        styles['border-radius'] = `${tl}px ${tr}px ${br}px ${bl}px`;
    }
    
    return styles;
}

// Extract Effects (Shadows/Blurs)
function getEffectsStyle(node) {
    if (!node.effects || node.effects.length === 0) return {};
    
    const styles = {};
    const shadows = node.effects.filter(e => e.visible !== false && (e.type === 'DROP_SHADOW' || e.type === 'INNER_SHADOW'));
    
    if (shadows.length > 0) {
        const shadowParts = shadows.map(s => {
            const inset = s.type === 'INNER_SHADOW' ? 'inset ' : '';
            const x = s.offset.x || 0;
            const y = s.offset.y || 0;
            const radius = s.radius || 0;
            const spread = s.spread || 0;
            const color = formatFigmaColor(s.color);
            return `${inset}${x}px ${y}px ${radius}px ${spread}px ${color}`;
        });
        styles['box-shadow'] = shadowParts.join(', ');
    }
    return styles;
}

// Extract Layout & Spacing (AutoLayout mapping)
function getLayoutStyles(node) {
    const styles = {};
    
    // AutoLayout settings
    if (node.layoutMode) {
        styles['display'] = 'flex';
        styles['flex-direction'] = node.layoutMode === 'HORIZONTAL' ? 'row' : 'column';
        
        // Item spacing / Gap
        if (node.itemSpacing !== undefined && node.itemSpacing !== 0) {
            styles['gap'] = `${node.itemSpacing}px`;
        }
        
        // Spacing/Padding
        const pt = node.paddingTop || 0;
        const pr = node.paddingRight || 0;
        const pb = node.paddingBottom || 0;
        const pl = node.paddingLeft || 0;
        
        if (pt || pr || pb || pl) {
            if (pt === pr && pr === pb && pb === pl) {
                styles['padding'] = `${pt}px`;
            } else if (pt === pb && pl === pr) {
                styles['padding'] = `${pt}px ${pl}px`;
            } else {
                styles['padding'] = `${pt}px ${pr}px ${pb}px ${pl}px`;
            }
        }
        
        // Axis alignments
        // primaryAxisAlignItems -> justify-content
        if (node.primaryAxisAlignItems) {
            const align = node.primaryAxisAlignItems;
            if (align === 'CENTER') styles['justify-content'] = 'center';
            else if (align === 'MAX') styles['justify-content'] = 'flex-end';
            else if (align === 'SPACE_BETWEEN') styles['justify-content'] = 'space-between';
            else styles['justify-content'] = 'flex-start';
        }
        // counterAxisAlignItems -> align-items
        if (node.counterAxisAlignItems) {
            const align = node.counterAxisAlignItems;
            if (align === 'CENTER') styles['align-items'] = 'center';
            else if (align === 'MAX') styles['align-items'] = 'flex-end';
            else if (align === 'BASELINE') styles['align-items'] = 'baseline';
            else styles['align-items'] = 'stretch';
        }
    }
    
    // Sizing
    if (node.absoluteBoundingBox) {
        const width = node.absoluteBoundingBox.width;
        const height = node.absoluteBoundingBox.height;
        
        // If parent has autolayout and layoutAlign is STRETCH, align-self: stretch
        if (node.layoutAlign === 'STRETCH') {
            styles['align-self'] = 'stretch';
        }
        
        // layoutGrow determines flex-grow
        if (node.layoutGrow === 1) {
            styles['flex-grow'] = '1';
        }
        
        // Set dimensions if fixed
        if (!node.layoutGrow && node.layoutAlign !== 'STRETCH') {
            if (node.type !== 'TEXT') {
                styles['width'] = `${Math.round(width)}px`;
                styles['height'] = `${Math.round(height)}px`;
            }
        }
    }
    
    return styles;
}

// Combine all styles
function computeNodeCSS(node) {
    return {
        ...getLayoutStyles(node),
        ...getFillsStyle(node),
        ...getBordersStyle(node),
        ...getTypographyStyle(node),
        ...getEffectsStyle(node)
    };
}

// Convert CSS object to string
function cssObjectToString(css) {
    return Object.entries(css)
        .map(([prop, val]) => `    ${prop}: ${val};`)
        .join('\n');
}

// Search node by Name or ID recursively
function findNode(n, target) {
    if (n.id === target || n.name === target) return n;
    if (n.children) {
        for (const child of n.children) {
            const found = findNode(child, target);
            if (found) return found;
        }
    }
    return null;
}

// Generate class name safe string
function toClassName(name) {
    return name
        .toLowerCase()
        .replace(/[^a-z0-9-_]/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '') || 'node';
}

// Generate full CSS stylesheet for node and descendants
function generateStylesheet(node, cssMap = {}) {
    const className = toClassName(node.name) + `-${node.id.replace(/:/g, '-')}`;
    const css = computeNodeCSS(node);
    
    if (Object.keys(css).length > 0) {
        cssMap[className] = css;
    }
    
    if (node.children) {
        node.children.forEach(c => generateStylesheet(c, cssMap));
    }
    
    return cssMap;
}

// Generate ASCII tree structure
function generateAsciiTree(node, indent = '') {
    const layout = node.layoutMode ? ` [AutoLayout: ${node.layoutMode}]` : '';
    const size = node.absoluteBoundingBox 
        ? ` (${Math.round(node.absoluteBoundingBox.width)}x${Math.round(node.absoluteBoundingBox.height)})` 
        : '';
    const textContent = node.characters ? ` "${node.characters.replace(/\n/g, '\\n').substring(0, 40)}"` : '';
    
    let result = `${indent}* [${node.type}] "${node.name}" (ID: ${node.id})${layout}${size}${textContent}\n`;
    
    if (node.children) {
        node.children.forEach(c => {
            result += generateAsciiTree(c, indent + '  ');
        });
    }
    return result;
}

// Generate HTML skeleton
function generateSkeleton(node, indent = '') {
    const className = toClassName(node.name);
    
    if (node.type === 'TEXT') {
        const text = node.characters ? node.characters.replace(/\n/g, '<br>') : '';
        return `${indent}<p class="${className}">${text}</p>\n`;
    }
    
    let tag = 'div';
    if (node.name.toLowerCase().includes('button')) tag = 'button';
    if (node.name.toLowerCase().includes('section')) tag = 'section';
    if (node.name.toLowerCase().includes('header')) tag = 'header';
    if (node.name.toLowerCase().includes('footer')) tag = 'footer';
    if (node.name.toLowerCase().includes('nav')) tag = 'nav';
    
    let childContent = '';
    if (node.children && node.children.length > 0) {
        childContent = node.children.map(c => generateSkeleton(c, indent + '    ')).join('');
    }
    
    return `${indent}<${tag} class="${className}">\n${childContent}${indent}</${tag}>\n`;
}

// CLI router
function main() {
    const args = process.argv.slice(2);
    const targetIdx = args.findIndex(arg => arg === '--node');
    
    if (targetIdx === -1 || targetIdx === args.length - 1) {
        console.log(`Figma Inspector Tool
Usage:
  node figma_inspector.js --node <"Node Name" | "Node ID"> [options]

Options:
  --tree       Print hierarchical ASCII tree with type and dimensions (default)
  --css        Print full CSS styles mapping to every node
  --skeleton   Print structural HTML markup mapping to the tree
`);
        process.exit(0);
    }
    
    const target = args[targetIdx + 1];
    const rootNode = figmaData.document || figmaData;
    const node = findNode(rootNode, target);
    
    if (!node) {
        console.error(`Error: Could not find node with name or ID matching "${target}"`);
        process.exit(1);
    }
    
    if (args.includes('--css')) {
        const styles = generateStylesheet(node);
        console.log(`/* Computed CSS Styles for "${node.name}" */`);
        Object.entries(styles).forEach(([className, rules]) => {
            console.log(`.${className} {\n${cssObjectToString(rules)}\n}\n`);
        });
    } else if (args.includes('--skeleton')) {
        console.log(`<!-- HTML Skeleton for "${node.name}" -->`);
        console.log(generateSkeleton(node));
    } else {
        console.log(`=== ASCII Layout Tree for "${node.name}" ===`);
        console.log(generateAsciiTree(node));
    }
}

main();
