import { Router } from 'express';
import { validateSchema } from './middlewares/validateSchema';
import { userSchema } from './schemas/userSchema';
import { CreateUserController } from './controllers/user/CreateUserController';
import { AuthUserController } from './controllers/user/AuthUserController';
import { createGenreSchema } from './schemas/genreSchema';
import { isAuthenticated } from './middlewares/isAuthenticated';
import { isAdmin } from './middlewares/isAdmin';
import { CreateGenreController } from './controllers/genre/CreateGenreController';
import { createMovieSchema, listMovieSchema } from './schemas/movieSchema';
import { CreateMovieController } from './controllers/movie/CreateMovieController';
import { createRoomSchema } from './schemas/roomSchema';
import { CreateRoomController } from './controllers/room/CreateRoomController';
import { createSessionSchema } from './schemas/sessionSchema';
import { ScheduleSessionController } from './controllers/session/ScheduleSessionController';
import { confirmReservationSchema, createReservationSchema } from './schemas/reservationSchema';
import { CreateReservationController } from './controllers/reservation/CreateReservationController';
import { ConfirmReservationController } from './controllers/reservation/ConfirmReservationController';
import { ListGenreController } from './controllers/genre/ListGenreController';
import { ListMovieController } from './controllers/movie/ListMovieController';

const router = Router();

router.post('/users', validateSchema(userSchema), new CreateUserController().handle)
router.post('/session', validateSchema(userSchema), new AuthUserController().handle)
router.get('/genres', isAuthenticated, new ListGenreController().handle)
router.post('/genres', isAuthenticated, isAdmin, validateSchema(createGenreSchema), new CreateGenreController().handle)
router.get('/movies', isAuthenticated, validateSchema(listMovieSchema), new ListMovieController().handle)
router.post('/movies', isAuthenticated, isAdmin, validateSchema(createMovieSchema), new CreateMovieController().handle)
router.post('/rooms', isAuthenticated, isAdmin, validateSchema(createRoomSchema), new CreateRoomController().handle)
router.post('/movie-sessions', isAuthenticated, isAdmin, validateSchema(createSessionSchema), new ScheduleSessionController().handle)
router.post('/reservations', isAuthenticated, validateSchema(createReservationSchema), new CreateReservationController().handle )
router.patch('/reservations', isAuthenticated, validateSchema(confirmReservationSchema), new ConfirmReservationController().handle)
export { router }