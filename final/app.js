require('dotenv').config();
const path = require('path');
const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const connectDB = require('./db');
const indexRoutes = require('./routes/index');
const adminRoutes = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 3000;

// EJS templates live in views/
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// CSS and images are served from public/
app.use(express.static(path.join(__dirname, 'public')));

// Read form fields into req.body
app.use(express.urlencoded({ extended: false }));

// Sessions must come before flash, because flash messages are stored in the session
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, sameSite: 'lax' }
}));
app.use(flash());

app.use('/', indexRoutes);
app.use('/admin', adminRoutes);

// Unknown URLs
app.use((req, res) => {
    res.status(404).render('404', { title: 'Page not found', message: 'Page not found' });
});

// Error handler (four parameters), registered last
app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).render('500', { title: 'Server error', message: 'Something went wrong' });
});

// Start listening only after the database is connected
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
});
