import type { Book, ApiResponse } from "./types"

const API_BASE_URL = "http://localhost:5000"

class BookAPI {
  private baseUrl: string

  constructor() {
    this.baseUrl = API_BASE_URL
  }

  async getAllBooks(): Promise<ApiResponse<Book[]>> {
    try {
      console.log("[v0] Fetching books from:", `${this.baseUrl}/books`)
      const response = await fetch(`${this.baseUrl}/books`)
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      console.log("[v0] Fetched books:", data.length, "books")
      return { data }
    } catch (error) {
      console.log("[v0] Error fetching books:", error)
      return { error: error instanceof Error ? error.message : "Failed to fetch books" }
    }
  }

  async createBook(book: Omit<Book, "id">): Promise<ApiResponse<Book>> {
    try {
      console.log("[v0] Creating book:", book)
      const response = await fetch(`${this.baseUrl}/books`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(book),
      })
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      console.log("[v0] Created book:", data)
      return { data }
    } catch (error) {
      console.log("[v0] Error creating book:", error)
      return { error: error instanceof Error ? error.message : "Failed to create book" }
    }
  }

  async updateBook(id: string, book: Omit<Book, "id">): Promise<ApiResponse<Book>> {
    try {
      console.log("[v0] Updating book:", id, book)
      const response = await fetch(`${this.baseUrl}/books/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...book, id }),
      })
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      const data = await response.json()
      console.log("[v0] Updated book:", data)
      return { data }
    } catch (error) {
      console.log("[v0] Error updating book:", error)
      return { error: error instanceof Error ? error.message : "Failed to update book" }
    }
  }

  async deleteBook(id: string): Promise<ApiResponse<void>> {
    try {
      console.log("[v0] Deleting book:", id)
      const response = await fetch(`${this.baseUrl}/books/${id}`, {
        method: "DELETE",
      })
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }
      console.log("[v0] Deleted book:", id)
      return {}
    } catch (error) {
      console.log("[v0] Error deleting book:", error)
      return { error: error instanceof Error ? error.message : "Failed to delete book" }
    }
  }
}

export const bookAPI = new BookAPI()

export async function getAllBooksAction(): Promise<ApiResponse<Book[]>> {
  return await bookAPI.getAllBooks()
}

export async function createBookAction(book: Omit<Book, "id">): Promise<ApiResponse<Book>> {
  return await bookAPI.createBook(book)
}

export async function updateBookAction(id: string, book: Omit<Book, "id">): Promise<ApiResponse<Book>> {
  return await bookAPI.updateBook(id, book)
}

export async function deleteBookAction(id: string): Promise<ApiResponse<void>> {
  return await bookAPI.deleteBook(id)
}
