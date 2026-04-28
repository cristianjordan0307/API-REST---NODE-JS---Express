import express, { type Express, type Request, type Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import router from './routes/users';

dotenv.config();

const app: Express = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Rutas
//Users
app.use('/api/users', router);

//Pruebas
app.get('/', (req: Request, res: Response) => {
  res.json({ 
    message: '¡Bienvenido a mi API REST con Node.js!',
    version: '1.0.0' // Coma agregada aquí
  });
});

// Manejo de errores para rutas no encontradas
app.use((req: Request, res: Response) => {
  res.status(404).json({ 
    error: 'Ruta no encontrada' 
  });
});

// Iniciar el servidor
app.listen(port, () => {
  console.log(`Servidor corriendo en http://localhost:${port}`);
});