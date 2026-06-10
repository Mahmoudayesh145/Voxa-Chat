const express = require('express');
const dotenv = require('dotenv');
const path = require('path');
dotenv.config();

const authRouter = require('./routes/auth.route.js');
const msgRouter = require('./routes/msg.route.js');

const app = express();

app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api/messages', msgRouter);

// Serve frontend static build files
app.use(express.static(path.join(__dirname, '../../build')));

// Fallback all other routes to React's index.html
app.get(/.*/, (req, res) => {
    res.sendFile(path.join(__dirname, '../../build/index.html'));
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("Server is running on port " + PORT);
});