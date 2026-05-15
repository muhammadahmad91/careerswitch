export default function ResultCard({ data }: any) {
  return (
    <div className="bg-gray-900 border border-gray-700 p-6 rounded-xl shadow-lg">

      <h2 className="text-2xl text-purple-400 font-bold">
        🎯 {data.career}
      </h2>

      <p className="mt-2 text-gray-300">
        💰 Salary: {data.salary}
      </p>

      <div className="mt-4">
        <h3 className="text-green-400 font-semibold">Roadmap</h3>
        <ul className="list-disc ml-5 text-gray-300">
          {data.roadmap.map((item: string, i: number) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>

      <div className="mt-4">
        <h3 className="text-yellow-400 font-semibold">Skill Gaps</h3>
        <ul className="list-disc ml-5 text-gray-300">
          {data.gaps.map((item: string, i: number) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
      </div>

    </div>
  );
}