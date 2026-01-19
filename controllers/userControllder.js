const user = require("../models/userMoldal")
const Testimoney = require("../models/testimoney")
const bycript = require("bcrypt")
const jwt = require('jsonwebtoken')

exports.registerUser = async (req, res) => {
    console.log("Inside Register User");
    console.log(req.body);
    const { username, email, password } = req.body
    try {
        const existsuser = await user.findOne({ email })
        if (existsuser) {
            console.log("User already exists");
            res.status(401).json({ message: "User already exixts with the email" })
        }
        else {
            const encrptPassword = await bycript.hash(password, 10)
            console.log(encrptPassword);
            const newUser = new user({ username, email, password: encrptPassword });
            await newUser.save();
            res.status(201).json({ message: "Registration Successfull", newUser })
        }
    } catch (err) {
        res.status(500).json({ message: "Error registaring User", err: err.message })
    }
}

exports.loginUser = async (req, res) => {
    console.log("Inside Login User");
    console.log(req.body);
    const { email, password } = req.body;
    try {
        const existsUser = await user.findOne({ email });
        if (existsUser) {
            const currentPassword = await bycript.compare(password, existsUser.password)
            const token = jwt.sign({ email: existsUser.email, role: existsUser.role }, process.env.jwtKey)
            if (currentPassword) {
                res.status(200).json({ message: "Login Successful", user: existsUser, token });
            } else {
                res.status(401).json({ message: "Invalid password" })
            }
        } else {
            console.log("User not found");
            res.status(404).json({ message: "User not found" });
        }
    } catch (err) {
        console.error("Error logging in user:", err);
        res.status(500).json({ message: "Error logging in user", error: err.message });
    }
};

exports.addTestimoney = async (req, res) => { 
  console.log("Inside Add Testimoney"); 

  const { name, email, message } = req.body;
  console.log(name, email, message);

  try {
    const newTestimoney = new Testimoney({name,email,message });
    await newTestimoney.save();
    res.status(200).json({message: "Testimoney Added Successfully",newTestimoney});
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};

exports.getTestimoney = async (req,res)=>{
    try {
    console.log("inside Get Testimoney");
    const testimoney = await Testimoney.find()
    res.status(200).json(testimoney);
  } catch (err) {
    res.status(500).json(err);
  }
}