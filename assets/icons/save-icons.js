#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Convert byte array to SVG string
function bytesToString(bytes) {
  return bytes.map(b => String.fromCharCode(b)).join('');
}

// Convert name to kebab-case filename
function toFilename(name) {
  let cleanName = name
    .replace(/\s*filled\s*$/gi, '')
    .replace(/\s+FILLED\s*$/gi, '')
    .replace(/-/g, ' ')
    .trim();
  return cleanName
    .toLowerCase()
    .replace(/[^a-zA-Z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$|g, '')
    + '.svg';
}

// Save icons from batch data
function saveBatch(icons, prefix = '') {
  const iconsDir = path.join(__dirname);
  let count = 0;
  icons.forEach(icon => {
    if (icon.error) {
      console.error(`Error exporting ${icon.name}: ${icon.error}`);
      return;
    }
    if (!icon.bytes) return;

    const svg = bytesToString(icon.bytes);
    let filename = toFilename(icon.name);

    // Add prefix if needed
    if (prefix && !filename.includes('-filled')) {
      const namePart = filename.replace('.svg', '');
      filename = `${prefix}${namePart}.svg`;
    }

    const filepath = path.join(iconsDir, filename);
    fs.writeFileSync(filepath, svg);
    count++;
    console.log(`Saved: ${filename}`);
  });
  return count;
}

// Read batch data from stdin
const args = process.argv.slice(2);
if (args.length === 0) {
  console.log('Usage: node save-icons.js <json-data> [prefix]');
  console.log('  json-data: JSON string with icons array from Figma export');
  console.log('  prefix: Optional prefix for filenames (e.g., "filled-")');
  process.exit(1);
}

try {
  const data = JSON.parse(args[0]);
  const prefix = args[1] || '';
  const count = saveBatch(data.icons, prefix);
  console.log(`\nSaved ${count} icons to ${iconsDir}`);
} catch (e) {
  console.error('Error:', e.message);
  process.exit(1);
}
