import { Plus, UserPlus } from "lucide-react";
import { toast } from "sonner";

const leads = [
  { id: "1", name: "Roberto Alves", phone: "(11) 98765-4321", origin: "Instagram", status: "NOVO", date: "24/02/2026" },
  { id: "2", name: "Patrícia Souza", phone: "(11) 97654-3210", origin: "Site", status: "CONTATO_REALIZADO", date: "23/02/2026" },
  { id: "3", name: "Marcos Nunes", phone: "(11) 96543-2109", origin: "Indicação", status: "VISITA_AGENDADA", date: "22/02/2026" },
  { id: "4", name: "Juliana Pires", phone: "(11) 95432-1098", origin: "WhatsApp", status: "MATRICULADO", date: "20/02/2026" },
  { id: "5", name: "Diego Campos", phone: "(11) 94321-0987", origin: "Instagram", status: "PERDIDO", date: "18/02/2026" },
];
const statusConfig: Record<string, string> = {
  NOVO: "bg-blue-100 text-blue-700",
  CONTATO_REALIZADO: "bg-amber-100 text-amber-700",
  VISITA_AGENDADA: "bg-purple-100 text-purple-700",
  MATRICULADO: "bg-green-100 text-green-700",
  PERDIDO: "bg-gray-100 text-gray-500",
};
const statusLabel: Record<string, string> = {
  NOVO: "Novo",
  CONTATO_REALIZADO: "Contato Realizado",
  VISITA_AGENDADA: "Visita Agendada",
  MATRICULADO: "Matriculado",
  PERDIDO: "Perdido",
};

export default function LeadsPage() {
  return (
    <div className="space-y-5">
      <div className="gym-page-header flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Leads / Pré-Matrícula</h1>
          <p className="text-sm text-gray-500 mt-1">{leads.length} leads no funil</p>
        </div>
        <button
          onClick={() => toast.info("Funcionalidade em desenvolvimento")}
          className="flex items-center gap-2 bg-[#1A1A2E] hover:bg-[#2563EB] text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
        >
          <Plus size={16} /> Novo Lead
        </button>
      </div>
      <div className="grid grid-cols-5 gap-3">
        {["NOVO", "CONTATO_REALIZADO", "VISITA_AGENDADA", "MATRICULADO", "PERDIDO"].map(status => (
          <div key={status} className="bg-white rounded-lg border border-gray-200 p-3 shadow-sm">
            <p className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-2">{statusLabel[status]}</p>
            <p className="text-2xl font-bold text-gray-900">{leads.filter(l => l.status === status).length}</p>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/80">
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Lead</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Telefone</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Origem</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Data</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Ação</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {leads.map(lead => (
              <tr key={lead.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <UserPlus size={14} className="text-gray-300" />
                    <span className="font-medium text-gray-900">{lead.name}</span>
                  </div>
                </td>
                <td className="px-4 py-3 hidden md:table-cell text-xs font-mono text-gray-600">{lead.phone}</td>
                <td className="px-4 py-3 hidden lg:table-cell text-xs text-gray-500">{lead.origin}</td>
                <td className="px-4 py-3 hidden lg:table-cell text-xs font-mono text-gray-400">{lead.date}</td>
                <td className="px-4 py-3">
                  <span className={"gym-status-badge text-[10px] " + (statusConfig[lead.status] || "")}>
                    {statusLabel[lead.status]}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <button onClick={() => toast.info("Atualizando " + lead.name)} className="text-xs text-blue-600 hover:text-blue-800 font-semibold">
                    Atualizar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
