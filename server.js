import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import { OpenAI } from 'openai';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Weezy 2.0 is running!' });
});

// Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are Weezy, a helpful productivity assistant. Help the user manage tasks, schedule, and stay organized.',
        },
        {
          role: 'user',
          content: message,
        },
      ],
      max_tokens: 500,
    });

    const aiResponse = response.choices[0].message.content;

    res.json({
      status: 'success',
      message: aiResponse,
      timestamp: new Date(),
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message,
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`\n✅ Weezy 2.0 Server running on port ${PORT}`);
  console.log(`🔗 Local: http://localhost:${PORT}`);
  console.log(`📡 Test: curl -X POST http://localhost:${PORT}/api/chat -H "Content-Type: application/json" -d '{"message":"Hello Weezy"}'\n`);
});
