import express from 'express'
const router = express.Router();
import {register, login, logout} from '../controllers/auth.controller.js'
import {auth} from '../middlewares/auth.controller.js'

router.post('/register', register)
router.post('/login', login);
router.post('/logout', auth, logout)

export default router