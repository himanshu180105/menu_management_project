const express = require('express');
const router = express.Router();
const foodController = require('../controllers/foodController');


router.post('/add', foodController.addFood);

router.get('/all', foodController.getAllFood);

router.get('/:id', foodController.getFoodById);

router.put('/update/:id', foodController.updateFood);

router.delete('/delete/:id', foodController.deleteFood);


router.get('/search/name', foodController.searchFood);

router.get('/sort/price', foodController.sortByPrice);

router.get('/filter/category', foodController.filterByCategory);

router.get('/filter/rating', foodController.filterByRating);

module.exports = router;