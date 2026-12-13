// routes/events.route.js
import { Router } from 'express';
import { verifyWorkspaceToken } from '../middlewares/authorization.js';
import {
    createEvent, getAllEvents, getPublicEvents, getEventById, updateEVent, deleteEvent
} from '../controllers/event.controller.js';

const router = Router();

// Public route (marketing site). MUST stay above '/:id', or "public" is read as an id.
router.get('/public', getPublicEvents);

router.get('/', verifyWorkspaceToken(), getAllEvents);
router.get('/:id', verifyWorkspaceToken(), getEventById);
router.post('/', verifyWorkspaceToken(['admin', 'editor']), createEvent);
router.put('/:id', verifyWorkspaceToken(['admin', 'editor']), updateEVent);
router.delete('/:id', verifyWorkspaceToken(['admin']), deleteEvent);

export default router;