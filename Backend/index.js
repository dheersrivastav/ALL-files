import express from 'express';

const app = express();
const port = 8080;

app.get('/', (req, res) => {
  res.json("Welcome on new page");
});

app.get('/api/products', (req, res) => {
  const Products = [
    { "id": 1, "name": "Wireless Headphones", "price": 99.99, "image": "https://via.placeholder.com/150" },
    { "id": 2, "name": "Smartwatch", "price": 149.99, "image": "https://via.placeholder.com/150" },
    { "id": 3, "name": "Gaming Mouse", "price": 59.99, "image": "https://via.placeholder.com/150" },
    { "id": 4, "name": "Mechanical Keyboard", "price": 129.99, "image": "https://via.placeholder.com/150" },
    { "id": 5, "name": "4K Monitor", "price": 349.99, "image": "https://via.placeholder.com/150" }
  ];

  // ✅ Fix: Correctly access the query parameter
  if (req.query.search) {
    const filterProducts = Products.filter(product =>
      product.name.includes(req.query.search)
    );
     res.send(filterProducts);
     return; // ✅ Ensure response is returned early
  }

  // ✅ Fix: Ensure this runs only when there is no search filter
  setTimeout(() => {
    res.json(Products);
  }, 3000);
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
