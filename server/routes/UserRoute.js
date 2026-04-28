 import express from 'express';
 import {signUp, signin, updateUser, deleteUser} from '../controllers/UserController.js';

 const router = express.Router();

 router.post('/signup', signUp);
 router.post('/signin', signin);
 router.put('/:id', updateUser);
 router.delete('/:id', deleteUser);

export default router;