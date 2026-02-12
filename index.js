
//1.dependencies
const express = require('express');
const path = require('path');
const mongoose = require('mongoose')
require("dotenv").config();


const skywebsite = require('./routes/skywebsite')
const { error } = require('console');
// const { default: mongoose } = require('mongoose');
// const { error } = require('console');
//instasations
const app = express();
const port = 3000;
//configuration
mongoose.connect(process.env.DATABASE)
mongoose.connection
.once('open',()=>{
    console.log('Mongoose connection open')
})
.on('error',(error)=>{
    console.error(`Connection error:${error.message}`)
});

app.set('view engine','pug')
app.set('views',path.join(__dirname, 'views'))

//middle ware
app.use(express.urlencoded({extended:false}));
app.use(express.static(path.join(__dirname,'public')));


//routes
app.use('/', skywebsite)



app.use((req,res)=>{
    res.status(404).send('oops page not found')
});

//bootsraping a server
app.listen(port, ()=>{
    console.log('server running on port '+port)
})