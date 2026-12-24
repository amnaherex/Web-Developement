const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const router = express.Router();

// Home page: all products from the database
router.get('/', async (req, res) => {
    const products = await Product.find();
    res.render('index', { title: 'AS Colour - Premium Blanks', products });
});

// Product page
router.get('/products/:id', async (req, res) => {
    const { id } = req.params;
    // Check the ID format first, so findById never throws a CastError
    const product = mongoose.isObjectIdOrHexString(id) ? await Product.findById(id) : null;

    if (!product) {
        return res.status(404).render('404', { title: 'Product not found', message: 'Product not found' });
    }

    const related = await Product.find({ _id: { $ne: product._id } }).limit(4);
    res.render('product', { title: `${product.name} - AS Colour`, product, related });
});

module.exports = router;
