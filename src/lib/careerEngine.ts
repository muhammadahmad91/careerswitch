export async function analyzeCareer(
  skills: string,
  interest: string,
  experience: string
) {
  await new Promise((r) => setTimeout(r, 1200));

  return {
    career:
      interest.toLowerCase().includes("ai")
        ? "AI Engineer"
        : "Full Stack Developer",

    salary: "$60k - $150k",

    roadmap: [
      "Master advanced JavaScript",
      "Learn System Design",
      "Build 3 real projects",
      "Learn AI integration",
    ],

    gaps: [
      "System Design",
      "Advanced Backend",
      "Cloud Deployment",
    ],
  };
}