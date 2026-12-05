import { Router } from 'express';
import { validateSchema } from './middlewares/validateSchema';
import { createUserSchema } from './schemas/userSchema';
import { CreateUserController } from './controllers/user/CreateUserController';

const router = Router();

router.post('/users', validateSchema(createUserSchema), new CreateUserController().handle)

export { router }