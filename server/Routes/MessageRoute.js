import express from 'express'
import { IsAuthenticated } from '../Middleware/AuthMiddlware.js';
import {getalluser,getMessages,sendMessages} from '../Controllers/message.controller.js'


const router = express.Router();

router.get('/users',IsAuthenticated,getalluser);
router.get('/:id',IsAuthenticated,getMessages);
router.post('/send/:id',IsAuthenticated,sendMessages);

export default router;