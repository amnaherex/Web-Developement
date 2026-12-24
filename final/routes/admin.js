const express = require('express');
const mongoose = require('mongoose');
const Product = require('../models/Product');
const requireAdmin = require('../middleware/requireAdmin');
const router = express.Router();

const showLogin = (res, error) => res.render('admin/login', { title: 'Admin Login', error });

// The login routes come before requireAdmin, so they stay public
router.get('/login', (req, res) => {
    if (req.session.isAdmin) return res.redirect('/admin/products');
    showLogin(res, req.flash('error')[0]);
});

router.post('/login', (req, res, next) => {
    const password = req.body?.password;
    if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) {
        res.status(401);
        return showLogin(res, 'Incorrect password');
    }
    // A new session ID on login protects against session fixation
    req.session.regenerate((err) => {
        if (err) return next(err);
        req.session.isAdmin = true;
        res.redirect('/admin/products');
    });
});

// Every route below this line needs a logged-in admin
router.use(requireAdmin);

router.post('/logout', (req, res, next) => {
    req.session.destroy((err) => {
        if (err) return next(err);
        res.clearCookie('connect.sid');
        res.redirect('/admin/login');
    });
});

// Show the Logout button and flash messages on the pages below
router.use((req, res, next) => {
    res.locals.isAdmin = true;
    next();
});

const CATEGORIES = Product.schema.path('category').enumValues;

// Take only the fields the form is allowed to change
function formData(body = {}) {
    const { name, price, category, image, description, stock } = body;
    const data = { name, price, category, image, description };
    if (stock !== '') data.stock = stock; // blank stock: keep the default / old value
    return data;
}

function showForm(res, { heading, action, values, errors = [] }) {
    res.render('admin/form', { title: heading, heading, action, values, errors, categories: CATEGORIES });
}

// All validation messages for the submitted values
function errorMessages(data, err) {
    const result = new Product(data).validateSync() || err;
    return result.errors ? Object.values(result.errors).map((e) => e.message) : [result.message];
}

const isBadInput = (err) => err.name === 'ValidationError' || err.name === 'CastError';

const notFound = (res) =>
    res.status(404).render('404', { title: 'Product not found', message: 'Product not found' });

// Invalid IDs get the 404 page for every route that has :id
router.param('id', (req, res, next, id) => {
    if (!mongoose.isObjectIdOrHexString(id)) return notFound(res);
    next();
});

router.get('/products', async (req, res) => {
    const products = await Product.find().sort({ createdAt: -1, _id: -1 });
    res.render('admin/products', { title: 'Admin - Products', products, success: req.flash('success')[0] });
});

router.get('/products/new', (req, res) => {
    showForm(res, { heading: 'Add product', action: '/admin/products', values: {} });
});

router.post('/products', async (req, res) => {
    const data = formData(req.body);
    try {
        await Product.create(data);
    } catch (err) {
        if (!isBadInput(err)) throw err;
        res.status(422);
        return showForm(res, {
            heading: 'Add product', action: '/admin/products',
            values: req.body, errors: errorMessages(data, err)
        });
    }
    req.flash('success', 'Product created');
    res.redirect('/admin/products'); // post/redirect/get
});

router.get('/products/:id/edit', async (req, res) => {
    const product = await Product.findById(req.params.id);
    if (!product) return notFound(res);
    showForm(res, { heading: 'Edit product', action: `/admin/products/${product._id}`, values: product });
});

router.post('/products/:id', async (req, res) => {
    const { id } = req.params;
    const data = formData(req.body);
    if (!(await Product.exists({ _id: id }))) return notFound(res);
    try {
        await Product.findByIdAndUpdate(id, data, { runValidators: true });
    } catch (err) {
        if (!isBadInput(err)) throw err;
        res.status(422);
        return showForm(res, {
            heading: 'Edit product', action: `/admin/products/${id}`,
            values: req.body, errors: errorMessages(data, err)
        });
    }
    req.flash('success', 'Product updated');
    res.redirect('/admin/products');
});

router.post('/products/:id/delete', async (req, res) => {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return notFound(res);
    req.flash('success', 'Product deleted');
    res.redirect('/admin/products');
});

module.exports = router;
