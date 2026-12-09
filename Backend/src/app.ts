import express from 'express'
import { ruta } from './Rutas/Rutas';
import cors from 'cors';

const PORT = 3000

const app = express();
app.use(cors());

app.use(express.json());

app.use("/", ruta)

app.listen(PORT, () =>{
    console.log(`Servidor esta corriendo en http://localhost:${PORT}`)
})

