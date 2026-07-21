# MyShop - React E-commerce Application

A modern and responsive e-commerce web application built with React. Users can browse products, search, filter, sort, add products to cart, manage wishlist items, and complete checkout flow.

The application is designed with a clean UI, responsive layout, and modern frontend practices.

---

## 🚀 Project Overview

**MyShop** is a frontend e-commerce website where users can:

- Browse available products
- Search products by name
- Filter products by category
- Sort products by price and name
- View complete product details
- Add products to cart
- Increase/decrease cart quantity
- Remove products from cart
- Add/remove wishlist items
- Checkout products
- Navigate through pages with pagination

The project focuses on React fundamentals, state management, API integration, reusable components, and responsive design.

---

# ✨ Features

## 1. Product Listing

Users can view all available products in a responsive grid layout.

Features:

- Product cards
- Product image
- Product title
- Product price
- View details button
- Add to cart button
- Add to wishlist button

---

## 2. Search Functionality

Users can search products using the search bar.

Example:

```
Search:
Laptop

Result:
Only laptop related products will appear
```

---

## 3. Category Filter

Users can filter products according to categories.

Example:

```
Category:
Beauty

Result:
Only beauty products are displayed
```

---

## 4. Product Sorting

Products can be sorted using:

- Price Low to High
- Price High to Low
- Name A-Z
- Name Z-A

---

## 5. Product Details Page

Each product has a dedicated details page.

It displays:

- Product image
- Product title
- Description
- Price
- Category
- Brand
- Add to cart button
- Add to wishlist button

---

## 6. Shopping Cart

Cart functionality includes:

- Add product to cart
- Increase quantity
- Decrease quantity
- Remove product
- Automatic price calculation
- Checkout navigation

Example:

```
Product Price × Quantity = Subtotal

All products subtotal = Total Price
```

---

## 7. Wishlist System

Users can save favorite products.

Features:

- Add product to wishlist
- View wishlist
- Remove product from wishlist
- Open product details

---

## 8. Checkout Page

Checkout contains:

Customer Information:

- Full Name
- Email
- Phone Number
- Shipping Address

Order Summary:

- Product list
- Quantity
- Product price
- Total amount

---

## 9. Pagination

Products are divided into multiple pages for better user experience.

---

## 10. Responsive Design

The website works on:

- Mobile devices
- Tablets
- Laptops
- Desktop screens

Responsive layouts are created using Tailwind CSS.

---

# 🛠 Technologies Used

## Frontend

### React JS

Used for building reusable UI components.

---

### React Router

Used for page navigation.

Pages:

```
/
 /products
 /products/:id
 /cart
 /wishlist
 /checkout
```

---

### Redux Toolkit

Used for global state management.

Managed states:

```
Cart State
Wishlist State
```

---

### Tailwind CSS

Used for:

- Responsive design
- Modern styling
- Layout management

---

### React Icons

Used for UI icons.

Examples:

- Shopping cart
- Heart
- Search
- Menu
- Delete icons

---

### Axios

Used for API requests.

---

### React Toastify

Used for notifications.

Examples:

```
Added to Cart 🛒

Added to Wishlist ❤️

Removed from Cart
```

---

### React Spinners

Used for loading indicators.

---

# 📂 Project Folder Structure

```
src
│
├── components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── Loader.jsx
│   ├── ProductCard.jsx
│   ├── SearchBar.jsx
│   ├── CategoryFilter.jsx
│   ├── SortProducts.jsx
│   └── Pagination.jsx
│
├── pages
│   ├── Home.jsx
│   ├── Products.jsx
│   ├── ProductDetails.jsx
│   ├── Cart.jsx
│   ├── Wishlist.jsx
│   ├── Checkout.jsx
│   └── NotFound.jsx
│
├── redux
│   ├── store.js
│   ├── cartSlice.js
│   └── wishlistSlice.js
│
├── services
│   └── api.js
│
├── layouts
│   └── MainLayout.jsx
│
├── App.jsx
└── main.jsx
```

---

# 🔄 Application Workflow

## 1. Application Start

When the user opens the website:

```
main.jsx
      |
      ↓
Redux Provider
      |
      ↓
App.jsx
      |
      ↓
Router
      |
      ↓
MainLayout
      |
      ↓
Navbar + Page + Footer
```

---

# Product Data Flow

```
Products Page

      |
      ↓

api.js

      |
      ↓

DummyJSON API

      |
      ↓

Products State

      |
      ↓

ProductCard Components
```

---

# Redux Cart Flow

When user clicks:

```
Add To Cart Button
          |
          ↓
dispatch(addToCart(product))
          |
          ↓
cartSlice
          |
          ↓
Redux Store
          |
          ↓
Navbar Cart Count Updates
```

---

# Redux Wishlist Flow

```
Add Wishlist Button

        |
        ↓

dispatch(addToWishlist())

        |
        ↓

wishlistSlice

        |
        ↓

Redux Store

        |
        ↓

Wishlist Page Updates
```

---

# API Used

Products are fetched from:

```
https://dummyjson.com/products
```

API provides:

- Product images
- Product title
- Description
- Price
- Category
- Brand

---

# ⚙️ Installation Guide

## Step 1: Clone Repository

```
git clone your-repository-url
```

---

## Step 2: Go Inside Project

```
cd MyShop
```

---

## Step 3: Install Dependencies

```
npm install
```

---

## Step 4: Start Development Server

```
npm run dev
```

Application will run on:

```
http://localhost:5173
```

---

# Production Build

To create production build:

```
npm run build
```

To preview build:

```
npm run preview
```

---

# User Guide

## Shopping Products

1. Open Products page
2. Browse products
3. Use search/filter/sort options
4. Click View Details for more information

---

## Add Product To Cart

1. Click "Add To Cart"
2. Product is stored in Redux state
3. Cart count updates automatically

---

## Manage Cart

Inside cart:

- Increase quantity using +
- Decrease quantity using -
- Remove unwanted items
- Continue to checkout

---

## Wishlist Usage

1. Click heart icon
2. Product saves into wishlist
3. Open wishlist page
4. Remove items anytime

---

# Future Improvements

Possible future features:

- User authentication
- Payment integration
- Backend API
- Database connection
- Order history
- User profile
- Product reviews
- Admin dashboard
- Dark mode

---

# Author

Created by:

**Muhammad Faizan**

Developer

---

# License

This project is created for learning and portfolio purposes.

---

## Thank You

Thank you for visiting MyShop.

Happy Shopping 🛒
