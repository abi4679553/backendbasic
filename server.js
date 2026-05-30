require('dotenv').config();
const express = require("express")
const listen = require("./lconfig/Listen")
const mongoose = require('mongoose')
const connectDB = require('./lconfig/database');

const app = express();




for(i=0;i<=5;i++){
    console.log("value:",i)
}

app.get('/',(req,res)=>{
    res.send(i)
})

listen(app);
connectDB(mongoose);
