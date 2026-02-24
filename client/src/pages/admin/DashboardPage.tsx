/* =============================================================
   DashboardPage — GymManager
   Design: "Clean Authority" — KPI cards + Charts
   ============================================================= */

import { useState } from "react";
import {
  Users,
  TrendingUp,
  AlertTriangle,
  DollarSign,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// Mock data
const revenueData = [
  { month: "Ago", value: 42500 },
  { month: "Set", value: 47200 },
  { month: "Out", value: 45800 },
  { month: "Nov", value: 51300 },
  { month: "Dez", value: 49700 },
  { month: "Jan", value: 53400 },
  { month: "Fev", value: 56800 },
];

const enrollmentData = [
  { month: "Ago", novas: 28, canceladas: 5 },
  { month: "Set", novas: 35, canceladas: 8 },
  { month: "Out", novas: 31, canceladas: 6 },
  { month: "Nov", novas: 42, canceladas: 4 },
  { month: "Dez", novas: 38, canceladas: 9 },
  { month: "Jan", novas: 45, canceladas: 7 },
  { month: "Fev", novas: 52, canceladas: 5 },
];

const planDistribution = [
  { name: "Mensal", value: 45, color: "#2563EB" },
  { name: "Trimestral", value: 28, color: "#1A1A2E" },
  { name: "Semestral", value: 18, color: "#3B82F6" },
  { name: "Anual", value: 9, color: "#93C5FD" },
];

const recentAccess = [
  { name: "Maria Silva", time: "09:42", status: "ENTRADA" },
  { name: "João Santos", time: "09:38", status: "ENTRADA" },
  { name: "Ana Costa", time: "09:31", status: "NEGADO" },
  { name: "Pedro Lima", time: "09:28", status: "ENTRADA" },
  { name: "Carla Mendes", time: "09:15", status: "SAÍDA" },
];

const kpis = [
  {
    label: "Alunos Ativos",
    value: "1.247",
    change: "+8.2%",
    positive: true,
    icon: <Users size={20} />,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    label: "Receita do Mês",
    value: "R$ 56.800",
    change: "+6.4%",
    positive: true,
    icon: <DollarSign size={20} />,
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    label: "Inadimplentes",
    value: "43",
    change: "-12.3%",
    positive: true,
    icon: <AlertTriangle size={20} />,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    label: "Novas Matrículas",
    value: "52",
    change: "+15.6%",
    positive: true,
    icon: <TrendingUp size={20} />,
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="gym-page-header">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Visão geral da academia — Fevereiro 2026</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="gym-stat-card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{kpi.label}</p>
                <p className="text-2xl font-bold text-gray-900 mt-1 tabular">{kpi.value}</p>
              </div>
              <div className={`${kpi.bg} ${kpi.color} p-2.5 rounded-lg`}>
                {kpi.icon}
              </div>
            </div>
            <div className="flex items-center gap-1 mt-3">
              {kpi.positive ? (
                <ArrowUpRight size={14} className="text-green-500" />
              ) : (
                <ArrowDownRight size={14} className="text-red-500" />
              )}
              <span className={`text-xs font-semibold ${kpi.positive ? "text-green-600" : "text-red-600"}`}>
                {kpi.change}
              </span>
              <span className="text-xs text-gray-400">vs. mês anterior</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-gray-900">Receita Mensal</h3>
              <p className="text-xs text-gray-400">Últimos 7 meses</p>
            </div>
            <span className="text-xs bg-blue-50 text-blue-700 font-semibold px-2.5 py-1 rounded-full">
              +34% no ano
            </span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={(v) => `R$${(v/1000).toFixed(0)}k`} />
              <Tooltip
                formatter={(value: number) => [`R$ ${value.toLocaleString("pt-BR")}`, "Receita"]}
                contentStyle={{ borderRadius: "8px", border: "1px solid #E5E7EB", fontSize: "12px" }}
              />
              <Area type="monotone" dataKey="value" stroke="#2563EB" strokeWidth={2} fill="url(#colorRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Plan Distribution */}
        <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
          <div className="mb-4">
            <h3 className="text-sm font-bold text-gray-900">Distribuição de Planos</h3>
            <p className="text-xs text-gray-400">Por tipo de plano</p>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={planDistribution} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                {planDistribution.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip formatter={(value: number) => [`${value}%`, ""]} contentStyle={{ borderRadius: "8px", fontSize: "12px" }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-2">
            {planDistribution.map((item) => (
              <div key={item.name} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-gray-600">{item.name}</span>
                </div>
                <span className="font-semibold text-gray-900 tabular">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Enrollment Chart */}
        <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-gray-900">Matrículas vs. Cancelamentos</h3>
              <p className="text-xs text-gray-400">Últimos 7 meses</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={enrollmentData} barSize={12} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #E5E7EB", fontSize: "12px" }} />
              <Bar dataKey="novas" name="Novas" fill="#2563EB" radius={[3, 3, 0, 0]} />
              <Bar dataKey="canceladas" name="Canceladas" fill="#FCA5A5" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Recent Access */}
        <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-gray-900">Acessos Recentes</h3>
              <p className="text-xs text-gray-400">Hoje — Catraca principal</p>
            </div>
            <Activity size={16} className="text-gray-400" />
          </div>
          <div className="space-y-3">
            {recentAccess.map((access, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-600">
                    {access.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-800">{access.name}</p>
                    <p className="text-[10px] text-gray-400 tabular">{access.time}</p>
                  </div>
                </div>
                <span className={`gym-status-badge text-[10px] ${
                  access.status === "ENTRADA" ? "bg-green-100 text-green-700" :
                  access.status === "NEGADO" ? "bg-red-100 text-red-700" :
                  "bg-gray-100 text-gray-600"
                }`}>
                  {access.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
