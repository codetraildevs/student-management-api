import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';

import sequelize from './src/config/database.js';
import './src/models/index.js';;
import authRoutes from './src/routes/authRoutes.js';
import studentRoutes from './src/routes/studentRoutes.js';


dotenv.config();

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use('/api', rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);


const PORT = process.env.PORT || 5001;

// Automatically sync models to MySQL database
sequelize.sync({ alter: true })
  .then(() => {
    console.log('Database synced automatically via Sequelize.');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => console.error('Failed to sync database:', err.message));