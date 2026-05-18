import { useEffect, useRef } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import apiClient from '../api/client'
import type { ApiResponse, User } from '../types'

export default function OAuthCallback() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const processed = useRef(false)

  useEffect(() => {
    if (processed.current) return
    processed.current = true

    const token = searchParams.get('token')
    const error = searchParams.get('error')

    if (error) {
      navigate(`/login?error=${encodeURIComponent(error)}`, { replace: true })
      return
    }

    if (!token) {
      navigate('/login?error=auth_failed', { replace: true })
      return
    }

    localStorage.setItem('auth_token', token)

    apiClient
      .get<ApiResponse<User>>('/auth/me')
      .then(({ data }) => {
        if (data.success) {
          localStorage.setItem('auth_user', JSON.stringify(data.data))
          navigate('/dashboard', { replace: true })
        }
      })
      .catch(() => {
        localStorage.removeItem('auth_token')
        navigate('/login?error=auth_failed', { replace: true })
      })
  }, [navigate, searchParams])

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
      <div className="text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
        <p className="mt-6 text-lg font-medium text-gray-600">جاري تسجيل الدخول...</p>
        <p className="mt-2 text-sm text-gray-400">يرجى الانتظار حتى يتم تحويلك</p>
      </div>
    </div>
  )
}
