require('dotenv').config()
const mongoose = require('mongoose');
let ConnectionString = "mongodb+srv://aakashmishra357:Aakash123@cluster0.lymaflu.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

module.exports = function(){

    mongoose.connect(ConnectionString);

    let mongodb = mongoose.connection;

    mongodb.on('error', console.error.bind(console, 'Connection Error: '));
    mongodb.once('open', ()=>{
        console.log('====> Connected to MongoDB.');
    })

    return mongodb;
}