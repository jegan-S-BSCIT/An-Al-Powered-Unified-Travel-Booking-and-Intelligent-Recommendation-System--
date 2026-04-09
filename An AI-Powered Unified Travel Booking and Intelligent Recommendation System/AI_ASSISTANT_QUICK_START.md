# 🚀 AI Travel Assistant - Quick Start

## ⚡ 3-Step Setup

### 1️⃣ Get OpenAI API Key
- Visit: https://platform.openai.com/api-keys
- Create new key
- Copy it (starts with `sk-...`)

### 2️⃣ Configure Backend
```bash
cd backend
```

Edit `.env` file:
```env
OPENAI_API_KEY=sk-your-actual-key-here
OPENAI_MODEL=gpt-4o-mini
PORT=5000
```

### 3️⃣ Start Server
```bash
npm install
npm start
```

## 🌐 Access AI Assistant
Open browser: `http://localhost:5000/assi.html`

---

## 💬 What Can I Ask?

### 🏖️ Places
- "Best places to visit in [City]"
- "Hidden gems in [State]"
- "Top attractions in [Destination]"

### 🍽️ Food
- "Famous food in [City]"
- "Best street food in [Location]"
- "Budget restaurants in [Area]"

### 🏨 Hotels
- "Cheap hotels in [City]"
- "Budget stays near [Landmark]"
- "Student hostels in [Place]"

### 📅 Trip Planning
- "Plan a [X]-day trip to [Destination]"
- "Weekend getaway from [City]"
- "Budget trip under ₹[Amount]"

### 🌤️ Travel Info
- "Best time to visit [Place]"
- "Weather in [City] in [Month]"
- "Student travel tips for [State]"

### 🚂 Transport
- "How to reach [Destination] from [City]"
- "Cheapest way to travel to [Place]"
- "Bus vs train to [Location]"

---

## 🎯 Pro Tips

✅ **Be Specific:** "Cheap hotels in Goa near Baga Beach" > "Hotels in Goa"

✅ **Mention Budget:** "Trip under ₹5,000" helps get relevant suggestions

✅ **Specify Days:** "3-day trip" or "weekend" for better itineraries

✅ **Ask for Student Deals:** Get discounts and budget tips

---

## 🐛 Quick Troubleshooting

| Problem | Solution |
|---------|----------|
| AI not responding | Check if backend is running |
| "Service unavailable" | Verify API key in `.env` |
| Port 5000 in use | Change PORT in `.env` |
| No dependencies | Run `npm install` |

---

## 📞 Test Endpoint
Check if backend is running:
```
http://localhost:5000/api/health
```

Should return: `"success": true`

---

## ⚠️ Remember
- Keep API key SECRET
- Monitor API usage
- Cost: ~₹0.06 per conversation
- For academic use only

---

**Need detailed help?** See [AI_TRAVEL_ASSISTANT_SETUP.md](AI_TRAVEL_ASSISTANT_SETUP.md)
