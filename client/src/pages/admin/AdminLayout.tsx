/* =============================================================
   AdminLayout — GymManager
   Design: "Clean Authority" — Dark sidebar (#1A1A2E) + Light content
   Sidebar: Persistent, 240px, with icon + label navigation
   ============================================================= */

import { useState } from "react";
import { useLocation } from "wouter";
import {
  LayoutDashboard,
  Users,
  FileText,
  DollarSign,
  Calendar,
  ShieldCheck,
  UserPlus,
  CreditCard,
  Settings,
  LogOut,
  Menu,
  X,
  Dumbbell,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  path: string;
  icon: React.ReactNode;
  badge?: number;
}

const navItems: NavItem[] = [
  { label: "Dashboard", path: "/admin/dashboard", icon: <LayoutDashboard size={18} /> },
  { label: "Alunos", path: "/admin/students", icon: <Users size={18} /> },
  { label: "Matrículas", path: "/admin/enrollments", icon: <FileText size={18} /> },
  { label: "Financeiro", path: "/admin/financial", icon: <DollarSign size={18} /> },
  { label: "Turmas", path: "/admin/classes", icon: <Calendar size={18} /> },
  { label: "Controle de Acesso", path: "/admin/access", icon: <ShieldCheck size={18} /> },
  { label: "Leads", path: "/admin/leads", icon: <UserPlus size={18} />, badge: 3 },
  { label: "Planos", path: "/admin/plans", icon: <CreditCard size={18} /> },
  { label: "Configurações", path: "/admin/settings", icon: <Settings size={18} /> },
];

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [location, navigate] = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-[#F8F9FB] overflow-hidden">
      {/* Sidebar */}
      <aside
        className={cn(
          "flex flex-col transition-all duration-300 ease-in-out flex-shrink-0",
          "bg-[#1A1A2E] text-white",
          sidebarOpen ? "w-60" : "w-16"
        )}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-white/10">
          <div className="flex-shrink-0 w-8 h-8 bg-[#2563EB] rounded-lg flex items-center justify-center">
            <Dumbbell size={16} className="text-white" />
          </div>
          {sidebarOpen && (
            <div className="overflow-hidden">
              <p className="text-sm font-800 text-white leading-tight" style={{ fontWeight: 800 }}>GymManager</p>
              <p className="text-[10px] text-white/50 uppercase tracking-widest">Academia Pro</p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto">
          {navItems.map((item) => {
            const isActive = location === item.path || (item.path === "/admin/dashboard" && location === "/admin");
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-150 text-left",
                  isActive
                    ? "bg-[#2563EB] text-white shadow-sm"
                    : "text-white/60 hover:text-white hover:bg-white/10"
                )}
              >
                <span className="flex-shrink-0">{item.icon}</span>
                {sidebarOpen && (
                  <>
                    <span className="flex-1 truncate">{item.label}</span>
                    {item.badge && (
                      <span className="flex-shrink-0 bg-[#2563EB] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                    {isActive && <ChevronRight size={14} className="flex-shrink-0 opacity-60" />}
                  </>
                )}
              </button>
            );
          })}
        </nav>

        {/* User + Logout */}
        <div className="p-3 border-t border-white/10">
          {sidebarOpen ? (
            <div className="flex items-center gap-3 px-2 py-2">
              <div className="w-8 h-8 rounded-full bg-[#2563EB] flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                AD
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-white truncate">Admin</p>
                <p className="text-[10px] text-white/50 truncate">admin@gymmanager.com</p>
              </div>
              <button className="text-white/40 hover:text-white/80 transition-colors">
                <LogOut size={15} />
              </button>
            </div>
          ) : (
            <div className="flex justify-center">
              <button className="text-white/40 hover:text-white/80 transition-colors p-2">
                <LogOut size={15} />
              </button>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="flex-shrink-0 h-14 bg-white border-b border-gray-200 flex items-center px-4 gap-4 shadow-sm">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-gray-500 hover:text-gray-700 transition-colors"
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="flex-1">
            <h2 className="text-sm font-semibold text-gray-700">
              {navItems.find(n => n.path === location || (n.path === "/admin/dashboard" && location === "/admin"))?.label || "GymManager"}
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400 bg-gray-100 px-2 py-1 rounded-md font-mono">Academia Demo</span>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
