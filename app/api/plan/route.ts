import { NextResponse } from "next/server";
import { ChatOpenAI } from "@langchain/openai";

const model = new ChatOpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// WEATHER TOOL (simple logic)
function getWeather(destination: string) {
  if (destination.toLowerCase().includes("goa")) {
    return "rainy";
  }
  if (destination.toLowerCase().includes("hyderabad")) {
    return "hot";
  }
  return "pleasant";
}

export async function POST(req: Request) {
  try {
    const { destination, days, budget, type, purpose } = await req.json();

    // STEP 1: TOOL USAGE
    const weather = getWeather(destination);

    // STEP 2: REASONING + LLM
    const prompt = `
    Create a ${days}-day travel itinerary for ${destination}.
    
    Weather: ${weather}
    Budget: ${budget}
    Travel type: ${type}
    Trip purpose: ${purpose}
    
    RULES:
    - If rainy → include indoor activities
    - If hot → avoid afternoon outdoor plans
    - If pleasant → include outdoor exploration
    
    OUTPUT FORMAT:
    
    First give a short explanation:
    Reasoning: Explain how weather influenced the plan.
    
    Then provide the itinerary:
    
    Day 1:
    Morning:
    Afternoon:
    Evening:
    
    Make it realistic and adapted to weather.
    `;

    const response = await model.invoke(prompt);
    const text = response.content as string;

    const lines = text.split("\n").filter((line) => line.trim() !== "");

// Extract reasoning (first few lines)
let reasoning = "";
let planStartIndex = 0;

for (let i = 0; i < lines.length; i++) {
  if (lines[i].toLowerCase().includes("day 1")) {
    planStartIndex = i;
    break;
  } else {
    reasoning += lines[i] + " ";
  }
}

const plan = lines.slice(planStartIndex);

return NextResponse.json({ plan, weather, reasoning });

  } catch (error: any) {
    console.error("ERROR:", error);
    return NextResponse.json(
      { plan: ["Error generating plan"] },
      { status: 500 }
    );
  }
}