# Lab Final - AS Colour (Express + EJS)

- Name: Amna Amjad
- Roll number: FA24-BCS-017
- N = 17, P = 10, S = 5, L = 7

## Run
1. Copy `.env.example` to `.env` and set `PORT`, `MONGO_URI`, `ADMIN_PASSWORD`, `SESSION_SECRET`
2. `npm install`
3. `npm run seed` (inserts 10 products)
4. `npm start`, then open http://localhost:3000

## Routes
- `GET /?q=&category=&sort=&page=` - home page with search, filter, sort and pagination
- `GET /products/:id` - product page (404 if invalid or missing)
- `GET /admin/login` - login form
- `POST /admin/login` - check password
- `POST /admin/logout` - destroy session
- `GET /admin/products` - product table (login required)
- `GET /admin/products/new` - add form
- `POST /admin/products` - create product
- `GET /admin/products/:id/edit` - edit form
- `POST /admin/products/:id` - update product
- `POST /admin/products/:id/delete` - delete product
- Any other URL - 404 page

## Files changed (Task 1)
- Added: `app.js`, `routes/index.js`, `seed.js`, `.env.example`, `.gitignore`
- `index.html` -> `views/index.ejs`; `product.html` -> `views/product.ejs`
- Added: `views/partials/header.ejs`, `views/partials/footer.ejs`
- `css/`, `images/` -> `public/`
- Edited: `package.json`, `package-lock.json`, `tailwind.config.js`, `README.md`
- Removed: Assignment 2 report PDF

## Files changed (Task 2)
- Added: `db.js`, `models/Product.js`
- Edited: `app.js`, `seed.js`, `.env.example`, `README.md`

## Files changed (Task 3)
- Added: `views/404.ejs`, `views/500.ejs`
- Edited: `routes/index.js`, `app.js`, `views/index.ejs`, `views/product.ejs`, `public/css/output.css`, `README.md`

## Files changed (Task 4)
- Edited: `routes/index.js`, `views/index.ejs`, `public/css/output.css`, `README.md`

## Files changed (Task 5)
- Added: `routes/admin.js`, `middleware/requireAdmin.js`, `views/admin/login.ejs`, `views/admin/products.ejs`, `views/partials/admin-bar.ejs`
- Edited: `app.js`, `.env.example`, `package.json`, `package-lock.json`, `public/css/output.css`, `README.md`

## Files changed (Task 6)
- Added: `views/admin/form.ejs`
- Edited: `routes/admin.js`, `views/admin/products.ejs`, `public/css/output.css`, `README.md`

## AI tools used
- Claude
