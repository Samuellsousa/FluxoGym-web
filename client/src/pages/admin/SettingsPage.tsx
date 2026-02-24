import { Save, Building2, Palette, Bell, Shield } from "lucide-react";
import { toast } from "sonner";

export default function SettingsPage() {
  return (
    <div className="space-y-5">
      <div className="gym-page-header">
        <h1 className="text-2xl font-bold text-gray-900">Configurações</h1>
        <p className="text-sm text-gray-500 mt-1">Configurações do tenant e da academia</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Building2 size={16} className="text-gray-500" />
              <h3 className="text-sm font-bold text-gray-900">Dados da Academia</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {([
                ["Nome da Academia", "Academia Fitness Pro"],
                ["CNPJ", "12.345.678/0001-90"],
                ["E-mail", "contato@academia.com"],
                ["Telefone", "(11) 3333-4444"],
                ["WhatsApp", "(11) 99999-0000"],
                ["Instagram", "@academiafitnesspr"],
              ] as [string, string][]).map(([label, val]) => (
                <div key={label}>
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">{label}</label>
                  <input
                    defaultValue={val}
                    className="w-full px-3 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400"
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Palette size={16} className="text-gray-500" />
              <h3 className="text-sm font-bold text-gray-900">Identidade Visual</h3>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Cor Primária</label>
                <div className="flex items-center gap-2">
                  <input type="color" defaultValue="#1A1A2E" className="w-10 h-10 rounded border border-gray-200 cursor-pointer" />
                  <span className="text-sm font-mono text-gray-600">#1A1A2E</span>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Cor de Destaque</label>
                <div className="flex items-center gap-2">
                  <input type="color" defaultValue="#2563EB" className="w-10 h-10 rounded border border-gray-200 cursor-pointer" />
                  <span className="text-sm font-mono text-gray-600">#2563EB</span>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Shield size={16} className="text-gray-500" />
              <h3 className="text-sm font-bold text-gray-900">Regras de Negócio</h3>
            </div>
            <div className="space-y-3">
              {([
                ["Tolerância de inadimplência (dias)", "3"],
                ["Multa por atraso (%)", "2"],
                ["Juros mensais (%)", "1"],
                ["Antecedência para cancelar aula (horas)", "2"],
              ] as [string, string][]).map(([label, val]) => (
                <div key={label} className="flex items-center justify-between">
                  <label className="text-sm text-gray-600">{label}</label>
                  <input
                    defaultValue={val}
                    className="w-24 px-3 py-1.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-right font-mono"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <div className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <Bell size={16} className="text-gray-500" />
              <h3 className="text-sm font-bold text-gray-900">Notificações</h3>
            </div>
            <div className="space-y-3">
              {([
                ["Aviso de vencimento (D-7)", true],
                ["Aviso de vencimento (D-3)", true],
                ["Aviso de vencimento (D-1)", true],
                ["Alerta de inadimplência", true],
                ["Novo lead cadastrado", false],
              ] as [string, boolean][]).map(([label, checked]) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">{label}</span>
                  <input type="checkbox" defaultChecked={checked} className="cursor-pointer" />
                </div>
              ))}
            </div>
          </div>
          <button
            onClick={() => toast.success("Configurações salvas!")}
            className="w-full flex items-center justify-center gap-2 bg-[#1A1A2E] hover:bg-[#2563EB] text-white text-sm font-semibold px-4 py-3 rounded-lg transition-colors"
          >
            <Save size={16} /> Salvar Configurações
          </button>
        </div>
      </div>
    </div>
  );
}
