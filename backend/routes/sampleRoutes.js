import express from 'express';
import { sampleController } from '../controller/sampleController';
const router = express.Router();

router.get('/devs-lane',sampleController);

export default router;