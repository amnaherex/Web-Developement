const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const router = express.Router();

// Personal numbers for roll number 17
const PAGE_SIZE = 5; // S = (17 mod 4) + 4
const LOW_STOCK = 7; // L = (17 mod 6) + 2

const SORTS = {
    newest: { createdAt: -1, _id: -1 },
    price_asc: { price: 1, _id: 1 },
    price_desc: { price: -1, _id: 1 }
};

// Put a backslash before regex special characters, so "(" is searched as plain text
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// A query value can be an array or object, so accept only strings
const asText = (value) => (typeof value === 'string' ? value.trim() : '');

// Home page: search, category filter, sort and pagination, all done by MongoDB
router.get('/', async (req, res) => {
    const q = asText(req.query.q);
    const category = asText(req.query.category);
    const sort = Object.hasOwn(SORTS, asText(req.query.sort)) ? req.query.sort.trim() : 'newest';

    const filter = {};
    if (q) filter.name = { $regex: escapeRegex(q), $options: 'i' };
    if (category) filter.category = category;

    const total = await Product.countDocuments(filter);
    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    // Invalid, 0 or negative becomes 1; too large becomes the last page
    const page = Math.min(Math.max(parseInt(req.query.page, 10) || 1, 1), totalPages);

    const products = await Product.find(filter)
        .sort(SORTS[sort])
        .skip((page - 1) * PAGE_SIZE)
        .limit(PAGE_SIZE);

    const categories = await Product.distinct('category');
    const collectionEmpty = (await Product.estimatedDocumentCount()) === 0;

    // Builds a page link that keeps q, category and sort
    const pageLink = (n) => '/?' + new URLSearchParams({ q, category, sort, page: n }) + '#products';

    res.render('index', {
        title: 'AS Colour - Premium Blanks',
        products, categories, collectionEmpty, total, totalPages, page, q, category, sort, pageLink,
        lowStock: LOW_STOCK
    });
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
