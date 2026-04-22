const router = require("express").Router();
const Student = require("../models/Student");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const auth = require("../middleware/auth");

// const auth = require("../middleware/auth");
// const Student = require("../models/Student");

/* Get Logged In User Profile */
router.get("/profile", auth, async (req, res) => {
  try {
    const user = await Student.findById(req.user).select("-password");

    if (!user) {
      return res.status(404).json({ msg: "User Not Found" });
    }

    res.json(user);

  } catch (error) {
    res.status(500).json({ msg: "Server Error" });
  }
});
// REGISTER
router.post("/register", async(req,res)=>{
    const {name,email,password,course} = req.body;

    try{
        let user = await Student.findOne({email});
        if(user) return res.status(400).json({msg:"Email already exists"});

        const hashed = await bcrypt.hash(password,10);

        user = new Student({
            name,
            email,
            password:hashed,
            course
        });

        await user.save();
        res.json({msg:"Registered Successfully"});
    }catch(err){
        res.status(500).json(err);
    }
});


// LOGIN
router.post("/login", async(req,res)=>{
    const {email,password} = req.body;

    try{
        const user = await Student.findOne({email});
        if(!user) return res.status(400).json({msg:"Invalid Credentials"});

        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch) return res.status(400).json({msg:"Invalid Credentials"});

        const token = jwt.sign({id:user._id}, process.env.JWT_SECRET,{expiresIn:"1d"});

        res.json({
            token,
            user
        });

    }catch(err){
        res.status(500).json(err);
    }
});


// UPDATE PASSWORD
router.put("/update-password", auth, async(req,res)=>{
    const {oldPassword,newPassword} = req.body;

    try{
        const user = await Student.findById(req.user);

        const isMatch = await bcrypt.compare(oldPassword,user.password);

        if(!isMatch) return res.status(400).json({msg:"Wrong Old Password"});

        user.password = await bcrypt.hash(newPassword,10);

        await user.save();

        res.json({msg:"Password Updated"});
    }catch(err){
        res.status(500).json(err);
    }
});


// UPDATE COURSE
router.put("/update-course", auth, async(req,res)=>{
    const {course} = req.body;

    try{
        await Student.findByIdAndUpdate(req.user,{course});
        res.json({msg:"Course Updated"});
    }catch(err){
        res.status(500).json(err);
    }
});

module.exports = router;