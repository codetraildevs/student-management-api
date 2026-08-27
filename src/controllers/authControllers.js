import  bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { Student } from '../models/index.js';

export const login= async (req,res)=>{

    try{
        const {email,password}=req.body;

    //validate user inputs
    if(!email || !password){
        return res.status(400).json({message:'Email and Password are required'});
    }

    const student=await Student.findOne({where:{email}});
    if(!student){
        res.status(404).json({message:'user not found'})
    }

    const isValid=await bcrypt.compare(password,student.password);

    if(!isValid){
        res.status(401).json({message:'Invalid credentials'});
    }


    //generate token

    const token=jwt.sign({id:student.id,email:student.email},
        process.env.JWT_SECRET || 'secretkey',
        {expiresIn:process.env.JWT_EXPIRES_IN || '2h'}
    );

    res.status(200).json({message:'login successfull!',token:token});
    
}
catch(error){
res.status(500).json({error:error.message});
}
};