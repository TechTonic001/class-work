const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import routes
const authRoutes = require('./routes/authRoutes');

const app = express();
app.use(express.json());
app.use(cors());

const Port = process.env.PORT || 3000;
const uri = process.env.URI;

mongoose.connect(uri)
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((err) => {
        console.log(err);
    })

// Routes
app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.use('/api/auth', authRoutes);

app.listen(Port, () => {
    console.log(`app is currently on localhost:${Port}`)
})