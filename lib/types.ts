export interface Book {
  id?: string
  title: string
  author: string
  genre: string
  publishedYear: number
  status: "Available" | "Issued"
}

export interface ApiResponse<T> {
  data?: T
  error?: string
}

export interface PaginatedResponse<T> {
  data: T[]
  total: number
  page: number
  limit: number
}
