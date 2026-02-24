import { useState } from "react";
import { Plus, Search, FileText } from "lucide-react";
import { toast } from "sonner";

const mockEnrollments = [
  { id: "1", student: "Maria Silva", plan: "Mensal", unit: "Matriz", start: "01/01/2025", due: "01/02/2025", value: "R$ 89,90", status: "ATIVA" },
  { id: "2", student: "João Santos", plan: "Trimestral", unit: "Filial Norte", start: "15/11/2024", due: "15/02/2025", value: "R$ 239,90", status: "ATIVA" },
  { id: "3", student: "Ana Costa", plan: "Semestral", unit: "Matriz", start: "01/08/2024", due: "01/02/2025", value: "R$ 449,90", status: "TRANCADA" },
  { id: "4", student: "Pedro Lima", plan: "Anual", unit: "Matriz", start: "01/02/2024", due: "01/02/2025", value: "R$ 799,90", status: "ATIVA" },
  { id: "5", student: "Carla Mendes", plan: "Mensal", unit: "Filial Sul", start: "01/12/2024", due: "01/01/2025", value: "R$ 89,90", status: "CANCELADA" },
];
const statusConfig: Record<string, string> = {
  ATIVA: "bg-green-100 text-green-700",
  TRANCADA: "bg-amber-100 text-amber-700",
  CANCELADA: "bg-red-100 text-red-700",
  VENCIDA: "bg-gray-100 text-gray-600",
};

export default function EnrollmentsPage() {
  const [search, setSearch] = useState("");
  const filtered = mockEnrollments.filter(e => e.student.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="space-y-5">
      <div className="gym-page-header flex items-start justify-between">
        <div><h1 className="text-2xl font-bold text-gray-900">Matrículas</h1><p className="text-sm text-gray-500 mt-1">{mockEnrollments.length} contratos</p></div>
        <button onClick={() => toast.info("Funcionalidade em desenvolvimento")} className="flex items-center gap-2 bg-[#1A1A2E] hover:bg-[#2563EB] text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors">
          <Plus size={16} /> Nova Matrícula
        </button>
      </div>
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input type="text" placeholder="Buscar por aluno..." value={search} onChange={e => setSearch(e.target.value)} className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
      </div>
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-gray-100 bg-gray-50/80">
            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Aluno</th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Plano</th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Unidade</th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Vencimento</th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Valor</th>
            <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
          </tr></thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map(e => (
              <tr key={e.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-4 py-3"><div className="flex items-center gap-2"><FileText size={14} className="text-gray-300" /><span className="font-medium text-gray-900">{e.student}</span></div></td>
                <td className="px-4 py-3 hidden md:table-cell text-xs text-gray-600">{e.plan}</td>
                <td className="px-4 py-3 hidden lg:table-cell text-xs text-gray-500">{e.unit}</td>
                <td className="px-4 py-3 hidden lg:table-cell text-xs font-mono text-gray-600">{e.due}</td>
                <td className="px-4 py-3 text-xs font-semibold text-gray-900 font-mono">{e.value}</td>
                <td className="px-4 py-3"><span className={"gym-status-badge text-[10px] " + (statusConfig[e.status] || "bg-gray-100 text-gray-600")}>{e.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
