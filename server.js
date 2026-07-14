const express = require("express");
const dotenv = require('dotenv').config({quiet : true});

const app = express();
const port = process.env.PORT || 5000;

require('./scheduler/scheduler1');
require('./scheduler/schedular2');

app.use(express.json());
app.listen(port,()=>{
    console.log(`Running on Port - ${port}`)
})