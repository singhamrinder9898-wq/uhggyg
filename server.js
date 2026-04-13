const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// This line tells the server to allow access to all files in your folder
// (HTML, CSS, Images, and JS)
app.use(express.static(__dirname));

// Route for the registration page (Homepage)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'provider-register.html'));
});

// Route for the login page
app.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, 'provider-login.html'));
});

// Route for the dashboard
app.get('/dashboard', (req, res) => {
    res.sendFile(path.join(__dirname, 'provider-dashboard.html'));
});

// Start the server
app.listen(PORT, () => {
    console.log(`\n✨ PROJECT READY FOR TEACHER ✨`);
    console.log(`----------------------------------`);
    console.log(`🚀 Registration: http://localhost:${PORT}`);
    console.log(`🔑 Login:        http://localhost:${PORT}/login`);
    console.log(`----------------------------------`);
});