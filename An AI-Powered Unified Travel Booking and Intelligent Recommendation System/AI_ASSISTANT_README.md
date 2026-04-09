# 🤖 AI Travel Assistant - README

> Your intelligent travel companion for budget-friendly student trips!

---

## 🎯 Quick Overview

The **AI Travel Assistant** is an intelligent chatbot that helps students plan affordable trips across India. It provides personalized recommendations for:

- 🏖️ Tourist attractions
- 🍽️ Local food
- 🏨 Budget hotels
- 📅 Complete itineraries
- 🚂 Transport options
- 🌤️ Best travel times

---

## ⚡ Quick Start (3 Steps)

### 1. Get API Key
Get your free OpenAI API key from: https://platform.openai.com/api-keys

### 2. Configure
Edit `backend/.env`:
```env
OPENAI_API_KEY=sk-your-actual-key-here
```

### 3. Run
```bash
cd backend
npm install
npm start
```

Access: http://localhost:5000/assi.html

---

## 📚 Documentation

- **[AI_ASSISTANT_COMPLETE.md](AI_ASSISTANT_COMPLETE.md)** - Implementation summary & status
- **[AI_TRAVEL_ASSISTANT_SETUP.md](AI_TRAVEL_ASSISTANT_SETUP.md)** - Complete setup guide
- **[AI_ASSISTANT_QUICK_START.md](AI_ASSISTANT_QUICK_START.md)** - Quick reference
- **[AI_ASSISTANT_GUIDE.md](AI_ASSISTANT_GUIDE.md)** - User guide with examples
- **[AI_ASSISTANT_RULES.md](AI_ASSISTANT_RULES.md)** - AI behavior rules

---

## ✨ Key Features

### For Students
- Budget-friendly recommendations
- Student discount tips
- Money-saving strategies
- Safe travel advice

### Intelligent Responses
- Natural language understanding
- Context-aware conversations
- Structured, actionable answers
- 2-5 second response time

### User Experience
- Clean, modern interface
- Quick suggestion buttons
- Chat history saved locally
- Mobile-friendly design

---

## 💬 Example Queries

```
"Best places to visit in Goa"
"Famous food in Delhi"
"Cheap hotels near Marina Beach"
"Plan a 3-day trip to Kerala"
"Best time to visit Manali"
"Student travel tips for Rajasthan"
"How to reach Leh from Delhi"
```

---

## 🛠️ Technology Stack

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js, Express
- **AI:** OpenAI GPT-4o-mini
- **Storage:** Browser LocalStorage

---

## 💰 Cost

Extremely affordable:
- **Per conversation:** ~₹0.06 (~$0.0007)
- **1000 conversations:** ~₹60 (~$0.70)

Perfect for academic projects!

---

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Backend won't start | Run `npm install` in backend folder |
| "Service unavailable" | Check API key in `.env` file |
| Port 5000 in use | Change PORT in `.env` |
| No response | Test `/api/health` endpoint |

---

## 📞 Quick Health Check

Test if backend is running:
```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "success": true,
  "message": "Backend is running correctly"
}
```

---

## 🎓 Academic Project

This AI Travel Assistant is part of:
**An AI-Powered Unified Travel Booking and Intelligent Recommendation System**
- Final Year B.Tech/MCA Project
- Demonstrates AI integration, API design, and full-stack development
- Student-focused, practical application

---

## ⚠️ Important Notes

- Keep your OpenAI API key SECRET
- Never commit `.env` file to Git
- Monitor API usage to control costs
- For educational purposes only

---

## 🌟 Success Indicators

Your setup is correct if:
- ✅ Backend starts without errors
- ✅ Health endpoint returns success
- ✅ Chat interface loads properly
- ✅ AI responds to questions
- ✅ Chat history persists
- ✅ Quick suggestions work

---

## 🚀 Start Now!

```bash
# Navigate to backend
cd backend

# Install dependencies
npm install

# Start server
npm start

# Open in browser
http://localhost:5000/assi.html
```

---

**Happy Travels! 🌍✈️**

For detailed instructions, see [AI_TRAVEL_ASSISTANT_SETUP.md](AI_TRAVEL_ASSISTANT_SETUP.md)

---

**Version:** 1.0.0 | **Date:** January 31, 2026 | **Status:** ✅ Ready
