import { useEffect, useState } from "react";
import { getLatestData } from "./services/api";
import { moveServo } from "./services/servo";
import { startIrrigation } from "./services/irrigation";
import SensorCard from "./components/SensorCard";

const GREENHOUSE_ID = "691b6b683711f95800de6f1a";

function App() {
  const [data, setData] = useState(null);
  const [duration, setDuration] = useState(3000); // duración riego por defecto

  // ---- cargar datos de sensores ----
  async function loadData() {
    const latest = await getLatestData();
    setData(latest);
  }

  useEffect(() => {
    loadData();
    const timer = setInterval(loadData, 5000);
    return () => clearInterval(timer);
  }, []);

  // ---- SERVO ----
  async function sendServo(command) {
    const res = await moveServo(GREENHOUSE_ID, command);
    console.log(res);
    alert(`Servo: ${command}`);
  }

  // ---- RIEGO ----
  async function sendIrrigation() {
    const res = await startIrrigation(GREENHOUSE_ID, duration);
    console.log(res);
    alert(`Riego iniciado por ${duration} ms`);
  }

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center p-6">
      
      {/* Título */}
      <h1 className="text-3xl font-bold mb-6">GreenKlokIA — Lecturas actuales</h1>

      {/* Sensor Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-4xl">
        <SensorCard title="Temperatura" value={data?.temperature} unit="°C" />
        <SensorCard title="Humedad Aire" value={data?.humidity_air} unit="%" />
        <SensorCard title="Humedad Suelo" value={data?.humidity_soil} unit="" />
        <SensorCard title="Luz" value={data?.light} unit="lx" />
      </div>

      {/* Controles */}
      <div className="mt-10 w-full max-w-xl bg-gray-900 p-6 rounded-2xl border border-gray-700">
        <h2 className="text-2xl font-bold mb-4">Controles</h2>

        {/* ---- SERVO (PUERTA) ---- */}
        <div className="mb-6">
          <h3 className="text-lg mb-2 font-semibold">Servo — Puerta</h3>

          <div className="flex gap-4">
            <button
              onClick={() => sendServo("ABRIR")}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 rounded-lg"
            >
              ABRIR
            </button>

            <button
              onClick={() => sendServo("CERRAR")}
              className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded-lg"
            >
              CERRAR
            </button>
          </div>
        </div>

        {/* ---- RIEGO ---- */}
        <div>
          <h3 className="text-lg mb-2 font-semibold">Riego</h3>

          <label className="block mb-2 text-gray-400">
            Duración (milisegundos)
          </label>

          <input
            type="number"
            value={duration}
            onChange={(e) => setDuration(Number(e.target.value))}
            className="w-full p-2 rounded-lg text-black"
          />

          <button
            onClick={sendIrrigation}
            className="mt-3 w-full bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
          >
            Iniciar riego
          </button>
        </div>
      </div>

      {/* Timestamp */}
      <p className="text-gray-400 mt-6 text-sm">
        Última actualización: {data?.timestamp ?? "--"}
      </p>
    </div>
  );
}

export default App;

