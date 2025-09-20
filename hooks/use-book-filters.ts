"use client"

import { useState, useMemo } from "react"
import type { Book } from "@/lib/types"

export function useBookFilters(books: Book[]) {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedGenre, setSelectedGenre] = useState("all")
  const [selectedStatus, setSelectedStatus] = useState("all")

  // Get unique genres from books
  const availableGenres = useMemo(() => {
    const genres = new Set(books.map((book) => book.genre))
    return Array.from(genres).sort()
  }, [books])

  // Filter books based on search and filters
  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      // Search filter (title or author)
      const matchesSearch =
        searchQuery === "" ||
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase())

      // Genre filter
      const matchesGenre = selectedGenre === "all" || book.genre === selectedGenre

      // Status filter
      const matchesStatus = selectedStatus === "all" || book.status === selectedStatus

      return matchesSearch && matchesGenre && matchesStatus
    })
  }, [books, searchQuery, selectedGenre, selectedStatus])

  // Check if any filters are active
  const hasActiveFilters = searchQuery !== "" || selectedGenre !== "all" || selectedStatus !== "all"

  // Clear all filters
  const clearFilters = () => {
    setSearchQuery("")
    setSelectedGenre("all")
    setSelectedStatus("all")
  }

  return {
    searchQuery,
    setSearchQuery,
    selectedGenre,
    setSelectedGenre,
    selectedStatus,
    setSelectedStatus,
    availableGenres,
    filteredBooks,
    hasActiveFilters,
    clearFilters,
  }
}
