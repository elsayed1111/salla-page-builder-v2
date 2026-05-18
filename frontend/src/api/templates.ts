import apiClient from './client'
import type { ApiResponse, PaginatedResponse, Template } from '../types'

export async function getTemplates(page = 1, limit = 20): Promise<PaginatedResponse<Template>> {
  const { data } = await apiClient.get<ApiResponse<PaginatedResponse<Template>>>('/templates', { params: { page, limit } })
  return data.data
}

export async function getTemplate(id: string): Promise<Template> {
  const { data } = await apiClient.get<ApiResponse<Template>>(`/templates/${id}`)
  return data.data
}
