import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/auth';

dotenv.config();

const app = express();
const port = parseInt(process.env.PORT || '3001', 10); // Convert to number

const server = app.listen(port, '0.0.0.0', () => {
  console.log(`User service listening on port ${port}`);
  const address = server.address();
  console.log(`Address: ${JSON.stringify(address)}`);
});

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'user-service' });
});

app.listen(port, '0.0.0.0', () => {
  console.log(`User service listening on port ${port}`);
});