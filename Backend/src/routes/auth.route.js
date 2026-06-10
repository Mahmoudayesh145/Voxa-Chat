const express = require('express');
const router = express.Router();


router.get('/signup', (req, res) => {
    res.send("Hello i am from signup api");
});

router.get('/login', (req, res) => {
    res.send("Hello i am from login api");
});

router.get('/logout', (req, res) => {
    res.send("Hello i am from logout api");
});


module.exports = router;