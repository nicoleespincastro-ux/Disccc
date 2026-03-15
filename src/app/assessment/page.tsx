"use client";

import { useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { questionGroups } from "@/data/questions";
import type { Answer } from "@/lib/scoring";

export default function AssessmentPage() {
  const router = useRouter();
  const [currentGroup, setCurrentGroup] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  const [mostSelected, setMostSelected] = useState<number | null>(null);
  const [leastSelected, setLeastSelected] = useState<number | null>(null);
  const [userName, setUserName] = useState("");
  const [showNameInput, setShowNameInput] = useState(true);
  const [userPosition, setUserPosition] = useState("");

  const total = questionGroups.length;
  const group = questionGroups[currentGroup];
  const progress = ((currentGroup) / total) * 100;

  const handleNext = useCallback(() => {
    if (mostSelected === null || leastSelected === null) return;

    const newAnswer: Answer = {
      groupId: group.id,
      most: mostSelected,
      least: leastSelected,
    };

    const updatedAnswers = [...answers, newAnswer];
    setAnswers(updatedAnswers);
    setMostSelected(null);
    setLeastSelected(null);

    if (currentGroup < total - 1) {
      setCurrentGroup((prev) => prev + 1);
    } else {
      // Done — store results and go to report
      const data = {
        answers: updatedAnswers,
        userName: userName || "Participante",
        userPosition: userPosition || "No especificado",
        date: new Date().toISOString(),
      };
      sessionStorage.setItem("disc_results", JSON.stringify(data));
      router.push("/report");
    }
  }, [mostSelected, leastSelected, answers, currentGroup, total, group, router, userName, userPosition]);

  const handlePrev = () => {
    if (currentGroup > 0) {
      setCurrentGroup((prev) => prev - 1);
      const prevAnswers = answers.slice(0, -1);
      setAnswers(prevAnswers);
      setMostSelected(null);
      setLeastSelected(null);
    }
  };

  if (showNameInput) {
    return (
      <main className="min-h-screen flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Datos del Participante
          </h2>
          <p className="text-sm text-gray-500 mb-6">
            Esta información aparecerá en su informe PDA.
          </p>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Nombre completo *
              </label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-800"
                placeholder="Ej. María García López"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Cargo / Posición
              </label>
              <input
                type="text"
                value={userPosition}
                onChange={(e) => setUserPosition(e.target.value)}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all text-gray-800"
                placeholder="Ej. Gerente de Proyectos"
              />
            </div>
            <button
              onClick={() => {
                if (userName.trim()) setShowNameInput(false);
              }}
              disabled={!userName.trim()}
              className="w-full bg-gradient-to-r from-pda-dark to-pda-blue text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Continuar a la Evaluación
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-8">
      {/* Progress */}
      <div className="w-full max-w-2xl mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-500">
            Pregunta {currentGroup + 1} de {total}
          </span>
          <span className="text-sm font-medium text-gray-500">
            {Math.round(progress)}%
          </span>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-pda-dark to-pda-blue rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl p-8">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-1">
            Grupo {group.id}
          </h2>
          <p className="text-sm text-gray-500">
            Seleccione la palabra que <strong className="text-green-600">MÁS</strong> le describe
            y la que <strong className="text-red-500">MENOS</strong> le describe.
          </p>
        </div>

        {/* Legend */}
        <div className="flex gap-6 mb-6 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-green-500" />
            <span className="text-gray-600 font-medium">MÁS me describe</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-red-500" />
            <span className="text-gray-600 font-medium">MENOS me describe</span>
          </div>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {group.options.map((option, idx) => {
            const isMost = mostSelected === idx;
            const isLeast = leastSelected === idx;

            return (
              <div
                key={idx}
                className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                  isMost
                    ? "border-green-400 bg-green-50"
                    : isLeast
                    ? "border-red-400 bg-red-50"
                    : "border-gray-100 bg-gray-50 hover:border-gray-200"
                }`}
              >
                <span className="font-medium text-gray-800 text-lg">
                  {option.textEs}
                </span>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      if (leastSelected === idx) setLeastSelected(null);
                      setMostSelected(isMost ? null : idx);
                    }}
                    className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all text-sm font-bold ${
                      isMost
                        ? "border-green-500 bg-green-500 text-white shadow-md"
                        : "border-gray-300 text-gray-400 hover:border-green-400 hover:text-green-500"
                    }`}
                    title="Más me describe"
                  >
                    +
                  </button>
                  <button
                    onClick={() => {
                      if (mostSelected === idx) setMostSelected(null);
                      setLeastSelected(isLeast ? null : idx);
                    }}
                    className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all text-sm font-bold ${
                      isLeast
                        ? "border-red-500 bg-red-500 text-white shadow-md"
                        : "border-gray-300 text-gray-400 hover:border-red-400 hover:text-red-500"
                    }`}
                    title="Menos me describe"
                  >
                    −
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mt-8">
          <button
            onClick={handlePrev}
            disabled={currentGroup === 0}
            className="px-6 py-3 rounded-xl text-sm font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
          >
            ← Anterior
          </button>
          <button
            onClick={handleNext}
            disabled={mostSelected === null || leastSelected === null}
            className="px-8 py-3 rounded-xl bg-gradient-to-r from-pda-dark to-pda-blue text-white font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {currentGroup === total - 1 ? "Ver Informe" : "Siguiente →"}
          </button>
        </div>
      </div>
    </main>
  );
}
