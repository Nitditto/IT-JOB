import { useEffect, type ReactNode } from "react"
import { Link, useLocation } from "react-router"
import { useSidebarContext } from "../../context/SidebarContext"

interface SidebarItemProps {
  icon: ReactNode
  text: string
  to?: string
  onClick?: () => void
  /** Chỉ sáng khi đúng đường dẫn, không sáng ở các trang con. */
  end?: boolean
  /** Tiền tố đường dẫn khác cũng được tính là đang ở mục này (vd các trang con của cài đặt). */
  alsoMatch?: string
  danger?: boolean
}

const BASE_CLASS =
  "relative flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors"
const IDLE_CLASS = "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
const ACTIVE_CLASS =
  "bg-indigo-50 font-semibold text-indigo-700 before:absolute before:left-0 before:top-1/2 before:h-5 before:w-1 before:-translate-y-1/2 before:rounded-r-full before:bg-indigo-600 dark:bg-indigo-900/40 dark:text-indigo-300"
const DANGER_CLASS = "text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/30"

export function SidebarItem({ icon, text, to, onClick, end = false, alsoMatch, danger = false }: SidebarItemProps) {
  const { expanded } = useSidebarContext()
  const { pathname } = useLocation()
  const matchesTo = to ? (end ? pathname === to : pathname === to || pathname.startsWith(`${to}/`)) : false
  const isActive = matchesTo || (alsoMatch ? pathname.startsWith(alsoMatch) : false)

  useEffect(() => {
    if (isActive) {
      document.title = text
    }
  }, [isActive, text])

  const content = (
    <>
      <span className="flex h-5 w-5 shrink-0 items-center justify-center">{icon}</span>
      <span className={`truncate transition-opacity ${expanded ? "opacity-100" : "sr-only"}`}>{text}</span>
    </>
  )
  const layout = expanded ? "" : "justify-center px-0"
  const tone = danger ? DANGER_CLASS : isActive ? ACTIVE_CLASS : IDLE_CLASS

  return (
    <li>
      {to ? (
        <Link to={to} title={expanded ? undefined : text} aria-current={isActive ? "page" : undefined} className={`${BASE_CLASS} ${layout} ${tone}`}>
          {content}
        </Link>
      ) : (
        <button type="button" onClick={onClick} title={expanded ? undefined : text} className={`${BASE_CLASS} ${layout} ${tone}`}>
          {content}
        </button>
      )}
    </li>
  )
}
