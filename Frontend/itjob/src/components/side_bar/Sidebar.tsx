import { ChevronsLeft, ChevronsRight } from "lucide-react"
import { useEffect, useState, type ReactNode } from "react"
import { Link } from "react-router"
import { SidebarContext } from "../../context/SidebarContext"
import { useAuth } from "@/context/AuthContext"

const COLLAPSE_BELOW_PX = 992
const DEFAULT_AVATAR = "/assets/images/avatar.jpg"
const ROLE_LABELS: Record<string, string> = {
  ROLE_USER: "Ứng viên",
  ROLE_COMPANY: "Nhà tuyển dụng",
  ROLE_ADMIN: "Quản trị viên",
}

interface SidebarAction {
  to: string
  label: string
  icon: ReactNode
}

interface SidebarProps {
  children: ReactNode
  action?: SidebarAction
}

export function SidebarGroup({ title, children }: { title: string; children: ReactNode }) {
  return (
    <li className="pt-4 first:pt-0">
      <p className="mb-1 hidden px-3 text-xs font-medium text-slate-500 group-data-[expanded=true]/sidebar:block">{title}</p>
      <div className="mx-2 mb-2 border-t border-slate-200 group-data-[expanded=true]/sidebar:hidden" aria-hidden />
      <ul className="flex flex-col gap-0.5">{children}</ul>
    </li>
  )
}

export default function Sidebar({ children, action }: SidebarProps) {
  const [expanded, setExpanded] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    if (window.matchMedia(`(max-width: ${COLLAPSE_BELOW_PX - 1}px)`).matches) {
      setExpanded(false)
    }
  }, [])

  return (
    <aside
      data-expanded={expanded}
      className={`group/sidebar relative z-40 h-full shrink-0 border-r border-slate-200 bg-white transition-[width] duration-200 ease-out dark:border-slate-800 dark:bg-slate-950 ${expanded ? "w-64" : "w-[72px]"}`}
    >
      <nav aria-label="Điều hướng dashboard" className="flex h-full flex-col">
        <div className={`flex items-center gap-3 border-b border-slate-200 p-4 dark:border-slate-800 ${expanded ? "" : "justify-center px-2"}`}>
          <img
            src={user?.avatar || DEFAULT_AVATAR}
            alt=""
            className="h-10 w-10 shrink-0 rounded-full border border-slate-200 object-cover"
          />
          {expanded && (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">{user?.name}</p>
              <p className="truncate text-xs text-slate-500">{user ? ROLE_LABELS[user.role] : ""}</p>
            </div>
          )}
        </div>

        {action && (
          <div className="px-3 pt-4">
            <Link
              to={action.to}
              title={expanded ? undefined : action.label}
              className={`flex h-10 items-center justify-center gap-2 rounded-full bg-indigo-600 text-sm font-semibold text-white transition-colors hover:bg-indigo-700 ${expanded ? "px-4" : "w-10 mx-auto"}`}
            >
              {action.icon}
              <span className={expanded ? "" : "sr-only"}>{action.label}</span>
            </Link>
          </div>
        )}

        <SidebarContext.Provider value={{ expanded }}>
          <ul className="no-scrollbar flex-1 overflow-y-auto px-3 py-4">{children}</ul>
        </SidebarContext.Provider>

        <div className="border-t border-slate-200 p-3 dark:border-slate-800">
          <button
            type="button"
            onClick={() => setExpanded((value) => !value)}
            aria-expanded={expanded}
            aria-label={expanded ? "Thu gọn thanh bên" : "Mở rộng thanh bên"}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 ${expanded ? "" : "justify-center px-0"}`}
          >
            {expanded ? <ChevronsLeft size={18} /> : <ChevronsRight size={18} />}
            {expanded && "Thu gọn"}
          </button>
        </div>
      </nav>
    </aside>
  )
}
