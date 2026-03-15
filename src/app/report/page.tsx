"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  calculateProfile,
  getProfileDescriptions,
  getAxisLabel,
  getDimensionColor,
  getEnergyBalance,
  type DISCProfile,
  type ProfileDescriptions,
} from "@/lib/scoring";
import {
  DISCRadarChart,
  DISCBarChart,
  IntensityBars,
  DISCWheel,
} from "@/components/DISCChart";

interface StoredData {
  answers: { groupId: number; most: number; least: number }[];
  userName: string;
  userPosition: string;
  date: string;
}

export default function ReportPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<DISCProfile | null>(null);
  const [descriptions, setDescriptions] = useState<ProfileDescriptions | null>(
    null
  );
  const [userData, setUserData] = useState<{
    name: string;
    position: string;
    date: string;
  } | null>(null);

  useEffect(() => {
    const raw = sessionStorage.getItem("disc_results");
    if (!raw) {
      router.push("/");
      return;
    }
    const data: StoredData = JSON.parse(raw);
    const p = calculateProfile(data.answers);
    setProfile(p);
    setDescriptions(getProfileDescriptions(p));
    setUserData({
      name: data.userName,
      position: data.userPosition,
      date: data.date,
    });
  }, [router]);

  if (!profile || !descriptions || !userData) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-gray-400">
          Generando informe...
        </div>
      </div>
    );
  }

  const energy = getEnergyBalance(profile);
  const dateStr = new Date(userData.date).toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <main className="min-h-screen pb-16">
      {/* Top bar (no-print) */}
      <div className="no-print sticky top-0 z-50 bg-white/80 backdrop-blur border-b border-gray-200 px-4 py-3">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <button
            onClick={() => router.push("/")}
            className="text-sm text-gray-500 hover:text-gray-700 transition-colors"
          >
            ← Nueva evaluación
          </button>
          <button
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 bg-pda-dark text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-pda-blue transition-colors"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
              />
            </svg>
            Imprimir / PDF
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 mt-8">
        {/* ─── REPORT HEADER ─── */}
        <div className="bg-gradient-to-r from-pda-dark via-pda-accent to-pda-blue rounded-2xl p-8 md:p-12 mb-8 text-white shadow-2xl">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                  <span className="text-xl font-black tracking-tighter">
                    DISC
                  </span>
                </div>
                <div>
                  <p className="text-xs text-white/60 uppercase tracking-widest">
                    Personal Development Analysis
                  </p>
                  <p className="text-xs text-white/40">
                    Informe de Perfil Conductual
                  </p>
                </div>
              </div>
              <h1 className="text-3xl md:text-4xl font-extrabold mb-1">
                {userData.name}
              </h1>
              <p className="text-white/70 text-sm">{userData.position}</p>
            </div>
            <div className="text-right space-y-1">
              <p className="text-xs text-white/50">Fecha de evaluación</p>
              <p className="text-sm font-medium">{dateStr}</p>
              <div className="mt-3 px-4 py-2 bg-white/10 rounded-lg">
                <p className="text-xs text-white/60">Patrón de perfil</p>
                <p className="text-xl font-bold">{profile.profilePattern}</p>
              </div>
            </div>
          </div>
        </div>

        {/* ─── EXECUTIVE SUMMARY ─── */}
        <section className="report-section">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pda-dark to-pda-blue flex items-center justify-center">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
            </div>
            <h2 className="section-title mb-0 border-0 pb-0">
              Resumen Ejecutivo
            </h2>
          </div>
          <p className="text-gray-600 leading-relaxed text-[15px]">
            {descriptions.generalDescription}
          </p>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
            {(["D", "I", "S", "C"] as const).map((dim) => (
              <div
                key={dim}
                className="text-center p-4 rounded-xl"
                style={{ backgroundColor: `${getDimensionColor(dim)}10` }}
              >
                <div
                  className="text-3xl font-black"
                  style={{ color: getDimensionColor(dim) }}
                >
                  {profile.intensityLevel[dim]}%
                </div>
                <div className="text-xs font-semibold text-gray-500 mt-1">
                  {getAxisLabel(dim)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ─── DISC PROFILE GRAPHS ─── */}
        <section className="report-section">
          <h2 className="section-title">Gráfico de Perfil DISC</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Radar Chart */}
            <div>
              <h3 className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wider">
                Perfil Natural vs. Adaptado
              </h3>
              <DISCRadarChart
                natural={profile.intensityLevel}
                adapted={profile.adapted}
              />
            </div>

            {/* DISC Wheel */}
            <div>
              <h3 className="text-sm font-semibold text-gray-500 mb-2 uppercase tracking-wider">
                Rueda DISC
              </h3>
              <DISCWheel
                dominant={profile.dominantStyle}
                secondary={profile.secondaryStyle}
              />
              <div className="text-center mt-4">
                <span
                  className={`badge-${profile.dominantStyle.toLowerCase()}`}
                >
                  Dominante: {getAxisLabel(profile.dominantStyle)}
                </span>
                <span className="mx-2 text-gray-300">|</span>
                <span
                  className={`badge-${profile.secondaryStyle.toLowerCase()}`}
                >
                  Secundario: {getAxisLabel(profile.secondaryStyle)}
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ─── INTENSITY ANALYSIS ─── */}
        <section className="report-section">
          <h2 className="section-title">Análisis de Intensidad por Eje</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-sm font-semibold text-gray-500 mb-4 uppercase tracking-wider">
                Nivel de Intensidad
              </h3>
              <IntensityBars scores={profile.intensityLevel} />
            </div>
            <div>
              <h3 className="text-sm font-semibold text-gray-500 mb-4 uppercase tracking-wider">
                Distribución del Perfil
              </h3>
              <DISCBarChart scores={profile.intensityLevel} />
            </div>
          </div>
        </section>

        {/* ─── NATURAL vs ADAPTED PROFILES ─── */}
        <section className="report-section print-break">
          <h2 className="section-title">Perfil Natural vs. Perfil Adaptado</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="p-6 bg-slate-50 rounded-xl">
              <h3 className="text-sm font-bold text-pda-dark mb-3 uppercase tracking-wider flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-pda-dark" />
                Perfil Natural (Yo soy)
              </h3>
              <p className="text-sm text-gray-500 mb-4">
                Representa su comportamiento espontáneo y natural, la forma en
                que se comporta cuando se siente cómodo/a y sin presiones
                externas.
              </p>
              <div className="space-y-2">
                {(["D", "I", "S", "C"] as const).map((dim) => (
                  <div key={dim} className="flex items-center gap-3">
                    <span className="w-20 text-xs font-medium text-gray-500">
                      {getAxisLabel(dim)}
                    </span>
                    <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${profile.natural[dim]}%`,
                          backgroundColor: getDimensionColor(dim),
                        }}
                      />
                    </div>
                    <span className="text-xs font-bold text-gray-600 w-10 text-right">
                      {profile.natural[dim]}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-rose-50/50 rounded-xl">
              <h3 className="text-sm font-bold text-pda-highlight mb-3 uppercase tracking-wider flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-pda-highlight" />
                Perfil Adaptado (Yo debería)
              </h3>
              <p className="text-sm text-gray-500 mb-4">
                Representa cómo usted modifica su comportamiento para adaptarse
                a las demandas del entorno laboral o social actual.
              </p>
              <div className="space-y-2">
                {(["D", "I", "S", "C"] as const).map((dim) => (
                  <div key={dim} className="flex items-center gap-3">
                    <span className="w-20 text-xs font-medium text-gray-500">
                      {getAxisLabel(dim)}
                    </span>
                    <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full opacity-70"
                        style={{
                          width: `${profile.adapted[dim]}%`,
                          backgroundColor: getDimensionColor(dim),
                        }}
                      />
                    </div>
                    <span className="text-xs font-bold text-gray-600 w-10 text-right">
                      {profile.adapted[dim]}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Consistency Index */}
          <div className="mt-6 p-4 bg-blue-50 rounded-xl flex items-center gap-4">
            <div className="w-16 h-16 rounded-full border-4 border-blue-400 flex items-center justify-center flex-shrink-0">
              <span className="text-xl font-black text-blue-600">
                {profile.consistencyIndex}
              </span>
            </div>
            <div>
              <p className="text-sm font-bold text-blue-800">
                Índice de Consistencia
              </p>
              <p className="text-xs text-blue-600 leading-relaxed">
                {profile.consistencyIndex >= 75
                  ? "Alto nivel de consistencia. Su perfil natural y adaptado están bien alineados, lo que sugiere comodidad en su entorno actual."
                  : profile.consistencyIndex >= 50
                  ? "Nivel moderado de consistencia. Existe cierta adaptación conductual que puede generar un esfuerzo adicional."
                  : "El perfil muestra una diferencia significativa entre el comportamiento natural y el adaptado. Esto puede indicar un esfuerzo considerable para adaptarse al entorno actual."}
              </p>
            </div>
          </div>
        </section>

        {/* ─── BEHAVIORAL ENERGY ─── */}
        <section className="report-section">
          <h2 className="section-title">Balance de Energía Conductual</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100">
              <h3 className="text-sm font-bold text-gray-700 mb-4">
                Orientación: Tarea vs. Personas
              </h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-500 font-medium">
                      Orientado a la Tarea (D+C)
                    </span>
                    <span className="font-bold text-gray-700">
                      {energy.taskOriented}%
                    </span>
                  </div>
                  <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full"
                      style={{ width: `${energy.taskOriented}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-500 font-medium">
                      Orientado a las Personas (I+S)
                    </span>
                    <span className="font-bold text-gray-700">
                      {energy.peopleOriented}%
                    </span>
                  </div>
                  <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-pink-400 to-rose-400 rounded-full"
                      style={{ width: `${energy.peopleOriented}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100">
              <h3 className="text-sm font-bold text-gray-700 mb-4">
                Ritmo: Rápido vs. Moderado
              </h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-500 font-medium">
                      Ritmo Rápido / Proactivo (D+I)
                    </span>
                    <span className="font-bold text-gray-700">
                      {energy.fastPaced}%
                    </span>
                  </div>
                  <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-orange-400 to-amber-400 rounded-full"
                      style={{ width: `${energy.fastPaced}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-500 font-medium">
                      Ritmo Moderado / Reflexivo (S+C)
                    </span>
                    <span className="font-bold text-gray-700">
                      {energy.moderatePaced}%
                    </span>
                  </div>
                  <div className="h-4 bg-gray-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-teal-400 to-cyan-400 rounded-full"
                      style={{ width: `${energy.moderatePaced}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ─── STRENGTHS & DEVELOPMENT ─── */}
        <section className="report-section print-break">
          <h2 className="section-title">Fortalezas y Áreas de Desarrollo</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-green-50 rounded-xl">
              <h3 className="text-sm font-bold text-green-800 mb-3 flex items-center gap-2">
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
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                Fortalezas Principales
              </h3>
              <ul className="space-y-2">
                {descriptions.strengths.map((s, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-green-700"
                  >
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-green-400 flex-shrink-0" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 bg-amber-50 rounded-xl">
              <h3 className="text-sm font-bold text-amber-800 mb-3 flex items-center gap-2">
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
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  />
                </svg>
                Áreas de Desarrollo
              </h3>
              <ul className="space-y-2">
                {descriptions.areasForDevelopment.map((a, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-amber-700"
                  >
                    <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-amber-400 flex-shrink-0" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ─── BEHAVIORAL ANALYSIS ─── */}
        <section className="report-section">
          <h2 className="section-title">Análisis Conductual Detallado</h2>

          <div className="space-y-6">
            {/* Communication */}
            <div className="p-5 bg-gray-50 rounded-xl">
              <h3 className="text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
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
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
                Estilo de Comunicación
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {descriptions.communicationStyle}
              </p>
            </div>

            {/* Leadership */}
            <div className="p-5 bg-gray-50 rounded-xl">
              <h3 className="text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-purple-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                Estilo de Liderazgo
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {descriptions.leadershipStyle}
              </p>
            </div>

            {/* Decision Making */}
            <div className="p-5 bg-gray-50 rounded-xl">
              <h3 className="text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-green-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                  />
                </svg>
                Toma de Decisiones
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {descriptions.decisionMaking}
              </p>
            </div>

            {/* Under Pressure */}
            <div className="p-5 bg-gray-50 rounded-xl">
              <h3 className="text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-red-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
                Comportamiento Bajo Presión
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {descriptions.underPressure}
              </p>
            </div>

            {/* Behavioral Tendencies */}
            <div className="p-5 bg-gray-50 rounded-xl">
              <h3 className="text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-amber-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                  />
                </svg>
                Tendencias Conductuales
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {descriptions.behavioralTendencies}
              </p>
            </div>

            {/* Team Role */}
            <div className="p-5 bg-gray-50 rounded-xl">
              <h3 className="text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-indigo-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                  />
                </svg>
                Rol en el Equipo
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {descriptions.teamRole}
              </p>
            </div>
          </div>
        </section>

        {/* ─── MOTIVATORS & ENVIRONMENT ─── */}
        <section className="report-section print-break">
          <h2 className="section-title">
            Motivadores y Ambiente Ideal
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-indigo-50 rounded-xl">
              <h3 className="text-sm font-bold text-indigo-800 mb-3">
                Principales Motivadores
              </h3>
              <ul className="space-y-2">
                {descriptions.motivators.map((m, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-indigo-700"
                  >
                    <span className="mt-0.5 text-indigo-400">▸</span>
                    {m}
                  </li>
                ))}
              </ul>
            </div>
            <div className="p-6 bg-cyan-50 rounded-xl">
              <h3 className="text-sm font-bold text-cyan-800 mb-3">
                Ambiente de Trabajo Ideal
              </h3>
              <ul className="space-y-2">
                {descriptions.idealEnvironment.map((e, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2 text-sm text-cyan-700"
                  >
                    <span className="mt-0.5 text-cyan-400">▸</span>
                    {e}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ─── COMPATIBILITY MATRIX ─── */}
        <section className="report-section">
          <h2 className="section-title">
            Guía de Interacción con Otros Perfiles
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                dim: "D",
                title: "Al interactuar con perfiles D (Dominancia)",
                tips: [
                  "Sea directo/a y vaya al grano",
                  "Enfóquese en resultados, no en procesos",
                  "Presente opciones y déjeles decidir",
                  "No pierda tiempo con detalles excesivos",
                ],
              },
              {
                dim: "I",
                title: "Al interactuar con perfiles I (Influencia)",
                tips: [
                  "Sea amigable y entusiasta",
                  "Permita tiempo para socializar",
                  "Reconozca sus contribuciones públicamente",
                  "Use un tono optimista y colaborativo",
                ],
              },
              {
                dim: "S",
                title: "Al interactuar con perfiles S (Estabilidad)",
                tips: [
                  "Sea paciente y predecible",
                  "Comunique cambios con anticipación",
                  "Muestre interés genuino por su bienestar",
                  "Proporcione un ambiente seguro y estable",
                ],
              },
              {
                dim: "C",
                title: "Al interactuar con perfiles C (Cumplimiento)",
                tips: [
                  "Presente datos y evidencias",
                  "Sea preciso/a y organizado/a",
                  "Dé tiempo para análisis y reflexión",
                  "Respete su necesidad de calidad y detalle",
                ],
              },
            ].map((section) => (
              <div
                key={section.dim}
                className="p-5 rounded-xl border-2"
                style={{
                  borderColor: `${getDimensionColor(section.dim)}30`,
                  backgroundColor: `${getDimensionColor(section.dim)}05`,
                }}
              >
                <h3
                  className="text-sm font-bold mb-3 flex items-center gap-2"
                  style={{ color: getDimensionColor(section.dim) }}
                >
                  <div
                    className="w-6 h-6 rounded flex items-center justify-center text-white text-xs font-bold"
                    style={{
                      backgroundColor: getDimensionColor(section.dim),
                    }}
                  >
                    {section.dim}
                  </div>
                  {section.title}
                </h3>
                <ul className="space-y-1.5">
                  {section.tips.map((tip, i) => (
                    <li
                      key={i}
                      className="text-xs text-gray-600 flex items-start gap-2"
                    >
                      <span className="text-gray-300 mt-0.5">•</span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ─── FOOTER ─── */}
        <footer className="text-center py-8 space-y-2">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm">
            <div className="w-6 h-6 rounded bg-gradient-to-br from-pda-dark to-pda-blue flex items-center justify-center">
              <span className="text-[8px] font-black text-white">DISC</span>
            </div>
            <span className="text-xs text-gray-500">
              Evaluación DISC — Informe PDA Profesional
            </span>
          </div>
          <p className="text-[10px] text-gray-400 max-w-lg mx-auto">
            Este informe fue generado con base en la metodología DISC de William
            Moulton Marston. Los resultados reflejan tendencias conductuales y no
            constituyen un diagnóstico psicológico. Se recomienda una
            interpretación profesional de los resultados para su mejor
            aprovechamiento.
          </p>
          <p className="text-[10px] text-gray-300">
            Generado el {dateStr} · Confidencial
          </p>
        </footer>
      </div>
    </main>
  );
}
