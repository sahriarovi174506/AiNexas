const fs = require('fs');
const { execSync } = require('child_process');
const path = require('path');

const rootDir = 'c:\\Users\\USER\\Desktop\\blog-site';
const viewsDir = path.join(rootDir, 'views');

console.log('Starting fix script...');

// 1. Remove views directory
try {
    if (fs.existsSync(viewsDir)) {
        console.log('Removing views directory...');
        fs.rmSync(viewsDir, { recursive: true, force: true });
        console.log('Views directory removed.');
    } else {
        console.log('Views directory not found.');
    }
} catch (err) {
    console.error('Error removing views directory:', err);
}

// 2. Install dependencies
try {
    console.log('Installing dependencies via npm...');
    execSync('npm install express nodemon cors helmet compression --no-fund --no-audit', {
        cwd: rootDir,
        stdio: 'inherit'
    });
    console.log('Dependencies installed successfully.');
} catch (err) {
    console.error('Error installing dependencies:', err);
}

console.log('Fix script completed.');
