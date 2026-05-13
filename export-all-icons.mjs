#!/usr/bin/env node

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const fileKey = 'kYdFlry7j7EY2y3uoHQwc5';
const iconsDir = path.join(process.cwd(), 'src', 'assets', 'icons');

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

// Helper to get icon SVG bytes from Figma
async function getIconSVGs(frameId, frameName, startIndex, count) {
  const script = `
    const frame = await figma.getNodeByIdAsync('${frameId}');
    const components = [];
    const traverse = (node) => {
      if (node.type === 'COMPONENT' &&
          !node.name.startsWith('_') &&
          !node.name.startsWith('Design System') &&
          node.width <= 100 && node.height <= 100) {
        components.push(node);
      }
      if ('children' in node && node.children) {
        for (const child of node.children) {
          traverse(child);
        }
      }
    };
    traverse(frame);

    const icons = [];
    for (let i = ${startIndex}; i < Math.min(components.length, ${startIndex + count}); i++) {
      const component = components[i];
      try {
        const bytes = await component.exportAsync({ format: 'SVG' });
        icons.push({
          name: component.name,
          svg: Array.from(bytes).map(b => String.fromCharCode(b)).join('')
        });
      } catch (e) {
        icons.push({
          name: component.name,
          error: e.message
        });
      }
    }
    return { frame: '${frameName}', icons };
  `;

  // This would need to use the Figma API directly
  // For now, return empty
  return { frame: frameName, icons: [] };
}

console.log('This script requires Figma Plugin API access via MCP tool.');
console.log('Use the Figma MCP tool to export and save icons directly.');
