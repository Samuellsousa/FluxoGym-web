import { ShieldX, LogIn, LogOut, Clock, ShieldCheck } from "lucide-react";

const logs = [
  { id: "1", name: "Maria Silva", time: "09:42:15", type: "ENTRADA", device: "Catraca 1", reason: null },
  { id: "2", name: "João Santos", time: "09:38:02", type: "ENTRADA", device: "Catraca 1", reason: null },
  { id: "3", name: "Ana Costa", time: "09:31:44", type: "NEGADO", device: "Catraca 2", reason: "Mensalidade em atraso" },
  { id: "4", name: "Pedro Lima", time: "09:28:11", type: "ENTRADA", device: "Catraca 1", reason: null },
  { id: "5", name: "Carla Mendes", time: "09:15:33", type: "SAÍDA", device: "Catraca 1", reason: null },
  { id: "6", name: "Lucas Ferreira", time: "09:10:05", type: "ENTRADA", device: "Catraca 2", reason: null },
  { id: "7", name: "Fernanda Rocha", time: "09:02:58", type: "NEGADO", device: "Catraca 1", reason: "Matrícula cancelada" },
  { id: "8", name: "Rafael Oliveira", time: "08:55:20", type: "ENTRADA", device: "Catraca 2", reason: null },
];

type LogType = "ENTRADA" | "SAÍDA" | "NEGADO" | "CORTESIA";

const typeConfig: Record<LogType, { icon: React.ReactNode; className: string; label: string }> = {
  ENTRADA: { icon: <LogIn size={13} />, className: "bg-green-100 text-green-700", label: "Entrada" },
  SAÍDA: { icon: <LogOut size={13} />, className: "bg-blue-100 text-blue-700", label: "Saída" },
  NEGADO: { icon: <ShieldX size={13} />, className: "bg-red-100 text-red-700", label: "Negado" },
  CORTESIA: { icon: <ShieldCheck size={13} />, className: "bg-purple-100 text-purple-700", label: "Cortesia" },
};

export default function AccessControlPage() {
  const granted = logs.filter(l => l.type === "ENTRADA").length;
  const denied = logs.filter(l => l.type === "NEGADO").length;
  return (
    <div className="space-y-5">
      <div className="gym-page-header">
        <h1 className="text-2xl font-bold text-gray-900">Controle de Acesso</h1>
        <p className="text-sm text-gray-500 mt-1">Logs de catraca e biometria em tempo real</p>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="gym-stat-card">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Entradas Hoje</p>
          <p className="text-2xl font-bold text-gray-900 mt-1 tabular">{granted}</p>
        </div>
        <div className="gym-stat-card">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Acessos Negados</p>
          <p className="text-2xl font-bold text-red-600 mt-1 tabular">{denied}</p>
        </div>
        <div className="gym-stat-card">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Alunos na Academia</p>
          <p className="text-2xl font-bold text-gray-900 mt-1 tabular">12</p>
        </div>
      </div>
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
          <h3 className="text-sm font-bold text-gray-900">Log de Acessos — Hoje</h3>
          <div className="flex items-center gap-1.5 text-xs text-green-600 font-semibold">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />Ao vivo
          </div>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/80">
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Aluno</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Horário</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">Dispositivo</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Evento</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Motivo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {logs.map(log => {
              const config = typeConfig[log.type as LogType] || typeConfig.ENTRADA;
              return (
                <tr key={log.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 py-3 font-medium text-gray-900">{log.name}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1.5 text-xs font-mono text-gray-600">
                      <Clock size={11} className="text-gray-300" />{log.time}
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell text-xs text-gray-500">{log.device}</td>
                  <td className="px-4 py-3">
                    <span className={"gym-status-badge text-[10px] flex items-center gap-1 w-fit " + config.className}>
                      {config.icon}{config.label}
                    </span>
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell text-xs text-red-500">{log.reason || "—"}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
