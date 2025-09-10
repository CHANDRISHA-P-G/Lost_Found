import express from 'express'
import { loginUser } from '../controllers/user/loginUser.js'
import { updateUser } from '../controllers/user/updateUser.js'

const router = express.Router()

// Update user without JWT
router.put('/update/:id', updateUser)

// Login user
router.post('/login', loginUser)

export default router
