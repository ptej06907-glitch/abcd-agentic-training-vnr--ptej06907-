"use client";
import { useState } from "react";

export default function Home() {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState(1);
  const [budget, setBudget] = useState(5000);
  const [type, setType] = useState("");
  const [purpose, setPurpose] = useState("");

  const [plan, setPlan] = useState<string[]>([]);
  const [weather, setWeather] = useState("");
  const [reasoning, setReasoning] = useState("");
  const [loading, setLoading] = useState(false);

  const generatePlan = async () => {
    if (!destination || !type) {
      alert("Please fill all required fields");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destination,
          days,
          budget,
          type,
          purpose,
        }),
      });

      const data = await res.json();

      setPlan(data.plan || []);
      setWeather(data.weather || "");
      setReasoning(data.reasoning || "");
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-black text-white p-10">

      <h1 className="text-3xl font-semibold mb-8 text-center">
        ✈️ Smart Travel Planner
      </h1>

      {/* INPUT SECTION */}
      <div className="backdrop-blur-lg bg-white/10 border border-white/20 rounded-2xl p-6 shadow-xl max-w-4xl mx-auto">

        <div className="grid grid-cols-4 gap-4 mb-6">

          <input
            placeholder="Destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="p-2 rounded bg-white/20 text-white placeholder-gray-300"
          />

          <input
            type="number"
            value={days}
            onChange={(e) => setDays(Number(e.target.value))}
            className="p-2 rounded bg-white/20 text-white"
          />

          <select
            onChange={(e) => setType(e.target.value)}
            className="p-2 rounded bg-white text-black"
          >
            <option value="">Travel Type</option>
            <option value="solo">Solo</option>
            <option value="family">Family</option>
            <option value="friends">Friends</option>
          </select>

          <select
            onChange={(e) => setPurpose(e.target.value)}
            className="p-2 rounded bg-white text-black"
          >
            <option value="">Trip Purpose</option>
            <option value="relaxation">Relaxation</option>
            <option value="adventure">Adventure</option>
            <option value="exploration">Exploration</option>
            <option value="food">Food & Culture</option>
          </select>
        </div>

        {/* BUDGET */}
        <div className="mb-6">
          <label className="text-sm">Budget: ₹{budget}</label>
          <input
            type="range"
            min="5000"
            max="300000"
            step="1000"
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full"
          />
        </div>

        {/* BUTTON */}
        <button
          onClick={generatePlan}
          className="travel-btn w-full py-3 rounded-lg font-semibold"
        >
          {loading ? "Generating..." : "Generate Plan"}
        </button>
      </div>

      {/* OUTPUT SECTION */}
      {plan.length > 0 && (
        <div className="mt-10 max-w-4xl mx-auto grid md:grid-cols-3 gap-6">

          {/* WEATHER */}
          <div className="glass-card">
            <h3 className="text-xs uppercase tracking-wide text-gray-400 mb-2">
              Weather
            </h3>

            <p className="text-2xl font-bold text-blue-400 capitalize">
              {weather}
            </p>

            <p className="text-xs text-gray-500 mt-1">
              Based on current conditions
            </p>
          </div>

          {/* REASONING */}
          <div className="glass-card col-span-2">
            <h3 className="text-xs uppercase tracking-wide text-gray-400 mb-2">
              Why this plan?
            </h3>

            <p className="text-sm text-gray-200 leading-relaxed">
              {reasoning}
            </p>
          </div>

          {/* ITINERARY */}
          <div className="glass-card col-span-3 max-h-[420px] overflow-y-auto">
            <h3 className="text-xs uppercase tracking-wide text-gray-400 mb-3">
              Itinerary
            </h3>

            {plan.map((p, i) => {
              if (p.toLowerCase().includes("day")) {
                return (
                  <p key={i} className="text-lg font-bold text-purple-400 mt-4">
                    {p}
                  </p>
                );
              }

              if (
                p.toLowerCase().includes("morning") ||
                p.toLowerCase().includes("afternoon") ||
                p.toLowerCase().includes("evening")
              ) {
                return (
                  <p key={i} className="text-blue-300 font-semibold mt-2">
                    {p}
                  </p>
                );
              }

              return (
                <p key={i} className="text-gray-300 text-sm">
                  {p}
                </p>
              );
            })}
          </div>

        </div>
      )}

      {/* STYLES */}
      <style jsx>{`
        .travel-btn {
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.2);
          transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1),
                      box-shadow 0.3s ease;
          will-change: transform;
        }

        .travel-btn:hover {
          transform: translateY(-8px) scale(1.05);
          box-shadow:
            0 20px 25px -5px rgba(0,0,0,0.3),
            0 10px 10px -5px rgba(0,0,0,0.2);
        }

        .travel-btn:active {
          transform: translateY(2px) scale(0.98);
          box-shadow: inset 0 5px 10px rgba(0,0,0,0.4);
        }

        .glass-card {
          background: rgba(255,255,255,0.1);
          backdrop-filter: blur(12px);
          border: 1px solid rgba(255,255,255,0.2);
          padding: 16px;
          border-radius: 12px;
        }
      `}</style>

    </main>
  );
}