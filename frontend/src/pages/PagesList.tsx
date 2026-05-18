import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getPages, createPage, deletePage } from '../api/pages'
import type { Page } from '../types'

export default function PagesList() {
  const [pages, setPages] = useState<Page[]>([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ name: '', slug: '' })
  const navigate = useNavigate()

  const load = async () => {
    try {
      const res = await getPages()
      setPages(res.data || [])
    } finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  const handleCreate = async () => {
    if (!form.name || !form.slug) return
    try {
      const res = await createPage(form)
      navigate(`/editor/${res.id}`)
    } catch (err: any) {
      alert(err.response?.data?.error || 'حدث خطأ')
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('هل أنت متأكد من حذف هذه الصفحة؟')) return
    await deletePage(id)
    load()
  }

  return (
    <div className="p-6" dir="rtl">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-white">صفحاتي</h2>
        <button onClick={() => setShowModal(true)} className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2.5 rounded-xl font-medium transition-colors">
          + إنشاء صفحة جديدة
        </button>
      </div>

      {loading ? (
        <div className="text-center py-20 text-gray-400">جاري التحميل...</div>
      ) : pages.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-400 text-lg mb-4">لا توجد صفحات بعد</p>
          <button onClick={() => setShowModal(true)} className="text-indigo-400 hover:text-indigo-300 font-medium">أنشئ صفحتك الأولى ←</button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {pages.map((page) => (
            <div key={page.id} className="bg-[#1a1a2e] rounded-2xl border border-gray-700/50 p-5 hover:border-indigo-500/50 transition-all">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-white text-lg">{page.name}</h3>
                  <p className="text-gray-400 text-sm">/{page.slug}</p>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                  page.status === 'PUBLISHED' ? 'bg-green-900/50 text-green-400 border border-green-700' : 'bg-gray-800 text-gray-400 border border-gray-700'
                }`}>
                  {page.status === 'PUBLISHED' ? 'منشور' : 'مسودة'}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
                <span>{page.viewsCount || 0} مشاهدة</span>
              </div>
              <div className="flex gap-2">
                <button onClick={() => navigate(`/editor/${page.id}`)} className="flex-1 bg-indigo-600/20 hover:bg-indigo-600/30 text-indigo-400 py-2 rounded-lg text-sm font-medium transition-colors">تعديل</button>
                <button onClick={() => handleDelete(page.id)} className="px-4 py-2 text-red-400 hover:bg-red-500/10 rounded-lg text-sm transition-colors">حذف</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-[#16162a] border border-gray-700/50 rounded-2xl p-6 w-full max-w-md mx-4">
            <h3 className="text-xl font-bold text-white mb-5">إنشاء صفحة جديدة</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">اسم الصفحة</label>
                <input type="text" value={form.name} onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))} placeholder="عرض رمضان" className="w-full bg-[#0f0f1e] border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-500" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">المسار (Slug)</label>
                <input type="text" value={form.slug} onChange={(e) => setForm(f => ({ ...f, slug: e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '-') }))} placeholder="ramadan-offer" className="w-full bg-[#0f0f1e] border border-gray-700 rounded-xl px-4 py-2.5 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 placeholder-gray-500" dir="ltr" />
                <p className="text-xs text-gray-500 mt-1">حروف إنجليزية صغيرة وأرقام وشرطات فقط</p>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <button onClick={handleCreate} className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2.5 rounded-xl font-medium transition-colors">إنشاء</button>
              <button onClick={() => setShowModal(false)} className="flex-1 border border-gray-600 text-gray-300 py-2.5 rounded-xl font-medium hover:bg-gray-800 transition-colors">إلغاء</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
