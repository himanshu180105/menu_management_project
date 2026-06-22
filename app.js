const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const foodRoutes = require('./routes/foodRoutes');

app.set('view engine', 'ejs');
app.set('views', './views');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/food_db')
    .then(() => console.log('✅ MongoDB Connected Successfully'))
    .catch(err => console.log('❌ MongoDB Error:', err.message));

app.use('/api/food', foodRoutes);

app.get('/', (req, res) => {
    res.render('index');
});

app.get('/add-food', (req, res) => {
    res.render('addFood');
});

app.get('/edit-food/:id', (req, res) => {
    res.render('editFood', { foodId: req.params.id });
});

app.get('/api', (req, res) => {
    res.json({
        message: '🍕 Food Management API',
        version: '1.0.0',
        documentation: '/api/docs',
        endpoints: {
            create: 'POST /api/food/add',
            readAll: 'GET /api/food/all',
            readById: 'GET /api/food/:id',
            update: 'PUT /api/food/update/:id',
            delete: 'DELETE /api/food/delete/:id',
            search: 'GET /api/food/search/name?name=pizza',
            sortByPrice: 'GET /api/food/sort/price?order=asc',
            filterCategory: 'GET /api/food/filter/category?category=Dessert',
            filterRating: 'GET /api/food/filter/rating?minRating=4'
        }
    });
});

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(err.status || 500).json({
        error: err.message || 'Internal Server Error'
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📡 Visit: http://localhost:${PORT}`);
    console.log(`📚 API Docs: http://localhost:${PORT}/api`);
});

module.exports = app;