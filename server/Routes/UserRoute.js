import express from 'express'
import {login,SignUp,Signout,getuser,UpdateProfile} from '../Controllers/UserController.js'
import { IsAuthenticated } from '../Middleware/AuthMiddlware.js';
const router  = express.Router();

router.post('/login',login);
router.post('/Sign-Up',SignUp);
router.get('/Sign-Out',Signout);
router.get('/me',IsAuthenticated,getuser);
router.put('/update-profile',IsAuthenticated,UpdateProfile);

export default router;
   