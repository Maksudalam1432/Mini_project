import generatetoken from "../config/token.js";
import User from "../model/user.js";
import bcrypt from "bcryptjs";
import cookie from "cookie-parser"

export const Signup = async (req, res) => {
  try {
    const { firstname,lastname,username, email, password } = req.body;
    if (!firstname || !lastname || !username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if(firstname.length<3){
    return res.status(400).json({message:"Firstname must be at least 3 characters"})
    }
    if(lastname.length<3){
    return res.status(400).json({message:"lasttname must be at least 3 characters"})
    }  
    if(username.length<6){
    return res.status(400).json({message:"username must be at least 6 characters"})
    }

    const existuser = await User.findOne({ email });
    if (existuser) {
      return res.status(400).json({ message: "USer Already Login" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashpassword = await bcrypt.hash(password, salt);

    const user = await User.create({
      firstname,
      lastname,
      username,
      email,
    password: hashpassword,
    });


    const token =generatetoken(user._id)
   
    res.cookie("token",token,{
         httpOnly:true,
         sameSite:"strict",
           maxAge:7*24*60*60*1000
    })

      res.status(201).json({
      message: "User registered successfully",
      user: {
      firstname,
      lastname,
      username,
      email
      },
    });
  } catch (error) {
    console.error("Signup Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};


export const login =async (req,res)=>{
      try{
        const{email,password}=req.body;

        const users=await  User.findOne({email})
         if(!users){
             return res.status(400).json({message:"User Does Not Exits"})
         }
        const matchpassword = await bcrypt.compare(password, users.password)

        
        if(!matchpassword){
           return res.status(400).json({message:"Password Incorrect"})
        }
   
  const token =generatetoken(users._id)
   
    res.cookie("token",token,{
         httpOnly:true,
         sameSite:"strict",
           maxAge:7*24*60*60*1000
    })
        res.status(200).json({
      message: "Login successfully",
      user: {
      firstname:users.firstname,
      lastname:users.lastname,
      username:users.username,
      email:users.email
      },
    });
    }

    catch(error){
          return res.status(500).json({message:"server error"})
    }

}

export const logout = async (req, res) => {
  try {
    res.clearCookie('token'); 
    return res.status(200).json({ message: "Logout Successfully" });
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Error logging out" });
  }
}
