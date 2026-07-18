const mongoose = require('mongoose');

async function connectDB() {
    await mongoose.connect('mongodb://localhost:27017/practice');

    console.log('connected to DB ')
}

module.exports =  connectDB