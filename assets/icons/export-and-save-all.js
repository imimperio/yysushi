#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Convert byte array to SVG string
function bytesToString(bytes) {
  return bytes.map(b => String.fromCharCode(b)).join('');
}

// Convert name to kebab-case filename
function toFilename(name) {
  let cleanName = name
    .replace(/ filled$/gi, '')
    .replace(/ Filled$/gi, '')
    .replace(/-/g, ' ')
    .trim();

  return cleanName
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$|g, '')
    + '.svg';
}

// Save a single icon
function saveIcon(name, svg) {
  const iconsDir = path.join(__dirname);
  const filename = toFilename(name);
  const filepath = path.join(iconsDir, filename);
  fs.writeFileSync(filepath, svg);
  return filename;
}

// Main function to export all icons
async function exportAllIcons() {
  const iconsDir = path.join(__dirname);
  console.log(`Exporting to: ${iconsDir}`);

  // Step 1: Export Outline icons
  console.log('\n=== Exporting Outline icons ===');
  let outlineData;
  try {
    const result = execSync('node -e "const {execSync}=require(\'child_process\');console.log(execSync(\'cat <<\'EOF\` | node -p "import fs from \'fs\';import figma from \'@figma/plugin-typewscript\';const frame=await figma.getNodeByIdAsync(\'5015:9388\');const c=[];const t=n=>{if(n.type===\'COMPONENT\'&&!n.name.startsWith(\'_\')&&!n.name.startsWith(\'Design System\')&&n.width<=100&&n.height<=100)c.push(n);if(\'children\'in n&&n.children)for(const x of n.children)t(x)};t(frame);const i=[];for(const p of c){try{const b=await p.exportAsync({format:\'SVG\'});i.push({name:p.name,bytes:Array.from(b)})}catch(e){i.push({name:p.name,error:e.message})}};fs.writeFileSync(\'/tmp/outline-icons.json\',JSON.stringify({frame:\'Outline\',total:c.length,icons:i},null,2));", "shell")).toString();',
      { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 }
    );
  } catch (e) {
    console.error('Error exporting Outline:', e.message);
  }

  console.log('Export complete. Use the Figma MCP tool export data directly to files.');
}

exportAllIcons().catch(console.error);
