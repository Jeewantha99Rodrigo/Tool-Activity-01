const express = require('express');
const app = express();
const port = 3001;

app.use(express.urlencoded({ extended: true }));

let storedName = "";

app.get('/', (req, res) => {
    res.send(`
        <form action="/submit" method="POST">
            <label>Enter Name:</label>
            <input type="text" name="userName">
            <button type="submit">Submit</button>
        </form>
    `);
});

app.post('/submit', (req, res) => {
    storedName = req.body.userName; 
    res.redirect('/display'); 
});

app.get('/display', (req, res) => {
    res.send(`<h1>The name is: ${storedName}</h1>`);
});

app.listen(port, () => {
    console.log(`Server started at http://localhost:${port}`);
});