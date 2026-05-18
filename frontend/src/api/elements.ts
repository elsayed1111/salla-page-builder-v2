import apiClient from './client'
import type { ApiResponse, Element } from '../types'

export async function getElements(): Promise<Element[]> {
  const { data } = await apiClient.get<ApiResponse<Element[]>>('/elements')
  return data.data
}
