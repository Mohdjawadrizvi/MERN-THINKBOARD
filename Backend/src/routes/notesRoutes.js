import express from 'express'
import { CreateNotes, deleteNotes, getAllNotes, getNotesById, updateNotes } from '../controllers/noteController.js';

const router = express.Router();

router.get('/',getAllNotes)

router.get('/:id',getNotesById)

router.post('/', CreateNotes)

router.put('/:id', updateNotes)

router.delete('/:id', deleteNotes)


export default router;