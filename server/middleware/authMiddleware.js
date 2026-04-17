import jwt from 'jsonwebtoken'
import User from '../models/user.js'
export const protect = async(req,res,next) =>{

    let token;

    token = req.cookies.jwt;

    
    if(!token)
        return res.status(401).json({message:"Not authorized"})

    try {

        const decode = jwt.verify(token,process.env.JWT_SECRET)

        req.user = await User.findById(decode.id).select('-passwordHash')

        next()
        
    } catch (error) {

        console.log("auth error",error)
        res.status(401).json({message:"Not authorized"})
        
    }


} 