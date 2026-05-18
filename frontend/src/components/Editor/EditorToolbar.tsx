interface Props {
  page: any
  saving: boolean
  onSaveDraft: () => void
  onPublish: () => void
  onBack: () => void
  previewUrl: string | null
}

export default function EditorToolbar({ page, saving, onSaveDraft, onPublish, onBack, previewUrl }: Props) {
  return (
    <header className="bg-[#16162a] border-b border-gray-700/50 px-4 py-2.5 flex items-center justify-between z-10 shrink-0">
      <div className="flex items-center gap-3">
        <button onClick={onBack} className="text-gray-400 hover:text-white transition-colors flex items-center gap-1 text-sm">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          لوحة التحكم
        </button>
        <span className="text-gray-600">|</span>
        <span className="font-semibold text-white text-sm">{page?.name || 'تحرير الصفحة'}</span>
        <span className={`text-xs px-2 py-0.5 rounded-full ${page?.status === 'PUBLISHED' ? 'bg-green-900/40 text-green-400' : 'bg-gray-800 text-gray-400'}`}>
          {page?.status === 'PUBLISHED' ? 'منشورة' : 'مسودة'}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button onClick={onSaveDraft} disabled={saving} className="px-4 py-1.5 border border-gray-600 text-gray-300 rounded-lg text-sm font-medium hover:bg-gray-800 disabled:opacity-50 transition-colors">
          {saving ? '⏳ جاري الحفظ...' : '💾 حفظ'}
        </button>
        <button onClick={onPublish} disabled={saving} className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-sm font-medium disabled:opacity-50 transition-colors">
          🚀 نشر
        </button>
        {previewUrl && (
          <a href={previewUrl} target="_blank" rel="noopener noreferrer" className="px-3 py-1.5 bg-green-900/30 text-green-400 border border-green-700/50 rounded-lg text-sm font-medium hover:bg-green-900/50 transition-colors">
            👁 معاينة
          </a>
        )}
      </div>
    </header>
  )
}
