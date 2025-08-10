import express from "express";
import { createusername } from '../controller/createusername.js';

const router = express.Router();

router.post('/', createusername);

export default router;