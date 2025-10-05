const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

// In-memory "baza" proizvoda
let products = [
    { id: 1, name: 'Laptop', price: 1000 },
    { id: 2, name: 'Phone', price: 500 }
];

// Osnovna ruta za /
app.get('/', (req, res) => {
    res.send('Welcome to Node.js Store!');
});

// READ: Dohvati sve proizvode
app.get('/products', (req, res) => {
    res.json(products);
});

// READ: Dohvati jedan proizvod
app.get('/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).send('Product not found');
    res.json(product);
});

// CREATE: Dodaj proizvod
app.post('/products', (req, res) => {
    const product = {
        id: products.length + 1,
        name: req.body.name,
        price: req.body.price
    };
    products.push(product);
    res.status(201).json(product);
});

// UPDATE: Ažuriraj proizvod
app.put('/products/:id', (req, res) => {
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (!product) return res.status(404).send('Product not found');
    product.name = req.body.name;
    product.price = req.body.price;
    res.json(product);
});

// DELETE: Obriši proizvod
app.delete('/products/:id', (req, res) => {
    const index = products.findIndex(p => p.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).send('Product not found');
    products.splice(index, 1);
    res.status(204).send();
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});