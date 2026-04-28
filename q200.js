const express = require('express');
const cookieParser = require('cookie-parser');
const path = require('path');

const app = express();
app.use(cookieParser());

// Serve the HTML file
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Handle feedback submission
app.get('/submit', (req, res) => {
  const { name, email, message, r } = req.query;

  if (!name || !email || !message || !rating) {
    return res.send("All fields are required!");
  }                 
  const feedback = { name, email, message, r };

  // Store feedback in cookie (expires in 10 seconds)
  res.cookie('feedback', JSON.stringify(feedback), { maxAge: 10000 });

  res.send(`
    <h3>Thank you for your feedback!</h3>
    <a href="/feedback">View Feedback Details</a>
  `);
});

// Display feedback details from cookie
app.get('/feedback', (req, res) => {
  const feedback = req.cookies.feedback;

  if (!feedback) {
    return res.send("No feedback found or cookie expired.");
  }

  const data = JSON.parse(feedback);

  res.send(`
    <h2>Feedback Details</h2>
    <p><strong>Name:</strong> ${data.name}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    <p><strong>Message:</strong> ${data.message}</p>
    <p><strong>Rating:</strong> ${data.r}</p>
    <a href="/logout">Logout</a>
  `);
});

// Logout clears cookie and redirects to home
app.get('/logout', (req, res) => {
  res.clearCookie('feedback');
  res.redirect('/');
});

const PORT = 3002;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
