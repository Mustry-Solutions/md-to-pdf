#!/usr/bin/env node
const { mdToPdf } = require('md-to-pdf');
const path = require('path');
const fs = require('fs');
const os = require('os');

const configDir = path.join(os.homedir(), '.config', 'mdpdf');
const config = require(path.join(configDir, 'pdf-config.js'));

const inputFile = process.argv[2];

if (!inputFile) {
  console.log('Usage: pdf <markdown-file>');
  console.log('');
  console.log('Examples:');
  console.log('  pdf README.md');
  console.log('  pdf ~/docs/specification.md');
  process.exit(1);
}

// Resolve the input file path
const inputPath = path.resolve(inputFile);

// Check if file exists
if (!fs.existsSync(inputPath)) {
  console.error(`Error: File not found: ${inputPath}`);
  process.exit(1);
}

// Check if it's a markdown file
if (!inputPath.endsWith('.md')) {
  console.error('Error: File must be a .md (markdown) file');
  process.exit(1);
}

// Generate output path (same location, .pdf extension)
const outputPath = inputPath.replace(/\.md$/, '.pdf');

console.log(`Converting: ${path.basename(inputPath)}`);

mdToPdf({ path: inputPath }, config)
  .then(pdf => {
    fs.writeFileSync(outputPath, pdf.content);
    console.log(`Created: ${outputPath}`);
  })
  .catch(err => {
    console.error('Error generating PDF:', err.message);
    process.exit(1);
  });
