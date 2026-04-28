const express = require('express');
const cookieParser = require('cookie-parser');
const path = require('path');

const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Serve the HTML form
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Calculator</title>
    </head>
    <body>
      <h2>Simple Calculator</h2>
      <form action="/calc" method="POST">
        <label>Number 1:</label>
        <input type="number" name="num1" min="1" required><br><br>
        
        <label>Number 2:</label>
        <input type="number" name="num2" min="1" required><br><br>
        
        <label>Operation:</label>
        <select name="operation" required>
          <option value="">--Select--</option>
          <option value="add">Addition</option>
          <option value="sub">Subtraction</option>
          <option value="mul">Multiplication</option>
          <option value="div">Division</option>
        </select><br><br>
        
        <button type="submit">Submit</button>
      </form>
    </body>
    </html>
  `);
});

// Handle calculation
app.post('/calc', (req, res) => {
  const { num1, num2, operation } = req.body;

  // Validation
  if (!num1 || !num2 || num1 <= 0 || num2 <= 0) {
    return res.send("Please enter the valid number");
  }
  if (!operation) {
    return res.send("You have not selected any formula");
  }

  // Store numbers in cookies (expire in 50 seconds)
  res.cookie('num1', num1, { maxAge: 50000 });
  res.cookie('num2', num2, { maxAge: 50000 });

  let result;
  switch (operation) {
    case 'add':
      result = Number(num1) + Number(num2);
      break;
    case 'sub':
      result = Number(num1) - Number(num2);
      break;
    case 'mul':
      result = Number(num1) * Number(num2);
      break;
    case 'div':
      if (Number(num2) === 0) {
        return res.send("Division by zero is not allowed");
      }
      result = Number(num1) / Number(num2);
      break;
    default:
      return res.send("Invalid operation selected");
  }

  res.send(`
    <h2>Calculation Result</h2>
    <p>Number 1: ${num1}</p>
    <p>Number 2: ${num2}</p>
    <p>Operation: ${operation}</p>
    <p>Result: ${result}</p>
  `);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
