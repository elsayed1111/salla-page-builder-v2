interface Props {
  products: any[]
  onInsert: (product: any) => void
  onRefresh: () => void
}

export default function SallaProductPicker({ products, onInsert, onRefresh }: Props) {
  return (
    <div className="p-2">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs text-gray-400">{products.length} منتج</span>
        <button onClick={onRefresh} className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors">🔄 تحديث</button>
      </div>
      {products.length === 0 ? (
        <p className="text-xs text-gray-500 text-center py-6">لا توجد منتجات. تأكد من اتصال متجرك.</p>
      ) : (
        <div className="space-y-2">
          {products.map((product: any) => {
            const img = product.image || product.thumbnail || 'https://placehold.co/80/1a1a2e/6366f1?text=📦'
            const name = product.name || 'منتج'
            const price = product.price || '—'
            const currency = product.currency || 'ر.س'
            return (
              <div key={product.id} onClick={() => onInsert(product)}
                className="bg-[#0f0f1e] border border-gray-700/50 rounded-lg p-2 flex gap-3 items-center cursor-pointer hover:border-indigo-500/50 transition-all">
                <img src={img} alt={name} className="w-12 h-12 rounded-lg object-cover shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-white truncate">{name}</p>
                  <p className="text-xs text-indigo-400 mt-0.5">{price} {currency}</p>
                </div>
                <span className="text-gray-600 text-lg shrink-0">+</span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
