import { Plus, Check, Edit, Trash2 } from "lucide-react";
import { toast } from "sonner";

const plans = [
  { id: "1", name: "Mensal", price: "R$ 89,90", billing: "Mensal", duration: null as number | null, features: ["Acesso livre", "Vestiário", "Wi-Fi"], active: 450, showOnSite: true, popular: false },
  { id: "2", name: "Trimestral", price: "R$ 239,90", billing: "Trimestral", duration: 3, features: ["Acesso livre", "Vestiário", "Wi-Fi", "Avaliação física"], active: 280, showOnSite: true, popular: false },
  { id: "3", name: "Semestral", price: "R$ 449,90", billing: "Semestral", duration: 6, features: ["Acesso livre", "Vestiário", "Wi-Fi", "Avaliação física", "1 Aula coletiva/semana"], active: 180, showOnSite: true, popular: false },
  { id: "4", name: "Anual", price: "R$ 799,90", billing: "Anual", duration: 12, features: ["Acesso livre", "Vestiário", "Wi-Fi", "Avaliação física", "Aulas coletivas ilimitadas", "Personal 1x/mês"], active: 90, showOnSite: true, popular: true },
  { id: "5", name: "Corporativo", price: "R$ 69,90", billing: "Mensal", duration: null as number | null, features: ["Acesso livre", "Vestiário"], active: 120, showOnSite: false, popular: false },
];

export default function PlansPage() {
  return (
    <div className="space-y-5">
      <div className="gym-page-header flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Planos</h1>
          <p className="text-sm text-gray-500 mt-1">{plans.length} planos configurados</p>
        </div>
        <button
          onClick={() => toast.info("Funcionalidade em desenvolvimento")}
          className="flex items-center gap-2 bg-[#1A1A2E] hover:bg-[#2563EB] text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
        >
          <Plus size={16} /> Novo Plano
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {plans.map(plan => (
          <div
            key={plan.id}
            className={"bg-white rounded-lg border p-5 shadow-sm hover:shadow-md transition-shadow " + (plan.popular ? "border-blue-300 ring-1 ring-blue-200" : "border-gray-200")}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-bold text-gray-900">{plan.name}</h3>
                <p className="text-xs text-gray-400">{plan.billing}{plan.duration ? ` — ${plan.duration} meses` : ""}</p>
              </div>
              {!plan.showOnSite && (
                <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-0.5 rounded-full font-semibold">Interno</span>
              )}
              {plan.popular && (
                <span className="text-[10px] bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full font-semibold">Popular</span>
              )}
            </div>
            <p className="text-2xl font-bold text-gray-900 mb-3 tabular">
              {plan.price}
              <span className="text-sm font-normal text-gray-400">/{plan.billing.toLowerCase()}</span>
            </p>
            <ul className="space-y-1.5 mb-4">
              {plan.features.map(f => (
                <li key={f} className="flex items-center gap-2 text-xs text-gray-600">
                  <Check size={12} className="text-green-500 flex-shrink-0" />{f}
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-gray-50 flex items-center justify-between">
              <span className="text-xs text-gray-400">{plan.active} alunos ativos</span>
              <div className="flex items-center gap-2">
                <button onClick={() => toast.info("Editando " + plan.name)} className="text-gray-400 hover:text-blue-600 transition-colors">
                  <Edit size={14} />
                </button>
                <button onClick={() => toast.warning("Desativando " + plan.name)} className="text-gray-400 hover:text-red-600 transition-colors">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
