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

// Track work sessions
const workSessions = {};
const tasks = {};

// =====================
// CORE ENDPOINTS
// =====================

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Weezy 2.0 is running!' });
});

// Chat with Weezy (for web & WhatsApp)
app.post('/api/chat', async (req, res) => {
  try {
    const { message, userId } = req.body;

    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const response = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `You are Weezy, a smart productivity assistant for teams. You help users:
- Log work hours and tasks
- Track productivity
- Manage schedules
- Set reminders for meetings
- Give productivity insights

Be concise, helpful, and professional.`,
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
      userId: userId || 'anonymous',
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({
      status: 'error',
      message: error.message,
    });
  }
});

// Log work hours
app.post('/api/work/log', (req, res) => {
  try {
    const { userId, hours, task, date } = req.body;

    if (!userId || !hours || !task) {
      return res.status(400).json({ error: 'userId, hours, and task are required' });
    }

    if (!workSessions[userId]) {
      workSessions[userId] = [];
    }

    workSessions[userId].push({
      id: Date.now(),
      hours,
      task,
      date: date || new Date(),
      status: 'logged',
    });

    res.json({
      status: 'success',
      message: `Logged ${hours} hours for: ${task}`,
      data: workSessions[userId],
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Get work summary for user
app.get('/api/work/summary/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const userWork = workSessions[userId] || [];

    const totalHours = userWork.reduce((sum, session) => sum + session.hours, 0);
    const tasks = userWork.length;
    const todayHours = userWork
      .filter((s) => new Date(s.date).toDateString() === new Date().toDateString())
      .reduce((sum, s) => sum + s.hours, 0);

    res.json({
      status: 'success',
      data: {
        userId,
        totalHours,
        totalTasks: tasks,
        todayHours,
        sessions: userWork,
      },
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Create task
app.post('/api/tasks', (req, res) => {
  try {
    const { title, userId, dueDate, priority } = req.body;

    if (!title || !userId) {
      return res.status(400).json({ error: 'title and userId are required' });
    }

    const taskId = Date.now();
    tasks[taskId] = {
      id: taskId,
      title,
      userId,
      dueDate: dueDate || null,
      priority: priority || 'medium',
      status: 'pending',
      createdAt: new Date(),
    };

    res.json({
      status: 'success',
      message: `Task created: ${title}`,
      data: tasks[taskId],
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Get all tasks for user
app.get('/api/tasks/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const userTasks = Object.values(tasks).filter((t) => t.userId === userId);

    res.json({
      status: 'success',
      data: userTasks,
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Update task status
app.put('/api/tasks/:taskId', (req, res) => {
  try {
    const { taskId } = req.params;
    const { status } = req.body;

    if (!tasks[taskId]) {
      return res.status(404).json({ error: 'Task not found' });
    }

    tasks[taskId].status = status || 'completed';

    res.json({
      status: 'success',
      message: `Task updated: ${tasks[taskId].title}`,
      data: tasks[taskId],
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// WhatsApp Webhook (Twilio)
app.post('/api/webhooks/whatsapp', (req, res) => {
  try {
    const { From, Body } = req.body;

    console.log(`WhatsApp from ${From}: ${Body}`);

    // Process WhatsApp message (same as chat endpoint)
    res.json({
      status: 'received',
      message: 'Message received',
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get productivity insights
app.get('/api/insights/:userId', (req, res) => {
  try {
    const { userId } = req.params;
    const userWork = workSessions[userId] || [];
    const userTasks = Object.values(tasks).filter((t) => t.userId === userId);

    const completedTasks = userTasks.filter((t) => t.status === 'completed').length;
    const totalTasks = userTasks.length;
    const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    const totalHours = userWork.reduce((sum, s) => sum + s.hours, 0);
    const avgHoursPerDay = userWork.length > 0 ? (totalHours / userWork.length).toFixed(1) : 0;

    res.json({
      status: 'success',
      data: {
        userId,
        completionRate: `${completionRate}%`,
        completedTasks,
        totalTasks,
        totalHours,
        avgHoursPerDay,
        message: `Great work! You've completed ${completionRate}% of your tasks and logged ${totalHours} hours.`,
      },
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`\n✅ Weezy 2.0 Server running on port ${PORT}`);
  console.log(`🔗 Local: http://localhost:${PORT}`);
  console.log(`📱 WhatsApp: Configure webhook at http://localhost:${PORT}/api/webhooks/whatsapp`);
  console.log(`💬 Chat: POST http://localhost:${PORT}/api/chat`);
  console.log(`📊 Work Log: POST http://localhost:${PORT}/api/work/log`);
  console.log(`📋 Tasks: GET/POST http://localhost:${PORT}/api/tasks/:userId`);
  console.log(`📈 Insights: GET http://localhost:${PORT}/api/insights/:userId\n`);
});
