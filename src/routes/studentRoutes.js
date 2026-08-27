import express from 'express';
import { createStudent,getAllStudents } from '../controllers/studentControllers.js';

import {verifyToken} from '../middleware/authMiddleware.js'


const router=express.Router();

router.get('/',verifyToken,getAllStudents);//protected
router.post('/',createStudent);


export default router;