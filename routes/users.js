var express = require('express');
var router = express.Router();
var User = require('../models/users');
var bcrypt = require('bcryptjs');
var nodemailer = require('nodemailer');
var jwt = require('jsonwebtoken')

/* GET users listing. */
router.get('/allUsers', (req, res) => {
  User.find({})
    .then((data) => res.send(data))
    .catch((err) => res.send(err));
})

//post method or method for REGISTRATION
router.post('/registration', (req, res) => {
  var newUser = new User();
  User.findOne({ username: req.body.username })
    .then(async (data) => {
      if (data) {
        res.send({ status: "User already exists" })
      }
      else {
        newUser.username = req.body.username;
        newUser.password =await bcrypt.hash (req.body.password,10);
        newUser.email = req.body.email;
        newUser.phone = req.body.phone;
        newUser.role = req.body.role;

        var transporter = nodemailer.createTransport({
          service:'gmail',
          auth:{
            user:"saikeerthi8888@gmail.com",
            pass:"rmyn invv ewrm pgmc"
          }
        })
        var mailOptions = {
          from: "saikeerthi8888@gmail.com",
          to: `${req.body.email}`,
          subject:"Registration Successful with DRF",
          text:`Hey ${req.body.username} your registration is successful \n your password is ${req.body.password}`
        }
        transporter.sendMail(mailOptions, function(err, info){
          if(err){
            console.log(err)
          }
          else{
            console.log("Email sent "+info)
          }
        })

        newUser.save()
          .then((data) => res.send({ status: "User Registration Successful" }))
          .catch((err) => res.send({ status: "Something Went Wrong" }))
     
        }

    })
})

//Login page
router.post("/login", (req, res) => {
  User.findOne({ username: req.body.username })
    .then(async (data) => {
      if (data) {
        if (await bcrypt.compare(req.body.password, data.password)) {
          const token = jwt.sign({userId:data._id}, "process.env.secret", {expiresIn:'1h'})
          if(data.role=="user"){
            res.send({status: "Login Success", role:"user", id:data._id, token:token})
          }
          else{
            res.send({status:"Login Success", role:"admin", id:data._id, token:token})
          }
        }
        else {
          res.send({ status: "Username or password incorrect" })
        }
      }
      else {
        res.send({ status: "User not found" })
      }
    })
})

module.exports = router;
