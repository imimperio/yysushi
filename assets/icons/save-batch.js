#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

// Convert byte array to SVG string
function bytesToString(bytes) {
  return bytes.map(b => String.fromCharCode(b)).join('');
}

// Convert name to kebab-case filename
function toFilename(name) {
  // Remove " filled" suffix for now - will handle later
  let cleanName = name
    .replace(/\s*filled\s*$/gi, '')
    .replace(/\s+FILLED\s*$/gi, '')
    .replace(/-/g, ' ')
    .trim();

  // Convert to kebab-case
  return cleanName
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$|g, '')
    + '.svg';
}

// Save icons from batch data
function saveBatch(icons, prefix = '') {
  icons.forEach(icon => {
    if (icon.error) {
      console.error(`Error exporting ${icon.name}: ${icon.error}`);
      return;
    }
    if (!icon.bytes) return;

    const svg = bytesToString(icon.bytes);
    let filename = toFilename(icon.name);

    // Add prefix if needed (e.g., 'filled-')
    if (prefix && !filename.includes('-filled')) {
      const namePart = filename.replace('.svg', '');
      filename = `${prefix}${namePart}.svg`;
    }

    const filepath = path.join(__dirname, filename);
    fs.writeFileSync(filepath, svg);
    console.log(`Saved: ${filename}`);
  });
}

// Read batch data from stdin or argument
const args = process.argv.slice(2);
if (args.length === 0) {
  console.log('Usage: node save-batch.js <json-data> [prefix]');
  process.exit(1);
}

try {
  const data = JSON.parse(args[0]);
  const prefix = args[1] || '';
  saveBatch(data.icons, prefix);
  console.log(`\nSaved ${data.icons.length} icons`);
} catch (e) {
  console.error('Error:', e.message);
  process.exit(1);
}
