import { useNavigate } from 'react-router-dom'

interface NavItem {
  path: string
  label: string
  icon: string
}

interface SidebarProps {
  open: boolean
  navItems: NavItem[]
  currentPath: string
  onClose: () => void
}

export default function Sidebar({ open, navItems, currentPath, onClose }: SidebarProps) {
  const navigate = useNavigate()

  const isActive = (path: string) => {
    if (path === '/dashboard') return currentPath === '/dashboard'
    return currentPath.startsWith(path)
  }

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-gray-600/50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 right-0 z-50 flex w-64 flex-col border-l border-gray-200 bg-white transition-transform duration-300 ease-in-out lg:translate-x-0 ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        {/* Logo */}
        <div className="flex h-16 shrink-0 items-center gap-3 border-b border-gray-200 px-6">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600">
            <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </div>
          <span className="text-lg font-bold text-gray-900">صلة</span>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => {
                navigate(item.path)
                onClose()
              }}
              className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                isActive(item.path)
                  ? 'bg-indigo-50 text-indigo-700'
                  : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
              }`}
            >
              <svg
                className={`h-5 w-5 shrink-0 ${isActive(item.path) ? 'text-indigo-600' : 'text-gray-400 group-hover:text-gray-500'}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.5}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
              </svg>
              {item.label}
              {isActive(item.path) && (
                <div className="mr-auto h-2 w-2 rounded-full bg-indigo-600" />
              )}
            </button>
          ))}
        </nav>

        {/* Footer */}
        <div className="border-t border-gray-200 p-4">
          <div className="rounded-lg bg-gray-50 p-3">
            <p className="text-xs font-medium text-gray-500">منشئ صفحات سلة</p>
            <p className="mt-1 text-xs text-gray-400">الإصدار 1.0.0</p>
          </div>
        </div>
      </aside>
    </>
  )
}
