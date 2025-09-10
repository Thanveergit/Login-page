var express = require("express");
var router = express.Router();

const credential = {
    email : "admin@gmail.com",
    password : "1234"
}

router.get('/',(req,res)=>{
    if (!req.session.user) {
        res.render('base')
        
    } else{
        res.redirect('/dashboard')
        
    }
});

router.post('/login',(req,res)=>{
     
    if(req.body.email == credential.email&&req.body.password == credential.password){
        req.session.user = req.body.email;
        res.redirect('/dashboard');
    }else{
        res.end("Invalid Username")
    }
});

//Route for dashboard
router.get('/dashboard',(req, res) => {
    if (!req.session.user) {
        res.redirect('/')
    } else{
        res.render('dashboard',{user:credential.email})
        
    }      
});


//route for logout
router.get('/logout',(req,res)=>{
    req.session.destroy(function(err){
        if(err){ 
            console.log(err);
            res.send("Error")
        }else{
            res.redirect('/')
        }
    })
});





module.exports=router