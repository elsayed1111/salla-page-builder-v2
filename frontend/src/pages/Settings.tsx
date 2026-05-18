import { useEffect, useState } from 'react'
import apiClient from '../api/client'
import type { User } from '../types'

export default function Settings() {
  const [user, setUser] = useState<User | null>(null)

  useEffect(() => {
    apiClient.get('/auth/me').then(res => setUser(res.data.user)).catch(() => {})
  }, [])

  return (
    <div className="p-6 max-w-2xl" dir="rtl">
      <h2 className="text-2xl font-bold text-white mb-8">الإعدادات</h2>
      <div className="bg-[#1a1a2e] border border-gray-700/50 rounded-2xl p-6 space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">معلومات الحساب</h3>
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-gray-700/30">
              <span className="text-gray-400">معرف المتجر</span>
              <span className="text-white font-mono text-sm">{user?.sallaMerchantId || '—'}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-700/30">
              <span className="text-gray-400">البريد الإلكتروني</span>
              <span className="text-white">{user?.email || '—'}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-400">تاريخ التسجيل</span>
              <span className="text-white">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString('ar-EG') : '—'}</span>
            </div>
          </div>
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">حالة الاتصال بسلة</h3>
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-green-500" />
            <span className="text-green-400">متصل</span>
          </div>
        </div>
      </div>
    </div>
  )
}
