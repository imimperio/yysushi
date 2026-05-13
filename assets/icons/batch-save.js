#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

function bytesToString(bytes) {
  return bytes.map(b => String.fromCharCode(b)).join('');
}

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

// Parse JSON from stdin
const data = JSON.parse(fs.readFileSync(0, 'utf8'));
const iconsDir = path.join(__dirname);

console.log(`Saving ${data.exported} icons to ${iconsDir}`);

let count = 0;
for (const icon of data.icons) {
  if (icon.error) {
    console.error(`Error: ${icon.name} - ${icon.error}`);
    continue;
  }
  if (!icon.bytes) {
    console.error(`No bytes for: ${icon.name}`);
    continue;
  }

  const svg = bytesToString(icon.bytes);
  const filename = toFilename(icon.name);
  const filepath = path.join(iconsDir, filename);
  fs.writeFileSync(filepath, svg);
  count++;
}

console.log(`\nSaved ${count} icons`);
