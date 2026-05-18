import { useEffect, useRef, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import grapesjs, { type Editor } from 'grapesjs'
import 'grapesjs/dist/css/grapes.min.css'
import { getPage, updatePage } from '../api/pages'
import apiClient from '../api/client'
import { getCustomBlocks } from '../components/Editor/CustomBlocks'
import EditorToolbar from '../components/Editor/EditorToolbar'
import SallaProductPicker from '../components/Editor/SallaProductPicker'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001'
const GJS_STORAGE_KEY = 'gjs-project-data'

export default function PageEditor() {
  const { pageId } = useParams<{ pageId: string }>()
  const navigate = useNavigate()
  const editorRef = useRef<Editor | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [page, setPage] = useState<any>(null)
  const [saving, setSaving] = useState(false)
  const [activeTab, setActiveTab] = useState<'blocks' | 'products' | 'settings'>('blocks')
  const [products, setProducts] = useState<any[]>([])

  useEffect(() => {
    loadPage()
    return () => { editorRef.current?.destroy() }
  }, [pageId])

  const loadPage = async () => {
    try {
      const res = await getPage(pageId!)
      setPage(res)
      setTimeout(() => initEditor(res), 100)
    } catch { navigate('/pages') }
  }

  const initEditor = (pageData: any) => {
    if (!containerRef.current) return

    // Try to load from storage for recovery
    let savedData = null
    try {
      const stored = localStorage.getItem(`${GJS_STORAGE_KEY}-${pageId}`)
      if (stored) savedData = JSON.parse(stored)
    } catch {}

    // @ts-ignore
    const editor: Editor = grapesjs.init({
      container: containerRef.current,
      height: '100%',
      width: 'auto',
      storageManager: { type: 'none' },
      blockManager: { appendTo: '#blocks-container', blocks: getCustomBlocks() },
      styleManager: {
        appendTo: '#styles-container',
        sectors: [
          { name: 'المظهر', open: true, properties: ['display', 'position', 'width', 'height', 'margin', 'padding'] },
          { name: 'الألوان', open: false, properties: ['color', 'background-color', 'background'] },
          { name: 'الخط', open: false, properties: ['font-family', 'font-size', 'font-weight', 'text-align', 'line-height'] },
          { name: 'الحدود', open: false, properties: ['border', 'border-radius'] },
        ],
      },
      canvas: {
        styles: ['https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;800&display=swap'],
      },
      i18n: {
        locale: 'ar',
        messages: {
          ar: {
            styleManager: { empty: 'اختر عنصراً للتعديل', layer: 'طبقة', fileButton: 'رفع صورة' },
            traitManager: { empty: 'اختر عنصراً للخصائص' },
          },
        },
      },
      deviceManager: {
        devices: [
          { name: 'Desktop', width: '' },
          { name: 'Tablet', width: '768px' },
          { name: 'Mobile', width: '320px' },
        ],
      },
      panels: { defaults: [] },
    })

    // Load saved data
    const gjsData = pageData.metadata?.gjsData || savedData
    if (gjsData && Object.keys(gjsData).length > 0) {
      try { editor.loadProjectData(gjsData) } catch {}
    }

    // Auto-save every 30s to localStorage
    setInterval(() => {
      try {
        const data = editor.getProjectData()
        localStorage.setItem(`${GJS_STORAGE_KEY}-${pageId}`, JSON.stringify(data))
      } catch {}
    }, 30000)

    editor.on('update', () => {
      try {
        const data = editor.getProjectData()
        localStorage.setItem(`${GJS_STORAGE_KEY}-${pageId}`, JSON.stringify(data))
      } catch {}
    })

    editorRef.current = editor
  }

  const handleSave = async (status?: 'DRAFT' | 'PUBLISHED') => {
    if (!editorRef.current) return
    setSaving(true)
    try {
      const gjsData = editorRef.current.getProjectData()
      const html = editorRef.current.getHtml()
      const css = editorRef.current.getCss()
      const js = editorRef.current.getJs()

      await updatePage(pageId!, {
        metadata: { gjsData },
        htmlContent: html,
        cssContent: css,
        jsContent: js,
        ...(status && { status }),
      })

      localStorage.removeItem(`${GJS_STORAGE_KEY}-${pageId}`)
      if (status === 'PUBLISHED') alert('✅ تم نشر الصفحة بنجاح!')
    } catch { alert('❌ حدث خطأ أثناء الحفظ') }
    finally { setSaving(false) }
  }

  const insertProduct = (product: any) => {
    if (!editorRef.current) return
    const editor = editorRef.current
    const img = product.image || product.thumbnail || 'https://placehold.co/300x200/1a1a2e/6366f1?text=' + encodeURIComponent(product.name || 'منتج')
    const price = product.price || '—'
    const currency = product.currency || 'ر.س'
    const productHtml = `<div style="border:1px solid #e5e7eb;border-radius:12px;overflow:hidden;max-width:300px;font-family:Tajawal,Arial,sans-serif" dir="rtl"><img src="${img}" style="width:100%;height:200px;object-fit:cover" loading="lazy"/><div style="padding:16px"><h3 style="font-size:1.1rem;font-weight:700;margin-bottom:8px">${product.name || 'اسم المنتج'}</h3><div style="display:flex;justify-content:space-between;align-items:center"><span style="font-size:1.3rem;font-weight:700;color:#6366f1">${price} ${currency}</span><a href="#" style="background:#6366f1;color:#fff;padding:8px 20px;border-radius:8px;text-decoration:none;font-weight:600">أضف للسلة</a></div></div></div>`
    editor.addComponents(productHtml)
  }

  const loadProducts = async () => {
    try {
      const res = await apiClient.get('/products')
      setProducts(res.data.data || [])
    } catch { setProducts([]) }
  }

  if (!page) return <div className="h-screen flex items-center justify-center bg-[#0f0f1e] text-gray-400" dir="rtl">جاري تحميل المحرر...</div>

  return (
    <div className="h-screen flex flex-col bg-[#0f0f1e]" dir="rtl">
      <EditorToolbar
        page={page}
        saving={saving}
        onSaveDraft={() => handleSave('DRAFT')}
        onPublish={() => handleSave('PUBLISHED')}
        onBack={() => navigate('/pages')}
        previewUrl={page.status === 'PUBLISHED' ? `${API_URL}/api/v1/pages/render/${page.slug}` : null}
      />

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <aside className="w-72 bg-[#16162a] border-l border-gray-700/50 flex flex-col shrink-0">
          {/* Tabs */}
          <div className="flex border-b border-gray-700/50">
            {(['blocks', 'products', 'settings'] as const).map(tab => (
              <button key={tab} onClick={() => { setActiveTab(tab); if (tab === 'products') loadProducts() }}
                className={`flex-1 py-3 text-xs font-medium transition-colors ${activeTab === tab ? 'bg-[#0f0f1e] text-indigo-400 border-b-2 border-indigo-500' : 'text-gray-500 hover:text-gray-300'}`}>
                {tab === 'blocks' ? 'عناصر' : tab === 'products' ? 'منتجات' : 'إعدادات'}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto">
            {activeTab === 'blocks' && <div id="blocks-container" className="p-2" />}
            {activeTab === 'products' && <SallaProductPicker products={products} onInsert={insertProduct} onRefresh={loadProducts} />}
            {activeTab === 'settings' && (
              <div className="p-4 space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1">عنوان SEO</label>
                  <input type="text" defaultValue={page?.seoTitle || ''} onBlur={e => updatePage(pageId!, { metadata: { ...page.metadata, seoTitle: e.target.value } }).catch(() => {})}
                    className="w-full bg-[#0f0f1e] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1">وصف SEO</label>
                  <textarea rows={3} defaultValue={page?.seoDescription || ''} onBlur={e => updatePage(pageId!, { metadata: { ...page.metadata, seoDescription: e.target.value } }).catch(() => {})}
                    className="w-full bg-[#0f0f1e] border border-gray-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 resize-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-400 mb-1">المسار</label>
                  <input type="text" value={page.slug} readOnly dir="ltr"
                    className="w-full bg-[#0f0f1e] border border-gray-700 rounded-lg px-3 py-2 text-sm text-gray-500" />
                </div>
              </div>
            )}
          </div>

          {/* Styles Panel */}
          <div id="styles-container" className="border-t border-gray-700/50 max-h-60 overflow-y-auto" />
        </aside>

        {/* Canvas */}
        <div ref={containerRef} className="flex-1" />
      </div>
    </div>
  )
}
