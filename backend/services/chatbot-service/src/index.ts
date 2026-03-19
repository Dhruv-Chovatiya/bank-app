import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = parseInt(process.env.PORT || '3004', 10);

app.use(cors());
app.use(express.json());

// Simple mock chatbot endpoint
app.post('/api/chat', (req, res) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ error: 'Message required' });
  }

  // Simple rule-based responses
  let reply = "I'm sorry, I don't understand that yet.";
  if (message.toLowerCase().includes('balance')) {
    reply = 'You can check your balance in the dashboard.';
  } else if (message.toLowerCase().includes('transfer')) {
    reply = 'To transfer money, go to the Transactions page.';
  } else if (message.toLowerCase().includes('help')) {
    reply = 'I can help with balance inquiries, transfers, and general questions.';
  }

  res.json({ reply });
});

app.get('/health', (req, res) => {
  res.json({ status: 'OK', service: 'chatbot-service' });
});

const server = app.listen(port, '0.0.0.0', () => {
  console.log(`Chatbot service listening on port ${port}`);
  console.log(`Address: ${JSON.stringify(server.address())}`);
});
