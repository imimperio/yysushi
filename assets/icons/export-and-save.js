#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const ICONS_DIR = path.join(__dirname);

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

// Save an icon
function saveIcon(name, bytes, prefix = '') {
  const svg = bytesToString(bytes);
  let filename = toFilename(name);
  if (prefix && !filename.includes('-filled')) {
    const namePart = filename.replace('.svg', '');
    filename = `${prefix}${namePart}.svg`;
  }
  const filepath = path.join(ICONS_DIR, filename);
  fs.writeFileSync(filepath, svg);
  return filename;
}

// Process batch data
function processBatch(batchData, prefix = '') {
  const count = batchData.exported || 0;
  batchData.icons.forEach(icon => {
    if (icon.error) {
      console.error(`Error: ${icon.name} - ${icon.error}`);
      return;
    }
    if (icon.bytes) {
      saveIcon(icon.name, icon.bytes, prefix);
    }
  });
  return count;
}

// Read from stdin and process
let rawData = '';
process.stdin.on('data', chunk => { rawData += chunk; });
process.stdin.on('end', () => {
  try {
    const data = JSON.parse(rawData);
    const prefix = data.prefix || '';
    const count = processBatch(data, prefix);
    console.log(`Processed ${count} icons`);
    process.exit(0);
  } catch (e) {
    console.error('Error:', e.message);
    process.exit(1);
  }
});
