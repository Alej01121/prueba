import Router from 'express'
import { comentario } from '../controllers/controller';

export const ruta = Router();

ruta.post("/comentario", comentario )

