import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import router from './routes/index.js';
import { pool } from './models/db.js';
import fs from 'fs';

dotenv.config();
const app = express();

// CORS setup
const origin = process.env.ALLOWED_ORIGIN || 'http://localhost:5173';
app.use(cors({ origin, credentials: true }));
app.use(express.json());
app.use('/uploads', express.static('uploads'));

// Test route
app.get('/', (req, res) => res.json({ ok: true }));

// API routes
app.use('/api', router);

// Ensure DB connection
pool.getConnection()
  .then(conn => {
    conn.release();
    console.log('✅ MySQL connected');
  })
  .catch(err => {
    console.error('❌ MySQL connection error:', err.message);
  });

const port = process.env.PORT || 5001;
if (!fs.existsSync('uploads')) fs.mkdirSync('uploads', { recursive: true });
app.listen(port, () => console.log(`🚀 Server running on http://localhost:${port}`));
