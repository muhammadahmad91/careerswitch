"use client";

import { useEffect, useState } from "react";
import { analyzeCareer } from "@/lib/careerEngine";

export default function ResultPage() {
  const [data, setData] = useState<any>(null);

  useEffect(() => {
    const skills = localStorage.getItem("skills") || "";
    const interest = localStorage.getItem("interest") || "";
    const experience = localStorage.getItem("experience") || "";

    const run = async () => {
      const result = await analyzeCareer(skills, interest, experience);
      setData(result);
    };

    run();
  }, []);

  if (!data) {
    return (
      <div className="text-white p-6">Analyzing your future...</div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white p-6 flex justify-center">
      <div className="max-w-2xl w-full bg-gray-900 p-6 rounded-xl border border-gray-700">

        <h2 className="text-2xl text-purple-400 font-bold">
          🎯 Recommended Career: {data.career}
        </h2>

        <p className="mt-3 text-gray-300">
          💰 Salary Range: {data.salary}
        </p>

        <h3 className="mt-4 text-green-400">Roadmap:</h3>
        <ul className="list-disc ml-5 text-gray-300">
          {data.roadmap.map((r: string, i: number) => (
            <li key={i}>{r}</li>
          ))}
        </ul>

        <h3 className="mt-4 text-yellow-400">Skill Gaps:</h3>
        <ul className="list-disc ml-5 text-gray-300">
          {data.gaps.map((g: string, i: number) => (
            <li key={i}>{g}</li>
          ))}
        </ul>

      </div>
    </div>
  );
}