import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/database';
import userRoutes from './routes/userRoutes';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Routes
app.use('/api/users', userRoutes);

app.get('/', (req, res) => {
  res.send('GATS Backend API');
});

// Chatbot endpoint placeholder
app.post('/api/chatbot', (req, res) => {
  // Integrate chatbot logic here
  res.json({ reply: 'Chatbot response placeholder' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
