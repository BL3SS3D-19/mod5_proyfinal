const express = require("express");
const app = express();
const User = require("./user");
app.use(express.json());

app.get('/api/hello', (req, res) => {
    res.json({ message: "Hello World" });
});

app.post('/api/echo/', (req, res) => {
    const mensaje = req.body;
    res.json({ mensaje });
})

app.post('/api/users', async (req, res) => {
    const { name, email } = req.body;
    try {
        const user = new User({ name, email });
        await user.save();
        res.status(201).json(user);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
})


app.get('/api/users', async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
})

//Codigo minimo para pasar la prueba del TDD
app.get('/api/greeting', (req, res) => {
    res.status(200).send('Good Morning, have a nice day!');
})








module.exports = app;