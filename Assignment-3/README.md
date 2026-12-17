# Assignment 3 — Making It Interactive: Cart, Validation, and Live Data

**Same reference site as Assignment 2:** AS Colour — Premium Blanks (https://www.ascolour.com).
The pages are the Assignment 2 pages (same Tailwind design), now made to work with plain JavaScript — no framework.

- Reference screenshots: [homepage](https://github.com/amnaherex/Web-Developement/blob/main/Assignment-2/screenshots/reference-home.png), [product page](https://github.com/amnaherex/Web-Developement/blob/main/Assignment-2/screenshots/reference-product.png)

## How to run

The product data is loaded with `fetch('products.json')`. Browsers block `fetch` on `file://` pages, so open the site through a local web server rather than double-clicking `index.html`:

```bash
# any one of these, from inside the assignment-3 folder
npx serve .
python -m http.server 8000      # then open http://localhost:8000
```

(or use the VS Code "Live Server" extension). No build step is needed — `css/output.css` is already compiled.

## What's here

| File | Purpose |
|---|---|
| `index.html` | Home page. The product grid is an empty `<div id="product-grid">` filled from `products.json` |
| `product.html` | Product detail page, filled from `products.json` using `product.html?id=N` |
| `cart.html` | Cart page: list, change quantity, remove, running total |
| `checkout.html` | Checkout form (name, email, phone, address) with regex validation |
| `products.json` | The 8 products (id, name, code, price, image, category, description, colours, sizes) |
| `js/cart.js` | Shared cart: array of items, add / setQty / remove / total, header count, toast |
| `js/shop.js` | `fetch` + render for the product grid and the product page, "Add to Cart" handlers |
| `js/cart-page.js` | Renders the cart page and handles quantity / remove buttons |
| `js/checkout.js` | Regular-expression validation and order summary |
| `css/output.css`, `tailwind.config.js`, `src/input.css` | Tailwind v3 (rebuilt so the new pages are included) |
| `FA24-BCS-017 Assignment 3 completion.pdf` | Completion report (requirement checklist, screenshots, console screenshot, code) |

## Requirements → where they are done

| Requirement | Implementation |
|---|---|
| Working "Add to Cart" + header count | `Cart.add()` in `js/cart.js`; click handlers in `js/shop.js`; the header badge `#cart-count` is updated from a `cart:change` event (DOM manipulation + event handling) |
| Cart page, quantity, remove, running total | `cart.html` + `js/cart-page.js`. Rows are built with `map`, removal uses `filter`, totals use `reduce`; the list is re-rendered after every change |
| Checkout validation with regular expressions | `js/checkout.js` — see the rules below. The form has `novalidate` and `submit` calls `preventDefault()`, so an invalid form can never be sent |
| Products loaded with Fetch | `loadProducts()` in `js/shop.js` (`async`/`await`, `response.ok` check, `try/catch` with an on-page error message) |

### Validation rules

| Field | Regular expression | Accepts |
|---|---|---|
| Name | `/^\p{L}[\p{L} .'-]{1,49}$/u` | Letters, spaces, `.` `'` `-`, 2–50 characters |
| Email | `/^[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/` | `name@domain.tld` |
| Phone | `/^\+?\d{7,15}$/` (after removing spaces, `-`, `(`, `)`) | `+92 300 1234567`, `0300-1234567` |
| Address | `/^(?=.*\p{L})(?=.*\d)[\p{L}\d\s.,#'/-]{8,120}$/u` | 8–120 characters with at least one letter and one number |

Errors appear under the field when the user leaves it, and on submit the first invalid field gets focus.

## Notes

- The cart is an in-memory array (`items` in `js/cart.js`). It is also copied to `localStorage` so it is not lost when you move between pages. If storage is blocked, the cart still works within a page.
- On `product.html` a size must be chosen before adding to the cart; the same product in a different colour or size is a separate cart line.
- Prices are numbers in `products.json`; money is formatted with `Intl.NumberFormat`.
- Text is escaped before it is put into `innerHTML`.
