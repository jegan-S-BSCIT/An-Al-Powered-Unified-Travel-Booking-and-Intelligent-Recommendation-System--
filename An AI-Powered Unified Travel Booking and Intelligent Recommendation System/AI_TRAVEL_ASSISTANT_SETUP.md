# 🤖 AI Travel Assistant - Setup & Usage Guide

## Overview
This AI Travel Assistant is an intelligent chatbot integrated into your travel booking web application. It provides personalized travel recommendations, trip planning, food suggestions, and budget-friendly advice for students.

---

## 🎯 Features

The AI Assistant helps with:

✅ **Tourist Place Recommendations**
- Suggests popular attractions and hidden gems
- Provides information about historical sites, beaches, mountains, etc.

✅ **Local Food & Famous Dishes**
- Recommends regional specialties
- Suggests budget-friendly restaurants and street food

✅ **Budget-Friendly Hotels**
- Lists affordable accommodations
- Includes hostels, budget hotels, and student-friendly options

✅ **Trip Planning (1-7 Days)**
- Creates day-wise itineraries
- Includes major attractions and local experiences
- Provides budget estimates

✅ **Student Travel Tips**
- Money-saving strategies
- Safety tips and local insights
- Student discounts and deals

✅ **Best Time to Visit**
- Weather information
- Peak and off-peak seasons
- Festival dates and events

✅ **Transport Suggestions**
- Bus, Train, Flight, Ship options
- Cost comparisons
- Booking tips

---

## 🚀 Quick Setup

### Step 1: Get an OpenAI API Key

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Sign up or log in
3. Navigate to **API Keys** section
4. Click **Create new secret key**
5. Copy the key (it starts with `sk-...`)

### Step 2: Configure Backend

1. Navigate to the `backend` folder:
   ```bash
   cd backend
   ```

2. Open the `.env` file and add your OpenAI API key:
   ```env
   OPENAI_API_KEY=sk-your-actual-api-key-here
   OPENAI_MODEL=gpt-4o-mini
   PORT=5000
   NODE_ENV=development
   ```

3. Install dependencies (if not already done):
   ```bash
   npm install
   ```

### Step 3: Start the Backend Server

```bash
npm start
```

Or for development with auto-restart:
```bash
npm run dev
```

You should see:
```
╔═══════════════════════════════════════════════════╗
║     🚀 Sanjay Travel Hub - Backend Running        ║
║     📍 URL: http://localhost:5000                  ║
║     🤖 AI Service: OpenAI ChatGPT                 ║
╚═══════════════════════════════════════════════════╝
```

### Step 4: Access the AI Assistant

1. Open your browser
2. Navigate to: `http://localhost:5000/assi.html`
3. Start chatting with the AI!

---

## 💡 Usage Examples

### Example 1: Tourist Places
**User:** "Best places to visit in Goa"

**AI Response:**
- Lists beaches (Baga, Calangute, Anjuna, Palolem)
- Heritage sites (Basilica of Bom Jesus, Se Cathedral)
- Forts (Fort Aguada, Chapora Fort)
- Natural attractions (Dudhsagar Falls)
- Best time to visit
- Budget estimate

### Example 2: Food Recommendations
**User:** "Famous food in Chennai"

**AI Response:**
- Traditional dishes (Dosa, Idli, Filter Coffee)
- Popular restaurants
- Street food recommendations
- Budget-friendly eateries

### Example 3: Trip Planning
**User:** "Plan a 3-day trip to Kerala"

**AI Response:**
**Day 1:** Alleppey Backwaters
- Houseboat cruise
- Local seafood
- Budget: ₹2,000-3,000

**Day 2:** Munnar Tea Gardens
- Tea plantation tour
- Trekking spots
- Budget: ₹1,500-2,500

**Day 3:** Varkala Beach
- Beach activities
- Cliff restaurants
- Budget: ₹1,000-2,000

### Example 4: Budget Hotels
**User:** "Cheap hotels near Marina Beach"

**AI Response:**
- Budget hotel names
- Hostel recommendations
- Nearby areas with affordable stays
- Price ranges

### Example 5: Transport Advice
**User:** "How to reach Manali from Delhi"

**AI Response:**
- Bus options (Volvo, sleeper)
- Train to Chandigarh + taxi
- Flight to Kullu + taxi
- Cost comparison
- Travel time

---

## 🎨 User Interface Features

### Chat Interface
- Clean, modern design
- Message bubbles for user and AI
- Typing indicators
- Message history saved in browser

### Quick Suggestions
Pre-defined buttons for common queries:
- 🏖️ Best places in Goa
- 🍽️ Famous food in Chennai
- 🏨 Cheap hotels near Marina Beach
- 📅 Plan 3-day Kerala trip
- 🌤️ Best time to visit Manali
- 🎒 Student tips for Rajasthan

### Responsive Design
- Works on desktop, tablet, and mobile
- Auto-scrolling chat window
- Keyboard shortcuts (Enter to send)

---

## 🔧 Technical Details

### Architecture
```
Frontend (assi.html)
    ↓ POST /api/chat
Backend (server.js)
    ↓ OpenAI API
Response → User
```

### API Endpoint
- **URL:** `/api/chat`
- **Method:** POST
- **Body:**
  ```json
  {
    "message": "User's question",
    "history": [
      {"text": "Previous message", "sender": "user"},
      {"text": "AI response", "sender": "bot"}
    ]
  }
  ```
- **Response:**
  ```json
  {
    "reply": "AI assistant's response"
  }
  ```

### Configuration
- **Model:** `gpt-4o-mini` (cost-effective, fast)
- **Max Tokens:** 500 per response
- **Temperature:** 0.7 (balanced creativity)
- **Context:** Last 10 conversation turns

---

## 🛡️ Best Practices

### For Students
1. **Ask Specific Questions:** "Best budget hotels in Jaipur" is better than "Hotels in Jaipur"
2. **Mention Your Budget:** "Trip under ₹5,000" helps get relevant suggestions
3. **Specify Duration:** "3-day trip" or "weekend getaway" for better planning
4. **Ask About Student Discounts:** AI will provide student-specific tips

### For Developers
1. **Never expose API keys** in frontend code
2. **Use environment variables** for sensitive data
3. **Implement rate limiting** to prevent abuse
4. **Monitor API usage** to control costs
5. **Add error handling** for API failures

---

## 📊 Cost Estimates

### OpenAI API Pricing (gpt-4o-mini)
- **Input:** $0.150 / 1M tokens
- **Output:** $0.600 / 1M tokens

### Typical Usage
- Average conversation: ~1,000 tokens
- Cost per conversation: ~$0.0007 (less than ₹0.06)
- 1,000 conversations: ~$0.70 (₹60)

**Note:** Very affordable for academic projects!

---

## 🐛 Troubleshooting

### Issue 1: "AI service is temporarily unavailable"
**Causes:**
- Invalid or missing OpenAI API key
- API quota exceeded
- Network issues

**Solutions:**
1. Check `.env` file has valid `OPENAI_API_KEY`
2. Verify API key has credits
3. Check internet connection
4. Restart backend server

### Issue 2: Backend won't start
**Causes:**
- Port 5000 already in use
- Missing dependencies
- Syntax errors

**Solutions:**
1. Change PORT in `.env` file
2. Run `npm install` again
3. Check console for error messages

### Issue 3: No response from AI
**Causes:**
- Backend not running
- CORS issues
- API timeout

**Solutions:**
1. Ensure backend is running on `http://localhost:5000`
2. Check browser console for errors
3. Verify `/api/health` endpoint works

---

## 🎓 Academic Project Notes

### For Final Year Project Report

**Technology Stack:**
- Frontend: HTML5, CSS3, JavaScript (ES6)
- Backend: Node.js, Express.js
- AI: OpenAI GPT-4o-mini
- Storage: Browser LocalStorage

**Key Features:**
- Natural language processing
- Context-aware responses
- Conversation history management
- Student-focused recommendations
- Budget-conscious suggestions

**Learning Outcomes:**
- API integration
- Asynchronous programming
- RESTful architecture
- User experience design
- AI/ML implementation

---

## 📝 Sample Queries to Test

```
✅ "Best places to visit in Goa"
✅ "Famous food in Delhi"
✅ "Cheap hotels in Bangalore"
✅ "Plan a 5-day trip to Rajasthan"
✅ "Best time to visit Shimla"
✅ "Student travel tips for Kerala"
✅ "How to reach Manali from Delhi"
✅ "Budget-friendly activities in Mumbai"
✅ "Weekend trip from Chennai under ₹3000"
✅ "Popular street food in Kolkata"
```

---

## 🚀 Next Steps

### Enhancements You Can Add

1. **Voice Input:** Add speech-to-text functionality
2. **Image Responses:** Show images of recommended places
3. **Booking Integration:** Link to booking pages
4. **User Profiles:** Save preferences and past conversations
5. **Multi-language:** Support for Hindi, Tamil, etc.
6. **Price Comparison:** Real-time hotel/transport pricing
7. **Weather API:** Live weather data
8. **Maps Integration:** Show locations on Google Maps

---

## 📞 Support

For issues or questions:
1. Check this documentation first
2. Review console logs in browser (F12)
3. Check backend logs in terminal
4. Verify OpenAI API status
5. Test with `/api/health` endpoint

---

## ⚠️ Important Notes

1. **API Keys:** Keep your OpenAI API key SECRET. Never commit it to Git.
2. **Costs:** Monitor API usage to avoid unexpected charges.
3. **Rate Limits:** OpenAI has rate limits; add delays if needed.
4. **Content Policy:** AI follows OpenAI's content policies.
5. **Academic Use:** This is for educational purposes only.

---

## ✅ Checklist

Before presenting your project:

- [ ] OpenAI API key is configured
- [ ] Backend server starts without errors
- [ ] AI Assistant responds to queries
- [ ] Chat history is saved
- [ ] Quick suggestions work
- [ ] UI is responsive on mobile
- [ ] Error messages are user-friendly
- [ ] All sample queries work correctly
- [ ] Documentation is complete

---

## 🎉 Conclusion

Your AI Travel Assistant is now ready to help students plan their perfect trips! The assistant provides intelligent, budget-friendly, and personalized recommendations for all travel needs.

**Made with ❤️ for your Final Year Project**

---

**Last Updated:** January 31, 2026
**Version:** 1.0.0
**Author:** AI-Powered Travel Booking System Team
