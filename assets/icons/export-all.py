#!/usr/bin/env python3
import sys
import json
import os
import re

# Get icons directory
ICONS_DIR = os.path.dirname(os.path.abspath(__file__))

# Convert byte array to SVG string
def bytes_to_string(bytes_list):
    return ''.join(chr(b) for b in bytes_list)

# Convert name to kebab-case filename
def to_filename(name):
    clean_name = name
    clean_name = re.sub(r'\s*filled\s*$', '', clean_name, flags=re.IGNORECASE)
    clean_name = re.sub(r'\s+FILLED\s*$', '', clean_name, flags=re.IGNORECASE)
    clean_name = clean_name.replace('-', ' ').strip()
    # Convert to kebab-case
    clean_name = clean_name.lower()
    clean_name = re.sub(r'[^a-zA-Z0-9\s-]', '', clean_name)
    clean_name = re.sub(r'\s+', '-', clean_name)
    clean_name = re.sub(r'-+', '-', clean_name)
    clean_name = re.sub(r'^-|-$', '', clean_name)
    return clean_name + '.svg'

# Save icons from batch data
def save_batch(icons, prefix=''):
    for icon in icons:
        if 'error' in icon:
            sys.stderr.write(f'Error exporting {icon["name"]}: {icon["error"]}\n')
            continue
        if 'bytes' not in icon:
            continue
        svg = bytes_to_string(icon['bytes'])
        filename = to_filename(icon['name'])
        # Add prefix if needed
        if prefix and '-filled' not in filename:
            name_part = filename.replace('.svg', '')
            filename = f'{prefix}{name_part}.svg'
        filepath = os.path.join(ICONS_DIR, filename)
        with open(filepath, 'w') as f:
            f.write(svg)
        print(f'Saved: {filename}')
    return len(icons)

# Read batch data from file
if len(sys.argv) < 2:
    sys.stderr.write('Usage: python3 export-all.py <json-data-file> [prefix]\n')
    sys.stderr.write('  json-data-file: JSON file with icons array from Figma export\n')
    sys.stderr.write('  prefix: Optional prefix for filenames (e.g., "filled-")\n')
    sys.exit(1)

try:
    with open(sys.argv[1], 'r') as f:
        data = json.load(f)
    prefix = sys.argv[2] if len(sys.argv) > 2 else ''
    count = save_batch(data['icons'], prefix)
    sys.stdout.write(f'Saved {count} icons to {ICONS_DIR}\n')
except json.JSONDecodeError as e:
    sys.stderr.write(f'Error parsing JSON: {e}\n')
    sys.exit(1)
except Exception as e:
    sys.stderr.write(f'Error: {e}\n')
    sys.exit(1)
