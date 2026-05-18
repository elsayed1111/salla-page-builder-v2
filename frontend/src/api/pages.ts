import apiClient from './client'
import type { ApiResponse, CreatePagePayload, Page, PaginatedResponse, UpdatePagePayload } from '../types'

export async function getPages(page = 1, limit = 20): Promise<PaginatedResponse<Page>> {
  const { data } = await apiClient.get<ApiResponse<PaginatedResponse<Page>>>('/pages', { params: { page, limit } })
  return data.data
}

export async function getPage(id: string): Promise<Page> {
  const { data } = await apiClient.get<ApiResponse<Page>>(`/pages/${id}`)
  return data.data
}

export async function createPage(payload: CreatePagePayload): Promise<Page> {
  const { data } = await apiClient.post<ApiResponse<Page>>('/pages', payload)
  return data.data
}

export async function updatePage(id: string, payload: UpdatePagePayload): Promise<Page> {
  const { data } = await apiClient.put<ApiResponse<Page>>(`/pages/${id}`, payload)
  return data.data
}

export async function deletePage(id: string): Promise<void> {
  await apiClient.delete(`/pages/${id}`)
}
