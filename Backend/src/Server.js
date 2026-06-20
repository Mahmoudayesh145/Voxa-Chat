if (!global.crypto) {
    global.crypto = require('crypto');
}
const express = require('express');
const dotenv = require('dotenv');
const cookieParser = require("cookie-parser");
const connectDB = require('./lib/db.js');
const cors = require('cors');
dotenv.config();

const authRouter = require('./routes/auth.route.js');
const msgRouter = require('./routes/msg.route.js');
const adminRouter = require('./routes/admin.route.js');

const { app, server } = require('./lib/socket.js');

app.use(express.json());
app.use(cookieParser());
app.use(cors({
    origin: [
        "http://localhost:3000",
        process.env.CLIENT_URL
    ],
    credentials: true
}));
app.use('/api/auth', authRouter);
app.use('/api/messages', msgRouter);
app.use('/api/admin', adminRouter);

app.use((req, res) => {
    res.status(404).json({
        status: "failed",
        message: `Wrong request, cannot find ${req.originalUrl} on this server with method ${req.method}`
    });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
    console.log("Server is running on port " + PORT)
    connectDB();
});