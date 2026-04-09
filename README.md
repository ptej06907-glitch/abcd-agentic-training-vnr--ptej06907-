
# Smart Travel Planner AI (Agentic AI Project)

## 1. Business Problem

Planning a trip is often time-consuming and inefficient. Users typically:
- Search multiple platforms for destinations and activities
- Manually adjust plans based on budget and preferences
- Fail to consider external factors like weather

This leads to:
- Lack of personalization
- Inefficient decision-making
- Poor user experience

---

## 2. Possible Solution

An AI-powered system that:
- Accepts user preferences (destination, budget, travel type, purpose)
- Incorporates contextual information such as weather
- Generates structured and personalized travel itineraries instantly

---

## 3. Implemented Solution

I developed a full-stack travel planning application using Agentic AI principles.

The system:
- Accepts inputs:
  - Destination
  - Number of days
  - Budget (₹5,000–₹3,00,000 slider)
  - Travel type
  - Trip purpose

- Uses a custom weather tool to simulate environmental conditions

- Uses an LLM via LangChain to:
  - Perform contextual reasoning
  - Generate structured itineraries
  - Provide explanation for decisions (reasoning output)

Key features:
- Tool-augmented agent system (weather-aware planning)
- Explainable AI (reasoning output)
- Personalized itinerary generation
- Modern responsive UI

---

## 4. Tech Stack Used

- Frontend: Next.js (React)
- Backend: Next.js API Routes
- AI Integration: LangChain + OpenAI API
- Styling: Tailwind CSS and custom CSS
- Version Control: GitHub
- Deployment: Vercel

---

## 5. Architecture Diagram
User Input
↓
Frontend (Next.js UI)
↓
API Route (/api/plan)
↓
Weather Tool (custom function)
↓
LLM (LangChain + OpenAI)
↓
Reasoning + Plan Generation
↓
Response (plan + weather + reasoning)
↓
Frontend Display

---

## 6. Live Demo

The application is deployed and accessible at:

https://abcd-agentic-training-vnr-ptej06907.vercel.app/

---

## 7. How to Run Locally

1. Clone repository:git clone https://github.com/ptej06907-glitch/abcd-agentic-training-vnr--ptej06907-.git

2. Navigate to project folder:cd agentic_final_project_pt
3. Install dependencies:npm install
4. Create `.env.local` file
5. Run the project:npm run dev
6. Open in browser:http://localhost:3000

---

## 8. References and Resources Used

- OpenAI API Documentation
- LangChain Documentation
- Next.js Documentation
- Tailwind CSS Documentation

---

## 9. Recording
https://drive.google.com/file/d/1dqLYFOUMXwVgspccLTnQ_yTsQlu-FByi/view?usp=sharing

---

## 10. Screenshots

![Input UI](screenshots/input-ui.png)
![Generated Plan](screenshots/generated-plan.png)
![Reasoning and Weather](screenshots/reasoning-weather.png)
## 11. Problems Faced and Solutions

1. API Key Issues  
   Problem: Invalid or incorrect OpenAI API key  
   Solution: Regenerated key and configured `.env.local`

2. GitHub Push Errors  
   Problem: Large files exceeded GitHub limits  
   Solution: Used `.gitignore` and reinitialized repository

3. UI Layout Issues  
   Problem: Improper alignment and excessive whitespace  
   Solution: Redesigned layout using grid and glassmorphism UI

4. Agent Implementation  
   Problem: Converting a basic LLM app into an agentic system  
   Solution: Introduced weather tool and reasoning-based output

---

## Future Scope

- Integration with real-time weather APIs  
- Integration with Google Maps for route optimization  
- Workflow automation using n8n  
- Multi-step agent workflows using LangGraph  
- Personalization using user data
