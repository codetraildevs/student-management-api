import jwt from 'jsonwebtoken';

export const verifyToken=(req,res,next)=>{
const authHeader=req.headers.authorization;
if(!authHeader || !authHeader.startsWith('Bearer')){

    return res.status(401).json({message:'Access Denied. No token provided'});
}
const token =authHeader.split(' ')[1];// authHeader= Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NSwiZW1haWwiOiJwYXRyaWNrQGdtYWlsLmNvbSIsImlhdCI6MTc4NzU4MTI4MCwiZXhwIjoxNzg3NTg0ODgwfQ.3EXnG1r54h-PguttxyjArR2L5qZVhnsagqqFuah-UZ4
//indexes starts from 0:Bearer, token:1

try{

    const decoded=jwt.verify(token,process.env.JWT_SECRET_KEY||'fallback_secret');
    req.user=decoded
    next();

}
catch(error){
return res.status(403).json({message:'Invalid  or expired token'})
}
}

export default verifyToken;