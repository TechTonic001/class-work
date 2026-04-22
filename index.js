const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();


const app = express();
app.use(express.json());




const Port = process.env.PORT || 3000;
const uri = process.env.URI;


mongoose.connect(uri)
    .then(() => {
        console.log('Connected to MongoDB');
    })
    .catch((err) => {
        console.log(err);
    })



app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.listen(Port, () => {
    console.log(`app iis curenntky on localhost:${Port}`)
})