"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-2xl w-full text-center">
        {/* Logo / Header */}
        <div className="mb-12">
          <div className="inline-flex items-center justify-center w-24 h-24 rounded-2xl bg-gradient-to-br from-pda-dark to-pda-blue mb-6 shadow-xl">
            <span className="text-4xl font-black text-white tracking-tighter">
              DISC
            </span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Evaluación DISC
          </h1>
          <p className="text-lg text-gray-500 max-w-lg mx-auto leading-relaxed">
            Informe profesional de perfil conductual tipo{" "}
            <strong className="text-gray-700">PDA</strong> (Personal
            Development Analysis)
          </p>
        </div>

        {/* 4 DISC Dimensions Preview */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {[
            {
              letter: "D",
              name: "Dominancia",
              color: "from-red-500 to-red-600",
              desc: "Orientación a resultados",
            },
            {
              letter: "I",
              name: "Influencia",
              color: "from-amber-400 to-amber-500",
              desc: "Orientación a personas",
            },
            {
              letter: "S",
              name: "Estabilidad",
              color: "from-emerald-400 to-emerald-500",
              desc: "Ritmo y consistencia",
            },
            {
              letter: "C",
              name: "Cumplimiento",
              color: "from-blue-400 to-blue-500",
              desc: "Calidad y precisión",
            },
          ].map((dim) => (
            <div
              key={dim.letter}
              className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow"
            >
              <div
                className={`w-12 h-12 rounded-lg bg-gradient-to-br ${dim.color} flex items-center justify-center mx-auto mb-2`}
              >
                <span className="text-white font-bold text-xl">
                  {dim.letter}
                </span>
              </div>
              <p className="font-semibold text-gray-800 text-sm">{dim.name}</p>
              <p className="text-xs text-gray-400 mt-1">{dim.desc}</p>
            </div>
          ))}
        </div>

        {/* Info */}
        <div className="bg-white/80 backdrop-blur rounded-2xl p-6 mb-8 shadow-sm border border-gray-100">
          <div className="flex items-start gap-3 text-left">
            <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg
                className="w-4 h-4 text-blue-500"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
            </div>
            <div>
              <p className="text-sm text-gray-600 leading-relaxed">
                Esta evaluación consta de <strong>28 grupos</strong> de 4
                descriptores cada uno. Para cada grupo, seleccione el que{" "}
                <strong>MÁS</strong> y el que <strong>MENOS</strong> le
                describe. No hay respuestas correctas o incorrectas — sea
                honesto/a para obtener un perfil preciso.
              </p>
              <p className="text-xs text-gray-400 mt-2">
                Tiempo estimado: 10-15 minutos
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <button
          onClick={() => router.push("/assessment")}
          className="inline-flex items-center gap-2 bg-gradient-to-r from-pda-dark to-pda-blue text-white px-10 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] active:scale-[0.98]"
        >
          Comenzar Evaluación
          <svg
            className="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 7l5 5m0 0l-5 5m5-5H6"
            />
          </svg>
        </button>

        <p className="mt-8 text-xs text-gray-400">
          Basado en la metodología DISC de William Marston
        </p>
      </div>
    </main>
  );
}
