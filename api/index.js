const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const path = require('path');

const app = express();

// Middlewares
app.use(cors());
app.use(helmet({
    contentSecurityPolicy: false, 
    crossOriginEmbedderPolicy: false
}));
app.use(compression());

// Static Files
// In HTML mode, we serve everything from the public folder
const publicPath = path.join(__dirname, '../public');
app.use('/public', express.static(publicPath));
app.use(express.static(publicPath));

// Routes
app.get(['/', '/index.html'], (req, res) => {
    res.sendFile(path.join(publicPath, 'index.html'));
});

app.get(['/blogs', '/blogs.html'], (req, res) => {
    res.sendFile(path.join(publicPath, 'blogs.html'));
});

app.get(['/blog/:slug', '/single-blog.html'], (req, res) => {
    // Serving the same single-blog.html for any slug or direct file link
    res.sendFile(path.join(publicPath, 'single-blog.html'));
});

app.get(['/about', '/about.html'], (req, res) => {
    res.sendFile(path.join(publicPath, 'about.html'));
});

app.get(['/contact', '/contact.html'], (req, res) => {
    res.sendFile(path.join(publicPath, 'contact.html'));
});

// 404 handler
app.use((req, res, next) => {
    res.status(404).sendFile(path.join(publicPath, '404.html'));
});

// Export the Express API for Vercel
module.exports = app;

if (require.main === module) {
    const startServer = (port) => {
        const server = app.listen(port, () => {
            console.log(`Server is running on http://localhost:${port}`);
        }).on('error', (err) => {
            if (err.code === 'EADDRINUSE') {
                console.log(`Port ${port} is busy, trying ${port + 1}...`);
                startServer(port + 1);
            } else {
                console.error(err);
            }
        });
    };
    startServer(process.env.PORT || 3000);
}
