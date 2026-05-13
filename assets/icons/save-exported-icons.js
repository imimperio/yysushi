#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Convert byte array to SVG string
function bytesToString(bytes) {
  return Buffer.from(bytes).toString('utf8');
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
function saveBatch(icons) {
  const iconsDir = path.join(__dirname);
  let count = 0;
  icons.forEach(icon => {
    if (icon.error) {
      console.error(`Error exporting ${icon.name}: ${icon.error}`);
      return;
    }
    if (!icon.bytes) return;

    const svg = bytesToString(icon.bytes);
    const filename = toFilename(icon.name);
    const filepath = path.join(iconsDir, filename);
    fs.writeFileSync(filepath, svg);
    count++;
    console.log(`Saved: ${filename}`);
  });
  return count;
}

// Read batch data from stdin
let data = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', chunk => { data += chunk; });
process.stdin.on('end', () => {
  try {
    const parsed = JSON.parse(data);
    const count = saveBatch(parsed.icons);
    console.log(`\nSaved ${count} icons`);
  } catch (e) {
    console.error('Error:', e.message);
    process.exit(1);
  }
});
