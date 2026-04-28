const express = require('express');
const app = express();

const PORT = 3003;

// Middleware - logs request
app.use((req, res, next) => {
    console.log(`${new Date().toLocaleTimeString()} - ${req.method} ${req.url}`);
    next();
});

app.use(express.urlencoded({extended: true}));
app.use(express.static('public'));

// 1. Home page - form
app.get('/', (req, res) => {
    res.send(`
<!DOCTYPE html>
<html>
<head><title>Home</title></head>
<body>
    <h2>Home Page</h2>
    <form action="/login" method="post">
        Name: <input type="text" name="name" required><br><br>
        Email: <input type="email" name="email" required><br><br>
        Subscribe: <input type="checkbox" name="sub" value="on"><br><br>
        <input type="submit" value="Submit">
    </form>
</body>
</html>
    `);
});

// 2. Login handler
app.post('/login', (req, res) => {
    const { name, email, sub } = req.body;
    const subscribed = sub === 'on' ? 'on' : 'off';
    res.redirect(`/dashboard?name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}&sub=${subscribed}`);
});

// 3. Dashboard
app.get('/dashboard', (req, res) => {
    const { name, email, sub } = req.query;
    
    let content = `
<!DOCTYPE html><html><body>
    <h2>Welcome ${name} (${email})</h2>`;
    
    if (sub === 'on') {
        // Subscribed
        content += `
    <p>thank you for the subscription</p>
    <a href="/">Logout</a>`;
    } else {
        // Not subscribed
        content += `
    <p>u can subscribe</p>
    <a href="/subscribe?name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}&sub=on">Subscribe</a>`;
    }
    
    content += `</body></html>`;
    res.send(content);
});

// 4. Subscribe page
app.get('/subscribe', (req, res) => {
    const { name, email } = req.query;
    res.send(`
<!DOCTYPE html><html><body>
    <h2>Thank you for subscribing ${name}!</h2>
    <p>Your subscription is active.</p>
    <a href="/">Logout</a>
</body></html>
    `);
});

app.listen(PORT, () => {
    console.log(`App running at http://localhost:${PORT}`);
});
