import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { getTemplates } from '../api/templates'
import { createPage } from '../api/pages'
import type { Template } from '../types'

export default function TemplatesList() {
  const [templates, setTemplates] = useState<Template[]>([])
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    getTemplates().then(res => setTemplates(res.data || [])).finally(() => setLoading(false))
  }, [])

  const handleSelect = async (template: Template) => {
    const name = prompt('اسم الصفحة:', template.name) || template.name
    const slug = prompt('المسار (slug):', template.name.toLowerCase().replace(/\s+/g, '-'))
    if (!slug) return
    try {
      const res = await createPage({ name, slug, templateId: template.id })
      navigate(`/editor/${res.id}`)
    } catch (err: any) {
      alert(err.response?.data?.error || 'حدث خطأ')
    }
  }

  if (loading) return <div className="p-6 text-center text-gray-400" dir="rtl">جاري تحميل القوالب...</div>

  return (
    <div className="p-6" dir="rtl">
      <h2 className="text-2xl font-bold text-white mb-8">مكتبة القوالب</h2>
      {templates.length === 0 ? (
        <div className="text-center py-20 text-gray-500">لا توجد قوالب متاحة حالياً</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {templates.map(t => (
            <div key={t.id} onClick={() => handleSelect(t)} className="bg-[#1a1a2e] rounded-2xl border border-gray-700/50 overflow-hidden cursor-pointer hover:border-indigo-500/50 transition-all group">
              <div className="h-40 bg-gradient-to-br from-indigo-900/40 to-purple-900/40 flex items-center justify-center">
                {t.thumbnailUrl ? <img src={t.thumbnailUrl} alt={t.name} className="w-full h-full object-cover" /> : <span className="text-4xl opacity-30">📄</span>}
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-white mb-1">{t.name}</h3>
                <p className="text-sm text-gray-400">{t.category || 'عام'}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
