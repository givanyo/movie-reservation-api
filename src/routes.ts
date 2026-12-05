import { Router } from 'express';
import { validateSchema } from './middlewares/validateSchema';
import { userSchema } from './schemas/userSchema';
import { CreateUserController } from './controllers/user/CreateUserController';

const router = Router();

router.post('/users', validateSchema(userSchema), new CreateUserController().handle)

export { router }