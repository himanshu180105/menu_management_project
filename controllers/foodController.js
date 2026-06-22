const Food = require('../models/Food');

exports.addFood = async (req, res) => {
    try {
        const { foodName, category, price, quantity, rating } = req.body;
        
        if (!foodName || !category || !price || !quantity) {
            return res.status(400).json({ 
                error: 'All fields (foodName, category, price, quantity) are required' 
            });
        }
        
        if (price <= 0 || quantity < 0) {
            return res.status(400).json({ 
                error: 'Price must be positive and quantity cannot be negative' 
            });
        }
        
        const newFood = new Food({
            foodName,
            category,
            price,
            quantity,
            rating: rating || 0
        });
        
        await newFood.save();
        
        res.status(201).json({
            message: ' Food added successfully',
            food: newFood
        });
    } catch (error) {
        res.status(500).json({ 
            error: 'Error adding food: ' + error.message 
        });
    }
};

exports.getAllFood = async (req, res) => {
    try {
        const foods = await Food.find();
        
        if (foods.length === 0) {
            return res.status(200).json({
                message: 'No food items found',
                foods: []
            });
        }
        
        res.status(200).json({
            total: foods.length,
            foods: foods
        });
    } catch (error) {
        res.status(500).json({ 
            error: 'Error fetching foods: ' + error.message 
        });
    }
};

exports.getFoodById = async (req, res) => {
    try {
        const { id } = req.params;
        
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'Invalid food ID format' });
        }
        
        const food = await Food.findById(id);
        
        if (!food) {
            return res.status(404).json({ error: 'Food not found' });
        }
        
        res.status(200).json(food);
    } catch (error) {
        res.status(500).json({ 
            error: 'Error fetching food: ' + error.message 
        });
    }
};

exports.updateFood = async (req, res) => {
    try {
        const { id } = req.params;
        const { foodName, category, price, quantity, rating } = req.body;
        
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'Invalid food ID format' });
        }
        
        if (price !== undefined && price <= 0) {
            return res.status(400).json({ error: 'Price must be positive' });
        }
        
        if (quantity !== undefined && quantity < 0) {
            return res.status(400).json({ error: 'Quantity cannot be negative' });
        }
        
        const updatedFood = await Food.findByIdAndUpdate(
            id,
            {
                foodName,
                category,
                price,
                quantity,
                rating
            },
            { new: true, runValidators: true }
        );
        
        if (!updatedFood) {
            return res.status(404).json({ error: 'Food not found' });
        }
        
        res.status(200).json({
            message: ' Food updated successfully',
            food: updatedFood
        });
    } catch (error) {
        res.status(500).json({ 
            error: 'Error updating food: ' + error.message 
        });
    }
};

exports.deleteFood = async (req, res) => {
    try {
        const { id } = req.params;
        
        if (!id.match(/^[0-9a-fA-F]{24}$/)) {
            return res.status(400).json({ error: 'Invalid food ID format' });
        }
        
        const deletedFood = await Food.findByIdAndDelete(id);
        
        if (!deletedFood) {
            return res.status(404).json({ error: 'Food not found' });
        }
        
        res.status(200).json({
            message: 'Food deleted successfully',
            food: deletedFood
        });
    } catch (error) {
        res.status(500).json({ 
            error: 'Error deleting food: ' + error.message 
        });
    }
};

exports.searchFood = async (req, res) => {
    try {
        const { name } = req.query;
        
        if (!name || name.trim() === '') {
            return res.status(400).json({ error: 'Search term required' });
        }
        
        const foods = await Food.find({
            foodName: { $regex: name, $options: 'i' }  // Case-insensitive search
        });
        
        res.status(200).json({
            searchTerm: name,
            results: foods.length,
            foods: foods
        });
    } catch (error) {
        res.status(500).json({ 
            error: 'Error searching: ' + error.message 
        });
    }
};

exports.sortByPrice = async (req, res) => {
    try {
        const { order } = req.query;  // 'asc' for ascending, 'desc' for descending
        
        // Validate sort order
        if (order && !['asc', 'desc'].includes(order)) {
            return res.status(400).json({ 
                error: 'Invalid sort order. Use "asc" or "desc"' 
            });
        }
        
        const sortOrder = order === 'desc' ? -1 : 1;
        
        const foods = await Food.find().sort({ price: sortOrder });
        
        res.status(200).json({
            sortedBy: `price ${order === 'desc' ? 'descending' : 'ascending'}`,
            total: foods.length,
            foods: foods
        });
    } catch (error) {
        res.status(500).json({ 
            error: 'Error sorting: ' + error.message 
        });
    }
};

exports.filterByCategory = async (req, res) => {
    try {
        const { category } = req.query;
        
        if (!category || category.trim() === '') {
            return res.status(400).json({ error: 'Category filter required' });
        }
        
        const foods = await Food.find({ category: category });
        
        res.status(200).json({
            category: category,
            results: foods.length,
            foods: foods
        });
    } catch (error) {
        res.status(500).json({ 
            error: 'Error filtering: ' + error.message 
        });
    }
};

exports.filterByRating = async (req, res) => {
    try {
        const { minRating } = req.query;
        
        if (!minRating) {
            return res.status(400).json({ error: 'Minimum rating required' });
        }
        
        const rating = parseFloat(minRating);
        
        if (isNaN(rating) || rating < 0 || rating > 5) {
            return res.status(400).json({ error: 'Rating must be between 0 and 5' });
        }
        
        const foods = await Food.find({ rating: { $gte: rating } }).sort({ rating: -1 });
        
        res.status(200).json({
            minRating: rating,
            results: foods.length,
            foods: foods
        });
    } catch (error) {
        res.status(500).json({ 
            error: 'Error filtering by rating: ' + error.message 
        });
    }
};

module.exports = exports;