# Weezy 2.0 - Quick Start Guide

## Step 1: Download This Project

1. Go to: https://github.com/nmpventures1420/Weezy_2.0
2. Click **Code** (green button)
3. Click **Download ZIP**
4. Extract the ZIP file to your computer

---

## Step 2: Get Your OpenAI API Key (REQUIRED)

1. Go to: https://platform.openai.com/account/api-keys
2. Sign up or log in (free)
3. Click **"Create new secret key"**
4. **Copy the key** (save it somewhere safe!)

---

## Step 3: Create .env File

1. In the extracted folder, find the file called `.env.example`
2. Make a copy of it and rename to `.env`
3. Open `.env` in a text editor
4. Find this line:
   ```
   OPENAI_API_KEY=sk-proj-YOUR_KEY_HERE
   ```
5. Replace `sk-proj-YOUR_KEY_HERE` with your actual key from Step 2
6. **Save the file**

---

## Step 4: Install Node.js (if you don't have it)

1. Go to: https://nodejs.org/
2. Download the **LTS version** (Long Term Support)
3. Run the installer and follow the steps
4. Restart your computer

---

## Step 5: Install Dependencies

1. Open Terminal (Mac/Linux) or PowerShell (Windows)
2. Navigate to your Weezy folder:
   ```bash
   cd path/to/Weezy_2.0
   ```
3. Run:
   ```bash
   npm install
   ```
4. **Wait for it to finish** (2-5 minutes)

---

## Step 6: Start Weezy

```bash
npm start
```

You should see:
```
✅ Weezy 2.0 Server running on port 3000
🔗 Local: http://localhost:3000
```

✅ **Weezy is now LIVE on your computer!**

---

## Step 7: Test Weezy

Open a new Terminal/PowerShell and run:

```bash
curl -X POST http://localhost:3000/api/chat -H "Content-Type: application/json" -d '{"message":"Hello Weezy, what can you do?"}'
```

You should get a response from Weezy!

---

## Step 8: Deploy to Internet (Optional)

To make Weezy accessible from anywhere:

1. Go to: https://render.com
2. Sign up with GitHub
3. Click **New** → **Web Service**
4. Connect your GitHub repo
5. Set:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
6. Add your `.env` variables
7. Click **Create**

**You'll get a public URL in ~5 minutes!**

---

## Troubleshooting

### "npm: command not found"
- Node.js is not installed. Download from https://nodejs.org/

### "Cannot find module"
- Run: `npm install` again

### "OpenAI API key error"
- Check your key in `.env` - should start with `sk-proj-`
- Verify it's correct at https://platform.openai.com/account/api-keys

### Port 3000 already in use
- Change `PORT=3001` in your `.env` file

---

## Need Help?

Drop a message with:
- What step you're on
- What error you see
- What you've tried

I'll help! 🚀
