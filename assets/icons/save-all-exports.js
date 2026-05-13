#!/usr/bin/env node

/**
 * Save All Exported Icons
 *
 * This script processes exported icon data and saves all SVG files
 */

const fs = require('fs');
const path = require('path');

const iconsDir = __dirname;

// Helper: Convert icon name to kebab-case filename
function toFilename(name) {
  let cleanName = name
    .replace(/ filled$/gi, '')
    .replace(/ filled$/gi, '')
    .replace(/-/g, ' ')
    .trim();

  return cleanName
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-') + '.svg';
}

// Helper: Save icon to file
function saveIcon(name, svg, overwrite = false) {
  const filename = toFilename(name);
  const filepath = path.join(iconsDir, filename);

  // Skip if exists and overwrite is false
  if (!overwrite && fs.existsSync(filepath)) {
    return { status: 'skipped', filename };
  }

  try {
    fs.writeFileSync(filepath, svg, 'utf8');
    return { status: 'saved', filename };
  } catch (e) {
    return { status: 'error', filename, error: e.message };
  }
}

// Main processing
console.log('=== Save All Exported Icons ===');
console.log(`Output directory: ${iconsDir}\n`);

// Read exported data from stdin if available
if (process.stdin.isTTY) {
  console.log('Waiting for exported data on stdin...');
  console.log('Or press Ctrl+C to process saved data files\n');

  // Count existing SVG files
  const files = fs.readdirSync(iconsDir).filter(f => f.endsWith('.svg'));
  console.log(`\nExisting SVG files: ${files.length}`);
  console.log(`New files needed: ${262 - files.length}\n`);

  process.exit(0);
}

// Process stdin data
let data = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', chunk => { data += chunk; });
process.stdin.on('end', () => {
  try {
    const json = JSON.parse(data);
    const icons = json.icons || [];
    let saved = 0;
    let skipped = 0;
    let errors = 0;

    for (const icon of icons) {
      if (!icon.svg) {
        console.log(`Skipping: ${icon.name} - no SVG data`);
        continue;
      }

      const result = saveIcon(icon.name, icon.svg, false);
      if (result.status === 'saved') {
        saved++;
        console.log(`Saved: ${result.filename}`);
      } else if (result.status === 'skipped') {
        skipped++;
        console.log(`Skipped: ${result.filename} (exists)`);
      } else {
        errors++;
        console.error(`Error saving ${icon.name}: ${result.error}`);
      }
    }

    console.log(`\n=== Summary ===`);
    console.log(`Total icons: ${icons.length}`);
    console.log(`Saved: ${saved}`);
    console.log(`Skipped: ${skipped}`);
    console.log(`Errors: ${errors}`);

  } catch (e) {
    console.error('Error processing data:', e.message);
    process.exit(1);
  }
});
