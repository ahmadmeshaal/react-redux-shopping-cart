# Assignment 1607: Redux Shopping Cart

Beginner implementation of point 10 from the Laravel and React e-commerce handout. The handout is saved in `assignment-attachment/1797322635.docx`.

## What it does

- Shows products from the Laravel API.
- Adds products to a Redux Toolkit cart. Adding a product twice increases its quantity.
- Lets you increase, decrease, or remove cart items.
- Shows each item's unit price and subtotal, plus the total cart price.
- Shows the total item count in the header.
- Saves cart contents in browser local storage, so a refresh keeps the cart.

## Run the React app

1. Start the Laravel API from `backend/` using the setup instructions for assignment 1606.
2. Open a terminal in `frontend/`.
3. Run `npm install`.
4. If your API uses a different address, create `frontend/.env` with `VITE_API_URL=http://127.0.0.1:8000/api` and replace the URL as needed.
5. Run `npm run dev` and open the local address printed by Vite.

The `backend/` source is included so the project has the products endpoint required by the cart. It is the beginner API solution from assignment 1606; this assignment focuses on the Redux cart.
