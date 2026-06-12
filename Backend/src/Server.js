const express = require('express');
const dotenv = require('dotenv');
const cookieParser = require("cookie-parser");
const connectDB = require('./lib/db.js');
dotenv.config();

const authRouter = require('./routes/auth.route.js');
const msgRouter = require('./routes/msg.route.js');

const app = express();

app.use(express.json());
app.use(cookieParser());

app.use('/api/auth', authRouter);
app.use('/api/messages', msgRouter);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("Server is running on port " + PORT)
    connectDB();
});