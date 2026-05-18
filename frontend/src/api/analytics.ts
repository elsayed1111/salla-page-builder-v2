import apiClient from './client'
import type { ApiResponse, HeatmapData, PageAnalytics } from '../types'

export async function getPageAnalytics(pageId: string): Promise<PageAnalytics> {
  const { data } = await apiClient.get<ApiResponse<PageAnalytics>>(`/analytics/pages/${pageId}`)
  return data.data
}

export async function getHeatmapData(pageId: string): Promise<HeatmapData> {
  const { data } = await apiClient.get<ApiResponse<HeatmapData>>(`/analytics/heatmap/${pageId}`)
  return data.data
}
