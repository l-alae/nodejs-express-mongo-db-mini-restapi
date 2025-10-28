import express from 'express';
import mongoose from 'mongoose';
import morgan from 'morgan';
import dotenv from 'dotenv';
import cors from 'cors';
import tasksRouter from './routes/tasks.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Serve frontend
app.use(express.static('public'));

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/tp3_tasks';

// Connect to MongoDB. Don't pass deprecated options to the driver.
mongoose.connect(MONGO_URI)
  .then(() => console.log('Connecté à MongoDB'))
  .catch(err => console.error('Erreur MongoDB :', err.message));

// Helpful connection event logging
mongoose.connection.on('connected', () => console.log('Mongoose connection state: connected'));
mongoose.connection.on('disconnected', () => console.warn('Mongoose connection state: disconnected'));
mongoose.connection.on('error', (err) => console.error('Mongoose connection error:', err));

// If DB is not connected, return 503 for API routes instead of 500
app.use('/api', (req, res, next) => {
  // readyState: 0 = disconnected, 1 = connected, 2 = connecting, 3 = disconnecting
  if (mongoose.connection.readyState !== 1) {
    return res.status(503).json({ error: 'Service temporairement indisponible - connexion à la base de données absente' });
  }
  next();
});

app.get('/', (req, res) => {
  res.send('Bienvenue dans TP3 – Express + MongoDB');
});

app.use('/api/tasks', tasksRouter);

app.listen(PORT, () => console.log(`Serveur démarré sur http://localhost:${PORT}`));
