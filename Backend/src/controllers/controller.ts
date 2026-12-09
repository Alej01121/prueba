import {Request, Response} from 'express'
import {pool} from '../configuracion/base_datos'

export const comentario = async (req: Request, res: Response) => {

    const {Nombre, Comentario} = req.body

    const guardar = await pool.query (

        `INSERT into comentarios (Nombre, Comentario) values ('${Nombre}', '${Comentario}')`,
    )

    res.status(201).json({
            "ok": true,
            "mensaje": "Comentario guardado correctamente"
        })
}

