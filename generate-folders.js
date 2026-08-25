// generate-folders.js
const fs = require('fs');
const path = require('path');

// Import your data – we need to read it as a module
// Since data.js exports a const, we'll use a dynamic import or require.
// For simplicity, we'll copy the DATA object here OR use a separate config.
// But to keep it DRY, we'll read data.js and eval it (safe for local dev).
// Better: require it if you rename data.js to data.cjs and use module.exports.
// I'll show the clean approach: move DATA to a separate module.

// === OPTION 1: If you want to keep data.js as-is (ESM) ===
// Rename data.js to data.mjs and use:
// import { DATA } from './data.mjs' with type: module

// === OPTION 2: Quick inline version (copy your DATA here) ===
// For this script, I'll assume you're using the same DATA object.
// You can either copy-paste your DATA object here or export it.

// I'll write a version that reads data.js, extracts file paths via regex.
// This avoids duplication.

console.log('📁 Generating folder structure from data.js...');

// Read data.js
const dataJsContent = fs.readFileSync(path.join(__dirname, 'data.js'), 'utf8');

// Extract all file paths that start with /pdfs/
const filePathRegex = /file:\s*['"]([^'"]+)['"]/g;
let match;
const folders = new Set();

while ((match = filePathRegex.exec(dataJsContent)) !== null) {
  const fullPath = match[1];
  // Remove leading slash, get directory part
  const dirPath = path.dirname(fullPath).replace(/^\//, '');
  if (dirPath && dirPath !== '.') {
    folders.add(dirPath);
  }
}

if (folders.size === 0) {
  console.log('⚠️ No PDF file paths found in data.js. Make sure you have file: "/pdfs/..." entries.');
  process.exit(0);
}

// Create each folder inside the project root
folders.forEach((folder) => {
  const absolutePath = path.join(__dirname, folder);
  if (!fs.existsSync(absolutePath)) {
    fs.mkdirSync(absolutePath, { recursive: true });
    console.log(`✅ Created: ${folder}`);
  } else {
    console.log(`⏩ Already exists: ${folder}`);
  }
});

console.log(`\n🎉 Done! Created ${folders.size} folder(s).`);
console.log('📌 Now place your PDF files inside these folders.');
console.log('📌 Update the file paths in data.js to match your filenames.');