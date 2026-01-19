require('dotenv').config();

// 1. import mongoose
const mongoose = require('mongoose')

dbstring = process.env.connectionString

//connect to mogodb database
mongoose.connect(dbstring).then(() => {
    console.log("Connected to Mongodb");
}).catch((err) => {
    console.log("Error " + err);
})