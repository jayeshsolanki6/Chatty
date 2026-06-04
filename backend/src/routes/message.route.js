import {Router} from 'express'
import { protectRoute } from '../middlewares/auth.middleware.js';
import { getUsersForSidebar, getMessages, sendMessage } from '../controllers/message.controller.js';

const router = Router();

router.get('/users', protectRoute, getUsersForSidebar);

router.post('/send/:id', protectRoute, sendMessage)

router.get('/:id', protectRoute, getMessages)



export default router;