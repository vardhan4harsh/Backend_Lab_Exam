//URL Shortening Service
//POST /shortURL Accept a long URL and return a shortened URL
//GET /:shortId Redirect to the original URL and increment access count
//PATCH /:shortId Allow updating the long URL or access count

require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const urlRoutes = require('./routes/urlRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());//for middleqare

mongoose.connect(process.env.MONGODB_URI)//db
    .then(() => console.log('✅ Connected to MongoDB'))
    .catch((err) => console.error(' MongoDB connection error:', err));

app.use('/', urlRoutes);//routes

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);});