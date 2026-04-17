import User from '../models/user.js';
import bcrypt, { genSalt } from 'bcryptjs';
import jwt from 'jsonwebtoken';
 

export const register=  async(req,res)=>{

    try {

        const {name,email,password}=req.body;

        const userexists = await User.findOne({email});
        if(userexists){
            return res.status(400).json({message:"User already exists"});
        }
        const hashedValue = await bcrypt.hash(password,10);

        const newUser = new User({
           name: req.body.name,
           email: req.body.email,
           passwordHash: hashedValue
        }); 

        await newUser.save();

        res.status(201).json({
            id:newUser._id,
            name:newUser.name,
            email:newUser.email,
            balance:newUser.balance

        })
        
    } catch (error) {

        res.status(500).json({error:"Server error"})
        
    }
}


export const loginUser = async(req,res) =>{

  try {
      const {email,password} = req.body;

    const user = await User.findOne({email})

    console.log(email)

    if(!user)
        return res.status(401).json({message :"invalid creditional"})


    const isMatch = await bcrypt.compare(password, user.passwordHash)

    if(!isMatch)
        return res.status(401).json({message:"invalid password"})


    const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:'1d'})

    res.cookie('jwt',token,{httpOnly:true,
     secure: process.env.NODE_ENV === 'production',
        maxAge:86400000})

    res.status(200).json({
        message:"Login successfully",
        userid:user._id
    })
    

    
  } catch (error) {
    console.log(error)
    res.status(500).json({message:"Server error"})
  }


}

export const getuser = (req,res) =>{

     try {
         const{name,email,balance} = req.user;

      res.status(200).json(
        {
           message: `${name} ,your balance is ${balance}`
        }
      )
     } catch (error) {

        res.status(401).json({
            message:"you are not logged in please login"
        })
        
     }
}