const express = require('express');
const app = express();
const port = process.env.PORT||7070;
const path = require('path');
const session = require("express-session");
const nocache = require('nocache')
const bodyparser = require('body-parser');
const{v4: uuidv4}=require("uuid");
const router = require('./router');

app.use(bodyparser.json())
app.use(bodyparser.urlencoded({extended:true}))
app.set('view engine','ejs');

//load static assets
app.use('/static',express.static(path.join(__dirname,'public')))
app.use('/assets',express.static(path.join(__dirname,'public/assets')))
app.use(nocache())

app.use(session({
    secret:'secret',
    resave:false,
    saveUninitialized:true
}));

app.use('/',router)


app.listen(port,()=>{
    console.log(`Listening to server on http://localhost:${port}`)});

  