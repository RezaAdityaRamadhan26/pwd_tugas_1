import express from 'express' 
import { showUser } from '../controllers/userController.js'
import { createUser } from '../controllers/userController.js'
import { updateUser } from '../controllers/userController.js'
import { deleteUser } from '../controllers/userController.js'

const userRouter = express.Router()

userRouter.get('/', showUser)
userRouter.post('/', createUser)
userRouter.put('/', updateUser)
userRouter.delete('/', deleteUser)

export default userRouter;