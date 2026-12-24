const express = require('express');
const router = express.Router();

// Home page
router.get('/', (req, res) => {
    res.render('index', { title: 'AS Colour - Premium Blanks' });
});

// Product page (product data from MongoDB comes in Task 3)
router.get('/products/:id', (req, res) => {
    res.render('product', { title: "Wo's Organic Collegiate Tank - AS Colour" });
});

module.exports = router;
