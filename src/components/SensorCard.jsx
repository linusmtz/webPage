export default function SensorCard({ title, value, unit }) {
  return (
    <div className="bg-gray-900 border border-gray-700 p-5 rounded-2xl shadow-lg text-center">
      <h2 className="text-xl font-semibold text-gray-200">{title}</h2>

      <p className="text-4xl font-bold mt-3 text-blue-400">
        {value !== undefined && value !== null ? value : "--"}{" "}
        <span className="text-lg text-gray-400">{unit}</span>
      </p>
    </div>
  );
}

