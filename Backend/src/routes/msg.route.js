const express = require('express');

const router = express.Router();

router.get('/send', (req, res) => {
    res.send("Hello i am from send api");
});

router.get('/receive', (req, res) => {
    res.send("Hello i am from receive api");
});

module.exports = router;