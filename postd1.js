const express = require("express");
const app = express();

app.use(express.urlencoded({extended: true}));
app.use(express.static('public'));

app.get("/", (req, res) => {
    res.send(`
<!DOCTYPE html>
<html>
<head><title>Login</title></head>
<body>
    <h2>Login</h2>
    <form action="/login" method="post">
        Username: <input type="text" name="uname" required><br><br>
        Password: <input type="password" name="pwd" required><br><br>
        <input type="submit" value="Login">
    </form>
</body>
</html>
    `);
});

app.post("/login", (req, res) => {
    const { uname, pwd } = req.body;
    
    if (uname === "admin" && pwd === "123") {
        res.send(`<!DOCTYPE html><html><body>
            <h2 style="color: green;">Login successful! Welcome ${uname}</h2>
            <a href="/" style="color: blue;">Logout</a>
        </body></html>`);
    } else {
        res.send(`<!DOCTYPE html><html><body>
            <h2 style="color: red;">Invalid credentials! Try again.</h2>
            <a href="/" style="color: blue;">Back to Login</a>
        </body></html>`);
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
