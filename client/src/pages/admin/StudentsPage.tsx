/* =============================================================
   StudentsPage — GymManager
   Design: "Clean Authority" — Data table with search + filters
   ============================================================= */

import { useState } from "react";
import { Search, Plus, Filter, MoreHorizontal, Eye, Edit, Ban, Users } from "lucide-react";
import { toast } from "sonner";

type StudentStatus = "ATIVO" | "INATIVO" | "TRANCADO" | "CANCELADO" | "BLOQUEADO";

interface Student {
  id: string;
  name: string;
  email: string;
  phone: string;
  cpf: string;
  status: StudentStatus;
  plan: string;
  since: string;
  avatar: string;
}

const mockStudents: Student[] = [
  { id: "1", name: "Maria Silva", email: "maria@email.com", phone: "(11) 99999-0001", cpf: "123.456.789-00", status: "ATIVO", plan: "Mensal", since: "Jan 2025", avatar: "MS" },
  { id: "2", name: "João Santos", email: "joao@email.com", phone: "(11) 99999-0002", cpf: "234.567.890-11", status: "ATIVO", plan: "Trimestral", since: "Mar 2024", avatar: "JS" },
  { id: "3", name: "Ana Costa", email: "ana@email.com", phone: "(11) 99999-0003", cpf: "345.678.901-22", status: "TRANCADO", plan: "Semestral", since: "Jun 2024", avatar: "AC" },
  { id: "4", name: "Pedro Lima", email: "pedro@email.com", phone: "(11) 99999-0004", cpf: "456.789.012-33", status: "ATIVO", plan: "Anual", since: "Fev 2023", avatar: "PL" },
  { id: "5", name: "Carla Mendes", email: "carla@email.com", phone: "(11) 99999-0005", cpf: "567.890.123-44", status: "BLOQUEADO", plan: "Mensal", since: "Ago 2024", avatar: "CM" },
  { id: "6", name: "Lucas Ferreira", email: "lucas@email.com", phone: "(11) 99999-0006", cpf: "678.901.234-55", status: "ATIVO", plan: "Trimestral", since: "Nov 2024", avatar: "LF" },
  { id: "7", name: "Fernanda Rocha", email: "fernanda@email.com", phone: "(11) 99999-0007", cpf: "789.012.345-66", status: "CANCELADO", plan: "Mensal", since: "Mai 2024", avatar: "FR" },
  { id: "8", name: "Rafael Oliveira", email: "rafael@email.com", phone: "(11) 99999-0008", cpf: "890.123.456-77", status: "ATIVO", plan: "Anual", since: "Jan 2024", avatar: "RO" },
];

const statusConfig: Record<StudentStatus, { label: string; className: string }> = {
  ATIVO: { label: "Ativo", className: "bg-green-100 text-green-700" },
  INATIVO: { label: "Inativo", className: "bg-gray-100 text-gray-600" },
  TRANCADO: { label: "Trancado", className: "bg-amber-100 text-amber-700" },
  CANCELADO: { label: "Cancelado", className: "bg-red-100 text-red-700" },
  BLOQUEADO: { label: "Bloqueado", className: "bg-red-200 text-red-800" },
};

const avatarColors = ["bg-blue-500", "bg-purple-500", "bg-green-500", "bg-amber-500", "bg-pink-500", "bg-indigo-500"];

export default function StudentsPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [showModal, setShowModal] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const filtered = mockStudents.filter((s) => {
    const matchSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.email.toLowerCase().includes(search.toLowerCase()) ||
      s.cpf.includes(search);
    const matchStatus = statusFilter === "all" || s.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="gym-page-header flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Alunos</h1>
          <p className="text-sm text-gray-500 mt-1">{mockStudents.length} alunos cadastrados</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-[#1A1A2E] hover:bg-[#2563EB] text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors duration-150"
        >
          <Plus size={16} />
          Novo Aluno
        </button>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Buscar por nome, e-mail ou CPF..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={15} className="text-gray-400" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2.5 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
          >
            <option value="all">Todos os status</option>
            <option value="ATIVO">Ativo</option>
            <option value="INATIVO">Inativo</option>
            <option value="TRANCADO">Trancado</option>
            <option value="CANCELADO">Cancelado</option>
            <option value="BLOQUEADO">Bloqueado</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 bg-gray-50/80">
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Aluno</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">CPF</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Plano</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">Desde</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Ações</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.map((student, i) => {
              const colorClass = avatarColors[i % avatarColors.length];
              const statusInfo = statusConfig[student.status];
              return (
                <tr key={student.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full ${colorClass} flex items-center justify-center text-xs font-bold text-white flex-shrink-0`}>
                        {student.avatar}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{student.name}</p>
                        <p className="text-xs text-gray-400">{student.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <span className="tabular text-xs text-gray-600 font-mono">{student.cpf}</span>
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    <span className="text-xs text-gray-700">{student.plan}</span>
                  </td>
                  <td className="px-4 py-3 hidden lg:table-cell">
                    <span className="text-xs text-gray-500">{student.since}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`gym-status-badge ${statusInfo.className}`}>
                      {statusInfo.label}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="relative inline-block">
                      <button
                        onClick={() => setOpenMenu(openMenu === student.id ? null : student.id)}
                        className="text-gray-400 hover:text-gray-600 p-1.5 rounded-md hover:bg-gray-100 transition-colors"
                      >
                        <MoreHorizontal size={16} />
                      </button>
                      {openMenu === student.id && (
                        <div className="absolute right-0 top-8 bg-white border border-gray-200 rounded-lg shadow-lg z-10 py-1 w-40">
                          <button
                            onClick={() => { toast.info("Visualizando " + student.name); setOpenMenu(null); }}
                            className="flex items-center gap-2 w-full px-3 py-2 text-xs text-gray-700 hover:bg-gray-50"
                          >
                            <Eye size={13} /> Ver perfil
                          </button>
                          <button
                            onClick={() => { toast.info("Editando " + student.name); setOpenMenu(null); }}
                            className="flex items-center gap-2 w-full px-3 py-2 text-xs text-gray-700 hover:bg-gray-50"
                          >
                            <Edit size={13} /> Editar
                          </button>
                          <button
                            onClick={() => { toast.warning("Bloqueando " + student.name); setOpenMenu(null); }}
                            className="flex items-center gap-2 w-full px-3 py-2 text-xs text-red-600 hover:bg-red-50"
                          >
                            <Ban size={13} /> Bloquear
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>

        {filtered.length === 0 && (
          <div className="text-center py-12 text-gray-400">
            <Users size={32} className="mx-auto mb-3 opacity-30" />
            <p className="text-sm">Nenhum aluno encontrado</p>
          </div>
        )}

        {/* Pagination */}
        <div className="px-4 py-3 border-t border-gray-100 flex items-center justify-between">
          <p className="text-xs text-gray-400">{filtered.length} resultado(s)</p>
          <div className="flex items-center gap-1">
            <button className="px-3 py-1.5 text-xs border border-gray-200 rounded-md text-gray-600 hover:bg-gray-50">Anterior</button>
            <button className="px-3 py-1.5 text-xs bg-[#1A1A2E] text-white rounded-md">1</button>
            <button className="px-3 py-1.5 text-xs border border-gray-200 rounded-md text-gray-600 hover:bg-gray-50">2</button>
            <button className="px-3 py-1.5 text-xs border border-gray-200 rounded-md text-gray-600 hover:bg-gray-50">Próximo</button>
          </div>
        </div>
      </div>

      {/* New Student Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h3 className="text-base font-bold text-gray-900">Cadastrar Novo Aluno</h3>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>
            <div className="p-5 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Nome Completo *</label>
                  <input type="text" placeholder="Ex: Maria Silva" className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">E-mail *</label>
                  <input type="email" placeholder="maria@email.com" className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">CPF</label>
                  <input type="text" placeholder="000.000.000-00" className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 font-mono" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Telefone</label>
                  <input type="tel" placeholder="(11) 99999-9999" className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1.5 uppercase tracking-wide">Data de Nascimento</label>
                  <input type="date" className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400" />
                </div>
              </div>
              <div className="flex items-start gap-2 pt-2">
                <input type="checkbox" id="lgpd" className="mt-0.5 cursor-pointer" />
                <label htmlFor="lgpd" className="text-xs text-gray-500 cursor-pointer">
                  Confirmo que o aluno deu consentimento para armazenamento de dados conforme a <span className="text-blue-600 underline">LGPD</span>. *
                </label>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 p-5 border-t border-gray-100">
              <button onClick={() => setShowModal(false)} className="px-4 py-2.5 text-sm font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50">
                Cancelar
              </button>
              <button
                onClick={() => { toast.success("Aluno cadastrado com sucesso!"); setShowModal(false); }}
                className="px-4 py-2.5 text-sm font-semibold text-white bg-[#1A1A2E] hover:bg-[#2563EB] rounded-lg transition-colors"
              >
                Cadastrar Aluno
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
