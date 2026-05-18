export interface User {
  id: string
  name?: string
  email: string
  avatar?: string
  storeId?: string
  storeName?: string
  storeUrl?: string
  sallaMerchantId?: string
  plan?: 'free' | 'pro' | 'enterprise'
  createdAt?: string
}

export interface Page {
  id: string
  name: string
  slug: string
  status: 'draft' | 'published' | 'archived' | 'DRAFT' | 'PUBLISHED'
  htmlContent?: string
  cssContent?: string
  jsContent?: string
  templateId?: string
  userId: string
  views: number
  viewsCount?: number
  conversionRate?: number
  metaTitle?: string
  metaDescription?: string
  metadata?: any
  publishedUrl?: string
  ogImage?: string
  createdAt: string
  updatedAt: string
  publishedAt?: string
}

export interface Template {
  id: string
  name: string
  description?: string
  category?: string
  thumbnail?: string
  thumbnailUrl?: string
  htmlContent: string
  cssContent?: string
  jsContent?: string
  isDefault?: boolean
  createdAt?: string
}

export interface Element {
  id: string
  name: string
  label: string
  category: string
  icon: string
  html: string
  css?: string
  attributes?: Record<string, string>
}

export interface CreatePagePayload {
  name: string
  slug: string
  templateId?: string
}

export interface UpdatePagePayload {
  name?: string
  slug?: string
  status?: 'draft' | 'published' | 'archived' | 'DRAFT' | 'PUBLISHED'
  htmlContent?: string
  cssContent?: string
  jsContent?: string
  metadata?: any
  metaTitle?: string
  metaDescription?: string
  ogImage?: string
}

export interface PageAnalytics {
  pageId: string
  views: number
  uniqueVisitors: number
  averageTimeOnPage: number
  bounceRate: number
  conversionRate: number
  topSources: { source: string; count: number }[]
  viewsOverTime: { date: string; count: number }[]
}

export interface HeatmapData {
  pageId: string
  points: { x: number; y: number; weight: number }[]
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
}
