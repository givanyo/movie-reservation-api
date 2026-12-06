import { Router } from 'express';
import { validateSchema } from './middlewares/validateSchema';
import { userSchema } from './schemas/userSchema';
import { CreateUserController } from './controllers/user/CreateUserController';
import { AuthUserController } from './controllers/user/AuthUserController';
import { createGenreSchema } from './schemas/genreSchema';
import { isAuthenticated } from './middlewares/isAuthenticated';
import { isAdmin } from './middlewares/isAdmin';
import { CreateGenreController } from './controllers/genre/CreateGenreController';

const router = Router();

router.post('/users', validateSchema(userSchema), new CreateUserController().handle)
router.post('/session', validateSchema(userSchema), new AuthUserController().handle)
router.post('/genres', isAuthenticated, isAdmin, validateSchema(createGenreSchema), new CreateGenreController().handle)
export { router }