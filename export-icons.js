// Helper function to convert byte array to SVG string
function bytesToString(bytes) {
  return bytes.map(b => String.fromCharCode(b)).join('');
}

// Helper function to convert name to kebab-case filename
function toFilename(name) {
  // Remove " filled", " Filled" suffix for later processing
  let cleanName = name
    .replace(/ filled$/gi, '')
    .replace(/ Filled$/gi, '')
    .replace(/-/g, ' ')
    .trim();

  // Convert to kebab-case
  return cleanName
    .toLowerCase()
    .replace(/[^\w\s-]/g, '') // Remove special chars except word chars and spaces
    .replace(/\s+/g, '-') // Spaces to hyphens
    .replace(/-+/g, '-') // Multiple hyphens to single
    .replace(/^-|-$|g, '') // Remove leading/trailing hyphens
    + '.svg';
}

// All icons data (to be filled by export calls)
let allIcons = [];

// Function to export a batch of icons
async function exportBatch(iconIds) {
  const response = await fetch('https://api.figma.com/v1/files/kYdFlry7j7EY2y3uoHQwc5/nodes?ids=' + iconIds.join(','), {
    method: 'GET',
    headers: {
      'X-Figma-Token': process.env.FIGMA_TOKEN || ''
    }
  });

  if (!response.ok) {
    throw new Error(`Figma API error: ${response.status}`);
  }

  const data = await response.json();

  // This approach won't work with Figma Plugin API
  // We need to use use_figma tool instead
  return data;
}

// For now, we'll process the exported data from use_figma calls
// This is a placeholder to show the intended structure
console.log('Export icons using: node export-icons-figma.mjs');

module.exports = { bytesToString, toFilename };
