// Simple HTTP server for testing V2 site
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 4001;

const mimeTypes = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
    let filePath;
    
    // Map URLs to v2 directory structure
    if (req.url === '/') {
        filePath = path.join(__dirname, 'v2/index.html');
    } else if (req.url.startsWith('/v2/')) {
        filePath = path.join(__dirname, req.url);
    } else {
        // For requests like /assets/js/headless-nav.js, map to /v2/assets/js/headless-nav.js
        filePath = path.join(__dirname, 'v2', req.url);
    }
    
    // Security: prevent directory traversal
    if (!filePath.startsWith(__dirname)) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
    }
    
    // Check if this is a directory request, and if so, serve index.html
    fs.stat(filePath, (statErr, stats) => {
        let finalFilePath = filePath;
        
        if (statErr || stats.isDirectory()) {
            // If it's a directory or doesn't exist, try to serve index.html from that directory
            if (req.url.endsWith('/') || statErr) {
                finalFilePath = path.join(filePath, 'index.html');
            } else {
                // If URL doesn't end with '/', redirect to add trailing slash
                finalFilePath = path.join(filePath, 'index.html');
            }
        }
        
        const ext = path.extname(finalFilePath);
        const contentType = mimeTypes[ext] || 'text/plain';
        
        fs.readFile(finalFilePath, (err, data) => {
            if (err) {
                res.writeHead(404);
                res.end('File not found');
                return;
            }
            
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(data);
        });
    });
});

server.listen(PORT, () => {
    console.log(`🚀 V2 Site server running at http://localhost:${PORT}`);
    console.log('📱 Test the v2 site in your browser');
    console.log('🧪 Use this URL for Playwright testing');
});

module.exports = server;