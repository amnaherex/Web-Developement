# Assignment 4: A Real Backend (API, Database and Login)

## Reference site
Same reference site as Assignment 2.

- Name: AS Colour, Premium Blanks
- URL: https://www.ascolour.com
- Screenshots: [homepage](https://github.com/amnaherex/Web-Developement/blob/main/Assignment-2/screenshots/reference-home.png), [product page](https://github.com/amnaherex/Web-Developement/blob/main/Assignment-2/screenshots/reference-product.png)

## What's here

| File / folder | Purpose |
|---|---|
| client/ | Frontend: home, product, cart, checkout, login and register pages |
| client/js/ | Calls the API with `fetch` |
| server/server.js | Starts Express, connects MongoDB, sets up sessions |
| server/models/ | User, Product and Order |
| server/routes/api/ | Products, auth and order routes |
| server/middlewares/ | Request logger and login check |
| server/seed.js | Puts the 8 products into the database |
| FA24-BCS-017 Assignment 4 completion.pdf | Checklist and screenshots |

## Stack
Node.js, Express, MongoDB (Mongoose), bcryptjs, express-session, Tailwind CSS v3.

## API

| Method and route | Use | Status codes |
|---|---|---|
| GET /api/products | List products | 200 |
| GET /api/products/:id | One product | 200, 404 |
| POST /api/auth/register | Create account | 201, 400 |
| POST /api/auth/login | Log in | 200, 401 |
| POST /api/auth/logout | Log out | 200 |
| GET /api/auth/me | Who is logged in | 200, 401 |
| POST /api/orders | Place order (login needed) | 201, 400, 401 |

Passwords are hashed with bcrypt. The order price and total come from the database, not the browser.

## Run
Needs Node.js 22 or newer and MongoDB running locally (database `ascolour`, created automatically).

    cd server
    npm install
    npm run seed     (first time only)
    npm start

Open http://localhost:3000. Do not use Live Server, because it cannot run the API.
