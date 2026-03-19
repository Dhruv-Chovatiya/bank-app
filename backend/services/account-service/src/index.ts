import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import accountRoutes from './routes/accounts';

dotenv.config();

console.log('JWT_SECRET loaded:', process.env.JWT_SECRET ? 'YES' : 'NO');
console.log('First 4 chars of JWT_SECRET:', process.env.JWT_SECRET?.substring(0,4));

const app = express();
const port = parseInt(process.env.PORT || '3002', 10);

app.use(cors());
app.use(express.json());

app.use('/api/accounts', accountRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'account-service' });
});

const server = app.listen(port, '0.0.0.0', () => {
  console.log(`Account service listening on port ${port}`);
  console.log(`Address: ${JSON.stringify(server.address())}`);
});