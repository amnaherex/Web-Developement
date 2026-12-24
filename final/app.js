require('dotenv').config();
const path = require('path');
const express = require('express');
const connectDB = require('./db');
const indexRoutes = require('./routes/index');

const app = express();
const PORT = process.env.PORT || 3000;

// EJS templates live in views/
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// CSS and images are served from public/
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRoutes);

// Start listening only after the database is connected
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
    });
});
