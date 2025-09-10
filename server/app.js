import express from 'express';
import mongoose from 'mongoose';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import cors from 'cors';
import dotenv from 'dotenv';

import userRoutes from './routes/userRoutes.js';
import itemRoutes from './routes/itemRoutes.js';

dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(morgan('dev'));
app.use(cookieParser());
app.use("/Items", itemRoutes);



// CORS middleware
app.use(cors({
  origin: "http://localhost:3000", // your React app URL
  credentials: true,
}));

// Routes
app.use("/api/users", userRoutes);
app.use("/api/items", itemRoutes);

// Database + Server
const PORT = process.env.PORT || 5000;
const DB = process.env.MONGO_URI;

mongoose.set('strictQuery', true); // or false depending on preference

mongoose
  .connect(DB, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() =>
    app.listen(PORT, () =>
      console.log(`✅ Connected to DB & Server running on port ${PORT}`)
    )
  )
  .catch((err) => console.error('❌ DB Connection Error:', err.message));
