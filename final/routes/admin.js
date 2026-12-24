const express = require('express');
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

// Product table with Edit and Delete is added in Task 6
router.get('/products', async (req, res) => {
    const total = await Product.countDocuments();
    res.render('admin/products', { title: 'Admin - Products', total, isAdmin: req.session.isAdmin });
});

module.exports = router;
