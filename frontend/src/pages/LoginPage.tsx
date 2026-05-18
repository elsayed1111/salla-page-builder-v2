import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'

export default function LoginPage() {
  const [searchParams] = useSearchParams()
  const [loading, setLoading] = useState(false)
  const error = searchParams.get('error')

  const handleLogin = () => {
    setLoading(true)
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1'
    window.location.href = `${apiUrl}/auth/salla`
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-cyan-50 px-4">
      <div className="w-full max-w-md">
        <div className="text-center">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-indigo-600 shadow-lg">
            <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">منشئ صفحات سلة</h1>
          <p className="mt-3 text-lg text-gray-500">
            أنشئ صفحات احترافية لمتجرك على سلة بكل سهولة
          </p>
        </div>

        <div className="mt-10">
          {error && (
            <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-center">
              <p className="text-sm font-medium text-red-700">
                {error === 'auth_failed'
                  ? 'فشل تسجيل الدخول. الرجاء المحاولة مرة أخرى.'
                  : error === 'store_required'
                    ? 'يجب أن يكون لديك متجر على سلة للمتابعة.'
                    : 'حدث خطأ غير متوقع.'}
              </p>
            </div>
          )}

          <button
            onClick={handleLogin}
            disabled={loading}
            className="flex w-full items-center justify-center gap-3 rounded-2xl bg-indigo-600 px-6 py-4 text-lg font-semibold text-white shadow-lg transition-all duration-200 hover:bg-indigo-500 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-wait disabled:opacity-70"
          >
            {loading ? (
              <>
                <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                جاري التوجيه...
              </>
            ) : (
              <>
                <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm-1 15l-5-5 1.41-1.41L11 14.17l4.59-4.58L17 11l-6 6z" />
                </svg>
                تسجيل الدخول بحساب سلة
              </>
            )}
          </button>

          <p className="mt-6 text-center text-sm text-gray-400">
            بالضغط على الزر أعلاه، سيتم توجيهك إلى سلة لتسجيل الدخول
          </p>
        </div>

        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          {[
            { icon: '📦', label: 'قوالب جاهزة' },
            { icon: '🎨', label: 'تصميم سهل' },
            { icon: '🚀', label: 'نشر فوري' },
          ].map((item) => (
            <div key={item.label} className="rounded-xl bg-white p-4 shadow-sm">
              <span className="text-2xl">{item.icon}</span>
              <p className="mt-2 text-xs font-medium text-gray-600">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
