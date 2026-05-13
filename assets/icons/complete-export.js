#!/usr/bin/env node

/**
 * Complete Icon Export Script
 *
 * Exports all icons from Figma and saves as SVG files
 * Usage: node complete-export.js
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const iconsDir = path.join(__dirname);

// Helper: Convert icon name to kebab-case filename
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

// Helper: Save icon to file
function saveIcon(name, svg) {
  const filename = toFilename(name);
  const filepath = path.join(iconsDir, filename);
  fs.writeFileSync(filepath, svg, 'utf8');
  return filename;
}

// Helper: Get icon SVG from Figma (via use_figma tool output)
// This function expects the raw SVG data as input
function processFigmaData(svgData) {
  let count = 0;
  for (const icon of svgData) {
    if (!icon.svg) {
      console.error(`Skipping: ${icon.name} - no SVG data`);
      continue;
    }

    try {
      const filename = saveIcon(icon.name, icon.svg);
      count++;
      console.log(`Saved: ${filename}`);
    } catch (e) {
      console.error(`Error saving ${icon.name}: ${e.message}`);
    }
  }
  return count;
}

// Main execution
console.log(`=== Complete Icon Export ===`);
console.log(`Output directory: ${iconsDir}\n`);

// Placeholder for actual Figma export
// The actual export should use the Figma MCP use_figma tool
console.log('To export icons:');
console.log('1. Use Figma MCP tool to export icons from each frame');
console.log('2. Frames to export:');
console.log('   - Outline: 227 icons (node-id=5015:9388)');
console.log('   - Filled: 20 icons (node-id=215-5303)');
console.log('   - Document: 15 icons (node-id=215-6950)');
console.log('   - Total: 262 icons');
console.log('\n3. Use processFigmaData() function to save exported SVG data');
