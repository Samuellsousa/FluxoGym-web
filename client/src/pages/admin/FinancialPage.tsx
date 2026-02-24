import { DollarSign, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const invoices = [
  { id: "1", student: "Maria Silva", amount: "R$ 89,90", due: "01/02/2025", method: "PIX", status: "PAGA" },
  { id: "2", student: "João Santos", amount: "R$ 239,90", due: "15/02/2025", method: "Cartão", status: "ABERTA" },
  { id: "3", student: "Ana Costa", amount: "R$ 449,90", due: "01/01/2025", method: "-", status: "ATRASADA" },
  { id: "4", student: "Pedro Lima", amount: "R$ 799,90", due: "01/02/2025", method: "Boleto", status: "PAGA" },
  { id: "5", student: "Carla Mendes", amount: "R$ 89,90", due: "01/12/2024", method: "-", status: "ATRASADA" },
  { id: "6", student: "Lucas Ferreira", amount: "R$ 239,90", due: "10/02/2025", method: "PIX", status: "ABERTA" },
];
const statusConfig: Record<string, string> = {
  PAGA: "bg-green-100 text-green-700",
  ABERTA: "bg-blue-100 text-blue-700",
  ATRASADA: "bg-red-100 text-red-700",
  CANCELADA: "bg-gray-100 text-gray-600",
};
const chartData = [
  { month: "Set", receita: 47200, despesas: 18500 },
  { month: "Out", receita: 45800, despesas: 19200 },
  { month: "Nov", receita: 51300, despesas: 17800 },
  { month: "Dez", receita: 49700, despesas: 20100 },
  { month: "Jan", receita: 53400, despesas: 18900 },
  { month: "Fev", receita: 56800, despesas: 19500 },
];
const kpis = [
  { label: "Receita do Mês", value: "R$ 56.800", icon: <DollarSign size={18} />, color: "text-green-600", bg: "bg-green-50" },
  { label: "Recebido", value: "R$ 48.320", icon: <CheckCircle size={18} />, color: "text-blue-600", bg: "bg-blue-50" },
  { label: "Inadimplência", value: "R$ 8.480", icon: <AlertTriangle size={18} />, color: "text-red-600", bg: "bg-red-50" },
  { label: "Lucro Líquido", value: "R$ 37.300", icon: <TrendingUp size={18} />, color: "text-purple-600", bg: "bg-purple-50" },
];

export default function FinancialPage() {
  return (
    <div className="space-y-5">
      <div className="gym-page-header">
        <h1 className="text-2xl font-bold text-gray-900">Financeiro</h1>
        <p className="text-sm text-gray-500 mt-1">Controle de mensalidades e fluxo de caixa</p>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map(k => (
          <div key={k.label} className="gym-stat-card">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{k.label}</p>
                <p className="text-xl font-bold text-gray-900 mt-1 tabular">{k.value}</p>
              </div>
              <div className={`${k.bg} ${k.color} p-2.5 rounded-lg`}>{k.icon}</div>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
        <h3 className="text-sm font-bold text-gray-900 mb-4">DRE Simplificado — Receitas vs. Despesas</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={chartData} barSize={16} barGap={4}>
            <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} tickFormatter={(v: number) => `R$${(v/1000).toFixed(0)}k`} />
            <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #E5E7EB", fontSize: "12px" }} formatter={(v: number) => `R$ ${v.toLocaleString("pt-BR")}`} />
            <Bar dataKey="receita" name="Receita" fill="#2563EB" radius={[3,3,0,0]} />
            <Bar dataKey="despesas" name="Despesas" fill="#FCA5A5" radius={[3,3,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-100">
          <h3 className="text-sm font-bold text-gray-900">Mensalidades</h3>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/80">
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Aluno</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Valor</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Vencimento</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Forma</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {invoices.map(inv => (
              <tr key={inv.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-4 py-3 font-medium text-gray-900">{inv.student}</td>
                <td className="px-4 py-3 font-semibold text-gray-900 font-mono text-xs">{inv.amount}</td>
                <td className="px-4 py-3 hidden md:table-cell text-xs font-mono text-gray-600">{inv.due}</td>
                <td className="px-4 py-3 hidden lg:table-cell text-xs text-gray-500">{inv.method}</td>
                <td className="px-4 py-3">
                  <span className={"gym-status-badge text-[10px] " + (statusConfig[inv.status] || "")}>
                    {inv.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  {inv.status !== "PAGA" && (
                    <button className="text-xs text-blue-600 hover:text-blue-800 font-semibold">
                      Registrar Pagamento
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
