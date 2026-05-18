import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { getPages } from '../api/pages'
import type { Page } from '../types'
import { formatDate, formatNumber } from '../utils/helpers'

export default function Dashboard() {
  const navigate = useNavigate()
  const [pages, setPages] = useState<Page[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getPages(1, 5)
      .then((res) => setPages(res.data))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const published = pages.filter((p) => p.status === 'published').length
  const totalViews = pages.reduce((s, p) => s + p.views, 0)
  const avgConversion = pages.length
    ? pages.reduce((s, p) => s + (p.conversionRate || 0), 0) / pages.length
    : 0

  const stats = [
    { label: 'إجمالي الصفحات', value: pages.length, icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', color: 'indigo' },
    { label: 'الصفحات المنشورة', value: published, icon: 'M5 13l4 4L19 7', color: 'green' },
    { label: 'إجمالي المشاهدات', value: formatNumber(totalViews), icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z', color: 'blue' },
    { label: 'معدل التحويل', value: `${avgConversion.toFixed(1)}%`, icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', color: 'amber' },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">لوحة التحكم</h1>
        <p className="mt-1 text-sm text-gray-500">مرحباً بك! هذه نظرة عامة على نشاط صفحاتك.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="card flex items-center gap-4">
            <div
              className={`rounded-xl p-3 ${
                stat.color === 'indigo' ? 'bg-indigo-100 text-indigo-600' :
                stat.color === 'green' ? 'bg-green-100 text-green-600' :
                stat.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                'bg-amber-100 text-amber-600'
              }`}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d={stat.icon} />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">{stat.label}</p>
              <p className="text-xl font-bold text-gray-900">
                {loading ? (
                  <span className="inline-block h-6 w-16 animate-pulse rounded bg-gray-200" />
                ) : (
                  stat.value
                )}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-500 p-6 text-white">
        <div className="flex-1">
          <h3 className="text-lg font-bold">ابدأ بإنشاء صفحتك الأولى</h3>
          <p className="mt-1 text-sm text-indigo-100">اختر من بين القوالب الجاهزة أو ابدأ من الصفر</p>
        </div>
        <button
          onClick={() => navigate('/pages')}
          className="rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-indigo-600 shadow-sm hover:bg-indigo-50 transition-colors"
        >
          إنشاء صفحة
        </button>
      </div>

      {/* Recent Pages */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">أحدث الصفحات</h2>
          <button onClick={() => navigate('/pages')} className="text-sm font-medium text-indigo-600 hover:text-indigo-500">
            عرض الكل ←
          </button>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card flex items-center gap-4 animate-pulse">
                <div className="h-10 w-10 rounded-lg bg-gray-200" />
                <div className="flex-1 space-y-2">
                  <div className="h-4 w-48 rounded bg-gray-200" />
                  <div className="h-3 w-32 rounded bg-gray-100" />
                </div>
              </div>
            ))}
          </div>
        ) : pages.length === 0 ? (
          <div className="card text-center py-12">
            <svg className="mx-auto h-12 w-12 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <p className="mt-4 text-sm font-medium text-gray-500">لا توجد صفحات حتى الآن</p>
            <button onClick={() => navigate('/pages')} className="btn-primary mt-4">
              إنشاء صفحتك الأولى
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {pages.map((page) => (
              <div
                key={page.id}
                onClick={() => navigate(`/editor/${page.id}`)}
                className="card flex cursor-pointer items-center gap-4"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-gray-900">{page.name}</p>
                  <p className="mt-0.5 text-xs text-gray-500">
                    /{page.slug} · {formatDate(page.updatedAt)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-xs text-gray-400">{page.views} مشاهدة</span>
                  <span
                    className={`badge ${
                      page.status === 'published' ? 'badge-success' :
                      page.status === 'draft' ? 'badge-warning' : 'badge-danger'
                    }`}
                  >
                    {page.status === 'published' ? 'منشور' : page.status === 'draft' ? 'مسودة' : 'مؤرشف'}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
