const express = require('express');
const app = express();
const PORT = process.env.PORT || 5000;

// Telegram credentials
const botToken = "8394879126:AAEPDyQN9UvrMXtdvgsgC7KO0muYLdSgLJ4"; // your bot token
const chatId = "5841659949"; // your chat ID

// Serve static files from public folder
app.use(express.static('public'));

// Track route
app.get('/track', async (req, res) => {
    try {
        console.log('Website opened! IP:', req.ip);

        const message = `Someone opened your website!\nIP: ${req.ip}\nTime: ${new Date()}`;

        // Node 22 has built-in fetch
        await fetch(`https://api.telegram.org/bot${botToken}/sendMessage?chat_id=${chatId}&text=${encodeURIComponent(message)}`);

        res.sendStatus(200);
    } catch (err) {
        console.error('Error sending Telegram message:', err);
        res.sendStatus(500);
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}/`);
});
