const express = require('express');
const app = express();

const PORT = 3002;

// First middleware
app.use((req, res, next) => {
    console.log('first function executed');
    next();
});

// Second middleware - perform arithmetic
app.use((req, res, next) => {
    console.log('second function executed');
    res.locals.result = 15 + 25; // Example arithmetic: 15 + 25 = 40
    next();
});

// Single route "/class" - final handler
app.get('/class', (req, res) => {
    console.log('Route /class handler executed');
    res.send(`
        <!DOCTYPE html>
        <html>
        <body>
            <h2>Arithmetic Result: ${res.locals.result}</h2>
            <p>thank you message</p>
        </body>
        </html>
    `);
});

app.listen(PORT, () => {
    console.log(`Middleware app running at http://localhost:${PORT}`);
});
