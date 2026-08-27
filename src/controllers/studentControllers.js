import  bcrypt from 'bcrypt';
import {Student} from '../models/index.js';


//get all students

export const getAllStudents=async (req,res)=>{
    try{
        const students=await Student.findAll({attributes:{exclude:['password']}});
        res.status(200).json(students);
    }
    catch(error){
        res.status(500).json({error:error.message});
    }
};

//create


export const createStudent=async (req,res)=>{
try{

const {name,email,password}=req.body;

const findStudent=await Student.findOne({where:{email}});
    if(findStudent){
        res.status(401).json({message:'student already exist'})
    }

    const hashedPassword=await bcrypt.hash(password,10);

    const student=await Student.create({name,email,password:hashedPassword});

    res.status(201).json({message:'Student created!',studentId:student.id});

}
catch(error){
  res.status(500).json({error:error.message});
}

};