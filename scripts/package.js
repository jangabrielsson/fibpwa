const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const version = require('../package.json').version;
const outputDir = path.join(__dirname, '..', 'releases');
const outputFile = path.join(outputDir, `hc3-pwa-v${version}.zip`);

// Files to exclude from package
const excludePatterns = [
  'node_modules',
  'backend/node_modules',
  'dist',
  '.git',
  '.DS_Store',
  '*.log',
  'releases',
  'backend/.env',
  '.env',
];

console.log(`📦 Creating release package for HC3 PWA v${version}...`);
console.log('');

// Create releases directory
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Create exclude pattern for zip
const excludeArgs = excludePatterns.map(p => `-x "${p}/*" -x "${p}"`).join(' ');

// Create the zip file
try {
  execSync(`zip -r "${outputFile}" . ${excludeArgs}`, {
    cwd: path.join(__dirname, '..'),
    stdio: 'inherit',
  });
  
  const stats = fs.statSync(outputFile);
  const fileSizeMB = (stats.size / (1024 * 1024)).toFixed(2);
  
  console.log('');
  console.log('✅ Release package created successfully!');
  console.log('');
  console.log(`📁 Location: ${outputFile}`);
  console.log(`📊 Size: ${fileSizeMB} MB`);
  console.log('');
  console.log('📋 Package includes:');
  console.log('  ✓ Source code');
  console.log('  ✓ Configuration files');
  console.log('  ✓ Documentation');
  console.log('  ✓ Setup scripts');
  console.log('  ✓ Deployment files');
  console.log('');
  console.log('Users should:');
  console.log('  1. Extract the ZIP file');
  console.log('  2. Run: npm install');
  console.log('  3. Run: cd backend && npm install');
  console.log('  4. Configure backend/.env');
  console.log('  5. Start the app');
  console.log('');
} catch (error) {
  console.error('❌ Error creating package:', error.message);
  process.exit(1);
}
