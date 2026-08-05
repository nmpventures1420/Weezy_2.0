# 🚀 WEEZY 2.0 - THE COMPLETE GUIDE

## YOUR COMPLETE SETUP (FOLLOW THIS EXACTLY)

### STEP 1: DOWNLOAD & OPEN FOLDER

1. Go to: https://github.com/nmpventures1420/Weezy_2.0
2. Click **Code** (green button) → **Download ZIP**
3. Extract to Desktop
4. Open the **Weezy_2.0** folder

---

### STEP 2: CREATE .env FILE

1. Find `.env.example` in the folder
2. **Duplicate it** (right-click → Duplicate)
3. **Rename from `.env.example copy` to `.env`**
4. Open `.env` with any text editor
5. Find: `OPENAI_API_KEY=sk-proj-YOUR_KEY_HERE`
6. **Replace with your actual OpenAI key**
7. Save the file

**Example:**
```
OPENAI_API_KEY=sk-proj-abc123def456
```

---

### STEP 3: INSTALL & RUN

1. Open Terminal (Mac) or PowerShell (Windows)
2. Type: `cd Desktop/Weezy_2.0`
3. Type: `npm install` (wait 2-5 minutes)
4. Type: `npm start`

**You should see:**
```
✅ Weezy 2.0 Server running on port 3000
🔗 Local: http://localhost:3000
```

✅ **WEEZY IS NOW RUNNING LOCALLY**

---

## WHAT YOU CAN DO RIGHT NOW

### Test in Terminal:
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"message":"Hello Weezy", "userId":"user1"}'
```

### Log Work Hours:
```bash
curl -X POST http://localhost:3000/api/work/log \
  -H "Content-Type: application/json" \
  -d '{"userId":"user1", "hours":8, "task":"Building Weezy"}'
```

### Create Task:
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"userId":"user1", "title":"Review code", "priority":"high"}'
```

### Get Your Productivity Stats:
```bash
curl http://localhost:3000/api/insights/user1
```

---

## NEXT: BUILD THE UI (Most Important)

You need a nice interface. This is what people will see.

### Option A: QUICK (Use My Template) - 30 minutes
1. I'll create a beautiful React dashboard
2. Shows all tasks, work hours, productivity stats
3. Chat interface built in
4. One-click deployment

### Option B: BUILD YOUR OWN
- Use React, Vue, or any frontend framework
- I can provide templates/code

**Which do you prefer?** (Say "A" or "B")

---

## AFTER UI: CONNECT WHATSAPP

### Setup Twilio WhatsApp (15 minutes):

1. Go to: https://www.twilio.com/console
2. Sign up (free trial: $15)
3. Go to "Messaging" → "Try it out" → "WhatsApp"
4. You get a WhatsApp number + credentials
5. Copy to your `.env`:
   ```
   TWILIO_ACCOUNT_SID=AC...
   TWILIO_AUTH_TOKEN=...
   TWILIO_WHATSAPP_NUMBER=whatsapp:+1234567890
   ```
6. Restart: `npm start`

**Then text your WhatsApp number to chat with Weezy!**

---

## THEN: CONNECT GOOGLE CALENDAR

### Setup Google Calendar (20 minutes):

1. Go to: https://console.cloud.google.com/
2. Create new project: "Weezy"
3. Search: "Google Calendar API" → Enable
4. "Credentials" → "Create Credential" → "OAuth 2.0 Desktop"
5. Download JSON file
6. Add to `.env`:
   ```
   GOOGLE_CLIENT_ID=...
   GOOGLE_CLIENT_SECRET=...
   ```
7. Restart: `npm start`

**Now Weezy can see your calendar and remind you of meetings!**

---

## THEN: DEPLOY TO INTERNET (MAKE IT LIVE)

### Deploy to Render (5 minutes):

1. Go to: https://render.com
2. Sign up with GitHub
3. Click **New** → **Web Service**
4. Connect your GitHub repo: `nmpventures1420/Weezy_2.0`
5. Fill in:
   - **Name:** Weezy
   - **Build:** `npm install`
   - **Start:** `npm start`
6. Add your `.env` variables
7. Click **Deploy**

**You get a public URL in 5 minutes!**

---

## FINAL: INVITE YOUR BUSINESS PARTNER

1. Share the URL with your partner
2. They text the WhatsApp number to chat
3. You both see same dashboard
4. Both get productivity insights
5. Calendar shows both your schedules

---

## YOUR ROADMAP

✅ **Done:** Server is running  
⏭️ **Next:** Build beautiful UI  
⏭️ **Then:** Connect WhatsApp  
⏭️ **Then:** Connect Google Calendar  
⏭️ **Then:** Deploy to internet  
⏭️ **Finally:** Invite your partner  

---

## QUICK ENDPOINT REFERENCE

| What | How | URL |
|------|-----|-----|
| Chat with Weezy | POST | `/api/chat` |
| Log work hours | POST | `/api/work/log` |
| Get your work summary | GET | `/api/work/summary/:userId` |
| Create task | POST | `/api/tasks` |
| Get all tasks | GET | `/api/tasks/:userId` |
| Mark task done | PUT | `/api/tasks/:taskId` |
| Get productivity stats | GET | `/api/insights/:userId` |
| WhatsApp webhook | POST | `/api/webhooks/whatsapp` |

---

## NEED HELP?

If you get stuck:
1. Check the error message
2. Try: `npm install` again
3. Restart the server: `npm start`

Most common issues:
- **"npm not found"** → Install Node.js from nodejs.org
- **"Port 3000 in use"** → Change PORT in .env to 3001
- **"API key error"** → Make sure .env has your real key (no spaces)

---

**You're now ready to build the sick UI and connect everything! 🚀**
