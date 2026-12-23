# ShopEase — React + Express Shopping Cart

A responsive shopping cart application. Product data comes from DummyJSON through the Express backend. React calls only the Express API.

## Requirements
- Node.js (LTS)
- npm
- Internet connection (Express fetches products from https://dummyjson.com/products)

## Project structure
- `server/` Express REST API and in-memory cart
- `client/` React + Vite frontend, split into components

## Run the project

### 1. Start backend
Open terminal in the project root:
```bash
cd server
npm install
npm run dev
```
Backend: http://localhost:5000

### 2. Start frontend (new terminal)
```bash
cd client
npm install
npm run dev
```
Frontend: http://localhost:5173

## APIs
| Method | Endpoint | Description |
|---|---|---|
| GET | `/products` | Get all products |
| GET | `/products/:id` | Get product by ID |
| GET | `/products/search?q=phone` | Search products |
| POST | `/cart` | Add item to cart |
| GET | `/cart` | Get cart |
| PUT | `/cart/:id` | Update item quantity |
| DELETE | `/cart/:id` | Delete one cart item |
| DELETE | `/cart` | Clear cart |
| GET | `/cart/summary` | Get total item count and price |

## Example POST /cart JSON
```json
{
  "productId": 1,
  "title": "Essence Mascara Lash Princess",
  "price": 9.99,
  "thumbnail": "https://example.com/product.jpg"
}
```

## Notes
- Cart is in memory and resets when Express restarts. A persistent database can be added later.
- This is a demo cart; no checkout/payment integration is included.
- Frontend API base URL is in `client/src/services/api.js`.
