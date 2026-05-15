"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  const [skills, setSkills] = useState("");
  const [interest, setInterest] = useState("");
  const [experience, setExperience] = useState("");

  const handleSubmit = () => {
    if (!skills || !interest) return;

    localStorage.setItem("skills", skills);
    localStorage.setItem("interest", interest);
    localStorage.setItem("experience", experience);

    router.push("/result");
  };

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center p-6">

      <h1 className="text-4xl font-bold text-purple-500 mb-6">
        🧠 AI Career Switch Predictor
      </h1>

      <div className="w-full max-w-2xl space-y-4">

        <input
          className="w-full p-3 bg-gray-900 border border-gray-700 rounded-xl"
          placeholder="Enter your skills (React, Node, etc)"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
        />

        <input
          className="w-full p-3 bg-gray-900 border border-gray-700 rounded-xl"
          placeholder="Your interest (AI, Gaming, Web, etc)"
          value={interest}
          onChange={(e) => setInterest(e.target.value)}
        />

        <input
          className="w-full p-3 bg-gray-900 border border-gray-700 rounded-xl"
          placeholder="Experience (years)"
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          className="w-full py-3 bg-purple-600 hover:bg-purple-700 rounded-xl"
        >
          Predict Career
        </button>

      </div>

    </div>
  );
}