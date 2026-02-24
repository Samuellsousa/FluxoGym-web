import { Plus, Calendar, Users, Clock } from "lucide-react";
import { toast } from "sonner";

const classes = [
  { id: "1", name: "Spinning", instructor: "Prof. Carlos", time: "07:00 - 08:00", days: "Seg/Qua/Sex", capacity: 20, enrolled: 18, unit: "Matriz" },
  { id: "2", name: "Yoga", instructor: "Prof. Ana", time: "09:00 - 10:00", days: "Ter/Qui", capacity: 15, enrolled: 12, unit: "Matriz" },
  { id: "3", name: "Funcional", instructor: "Prof. Marcos", time: "18:00 - 19:00", days: "Seg a Sex", capacity: 25, enrolled: 25, unit: "Filial Norte" },
  { id: "4", name: "Pilates", instructor: "Prof. Juliana", time: "10:00 - 11:00", days: "Ter/Qui/Sáb", capacity: 10, enrolled: 8, unit: "Filial Sul" },
  { id: "5", name: "Zumba", instructor: "Prof. Fernanda", time: "19:00 - 20:00", days: "Seg/Qua/Sex", capacity: 30, enrolled: 22, unit: "Matriz" },
];

export default function GroupClassesPage() {
  return (
    <div className="space-y-5">
      <div className="gym-page-header flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Turmas e Aulas Coletivas</h1>
          <p className="text-sm text-gray-500 mt-1">{classes.length} turmas ativas</p>
        </div>
        <button
          onClick={() => toast.info("Funcionalidade em desenvolvimento")}
          className="flex items-center gap-2 bg-[#1A1A2E] hover:bg-[#2563EB] text-white text-sm font-semibold px-4 py-2.5 rounded-lg transition-colors"
        >
          <Plus size={16} /> Nova Turma
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {classes.map(c => {
          const occupancy = Math.round((c.enrolled / c.capacity) * 100);
          const isFull = c.enrolled >= c.capacity;
          return (
            <div key={c.id} className="bg-white rounded-lg border border-gray-200 p-5 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-bold text-gray-900">{c.name}</h3>
                  <p className="text-xs text-gray-500 mt-0.5">{c.instructor}</p>
                </div>
                <span className={"gym-status-badge text-[10px] " + (isFull ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700")}>
                  {isFull ? "LOTADA" : "VAGAS"}
                </span>
              </div>
              <div className="space-y-2 text-xs text-gray-600">
                <div className="flex items-center gap-2"><Clock size={12} className="text-gray-400" />{c.time}</div>
                <div className="flex items-center gap-2"><Calendar size={12} className="text-gray-400" />{c.days}</div>
                <div className="flex items-center gap-2"><Users size={12} className="text-gray-400" />{c.enrolled}/{c.capacity} alunos</div>
              </div>
              <div className="mt-3">
                <div className="flex justify-between text-[10px] text-gray-400 mb-1">
                  <span>Ocupação</span><span>{occupancy}%</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={"h-full rounded-full transition-all " + (isFull ? "bg-red-400" : occupancy > 75 ? "bg-amber-400" : "bg-blue-500")}
                    style={{ width: `${occupancy}%` }}
                  />
                </div>
              </div>
              <div className="mt-3 pt-3 border-t border-gray-50 flex items-center justify-between">
                <span className="text-[10px] text-gray-400">{c.unit}</span>
                <button onClick={() => toast.info("Gerenciando " + c.name)} className="text-xs text-blue-600 hover:text-blue-800 font-semibold">Gerenciar</button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
