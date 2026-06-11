const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./lib/db.js');
dotenv.config();

const authRouter = require('./routes/auth.route.js');
const msgRouter = require('./routes/msg.route.js');

const app = express();

app.use(express.json());

app.use('/api/auth', authRouter);
app.use('/api/messages', msgRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("Server is running on port " + PORT)
    connectDB();
});