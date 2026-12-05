import { Router } from 'express';
import { validateSchema } from './middlewares/validateSchema';
import { userSchema } from './schemas/userSchema';
import { CreateUserController } from './controllers/user/CreateUserController';
import { AuthUserController } from './controllers/user/AuthUserController';

const router = Router();

router.post('/users', validateSchema(userSchema), new CreateUserController().handle)
router.post('/session', validateSchema(userSchema), new AuthUserController().handle)
export { router }