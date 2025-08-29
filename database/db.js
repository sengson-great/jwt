const mongoose = require('mongoose');

try {
    mongoose.connect('mongodb://localhost:27017/ecommerce');
    console.log('Database connected successfully');
} catch (error) {
    console.error('Database connection error:', error); 
}