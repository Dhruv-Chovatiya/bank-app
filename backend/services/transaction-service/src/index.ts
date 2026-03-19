import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import transactionRoutes from './routes/transactions';

dotenv.config();

const app = express();
const port = parseInt(process.env.PORT || '3003', 10);

app.use(cors());
app.use(express.json());

app.use('/api/transactions', transactionRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'transaction-service' });
});

const server = app.listen(port, '0.0.0.0', () => {
  console.log(`Transaction service listening on port ${port}`);
  console.log(`Address: ${JSON.stringify(server.address())}`);
});
