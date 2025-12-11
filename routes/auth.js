const authCtr = require("../controller/authController");
const express = require('express');
const session = require('express-session');
const router = express.Router();


//register
router.get('/register', (req,res) => {
    res.render('register')
})
router.post('/register', authCtr.register);


//login
router.get('/login',(req,res) => {
    res.render('login')
})

router.post('/login', authCtr.login)


router.get('/logout', (req,res) => {
    req.session.destroy((err) => {
        res.redirect('/users/login')
    })
})



router.get('/logout', authCtr.logout)

router.get('/profile', authCtr.profile);

module.exports = router;