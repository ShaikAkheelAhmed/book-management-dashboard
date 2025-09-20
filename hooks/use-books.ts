"use client"

import { useState, useEffect } from "react"
import type { Book } from "@/lib/types"
import { getAllBooksAction, createBookAction, updateBookAction, deleteBookAction } from "@/lib/actions"
import { useToast } from "@/hooks/use-toast"

export function useBooks() {
  const [books, setBooks] = useState<Book[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const { toast } = useToast()

  const fetchBooks = async () => {
    setLoading(true)
    setError(null)
    const result = await getAllBooksAction()

    if (result.error) {
      setError(result.error)
      toast({
        title: "Error",
        description: result.error,
        variant: "destructive",
      })
    } else {
      setBooks(result.data || [])
    }
    setLoading(false)
  }

  const createBook = async (book: Omit<Book, "id">) => {
    const result = await createBookAction(book)

    if (result.error) {
      toast({
        title: "Error",
        description: result.error,
        variant: "destructive",
      })
      return false
    } else {
      toast({
        title: "Success",
        description: "Book added successfully",
      })
      await fetchBooks() // Refresh the list
      return true
    }
  }

  const updateBook = async (id: string, book: Omit<Book, "id">) => {
    const result = await updateBookAction(id, book)

    if (result.error) {
      toast({
        title: "Error",
        description: result.error,
        variant: "destructive",
      })
      return false
    } else {
      toast({
        title: "Success",
        description: "Book updated successfully",
      })
      await fetchBooks() // Refresh the list
      return true
    }
  }

  const deleteBook = async (id: string) => {
    const result = await deleteBookAction(id)

    if (result.error) {
      toast({
        title: "Error",
        description: result.error,
        variant: "destructive",
      })
      return false
    } else {
      toast({
        title: "Success",
        description: "Book deleted successfully",
      })
      await fetchBooks() // Refresh the list
      return true
    }
  }

  useEffect(() => {
    fetchBooks()
  }, [])

  return {
    books,
    loading,
    error,
    fetchBooks,
    createBook,
    updateBook,
    deleteBook,
  }
}
