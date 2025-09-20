"use client"

import { useState } from "react"
import type { Book } from "@/lib/types"
import { useBooks } from "@/hooks/use-books"
import { useBookFilters } from "@/hooks/use-book-filters"
import { BookTable } from "@/components/book-table"
import { BookFormModal } from "@/components/book-form-modal"
import { DeleteConfirmationModal } from "@/components/delete-confirmation-modal"
import { BookFilters } from "@/components/book-filters"
import { ErrorBoundary } from "@/components/error-boundary"
import { FullPageLoader } from "@/components/loading-spinner"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { BookOpen, Users, TrendingUp, Clock } from "lucide-react"

export default function Dashboard() {
  return (
    <ErrorBoundary>
      <DashboardContent />
    </ErrorBoundary>
  )
}

function DashboardContent() {
  const { books, loading, error, createBook, updateBook, deleteBook } = useBooks()
  const {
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
  } = useBookFilters(books)

  const [selectedBook, setSelectedBook] = useState<Book | null>(null)
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [formLoading, setFormLoading] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)
  const [bookToDelete, setBookToDelete] = useState<Book | null>(null)
  const [deleteLoading, setDeleteLoading] = useState(false)

  // Show full page loader on initial load
  if (loading && books.length === 0) {
    return <FullPageLoader text="Loading your book inventory..." />
  }

  // Calculate stats from all books (not filtered)
  const totalBooks = books.length
  const availableBooks = books.filter((book) => book.status === "Available").length
  const issuedBooks = books.filter((book) => book.status === "Issued").length
  const uniqueAuthors = new Set(books.map((book) => book.author)).size

  // Calculate filtered stats for display
  const filteredStats = {
    total: filteredBooks.length,
    available: filteredBooks.filter((book) => book.status === "Available").length,
    issued: filteredBooks.filter((book) => book.status === "Issued").length,
  }

  const handleEdit = (book: Book) => {
    setSelectedBook(book)
    setIsFormOpen(true)
  }

  const handleDelete = (book: Book) => {
    setBookToDelete(book)
    setIsDeleteModalOpen(true)
  }

  const handleAdd = () => {
    setSelectedBook(null)
    setIsFormOpen(true)
  }

  const handleFormSubmit = async (data: Omit<Book, "id">) => {
    setFormLoading(true)
    try {
      if (selectedBook && selectedBook.id) {
        return await updateBook(selectedBook.id, data)
      } else {
        // Add new book
        return await createBook(data)
      }
    } finally {
      setFormLoading(false)
    }
  }

  const handleFormClose = () => {
    setIsFormOpen(false)
    setSelectedBook(null)
  }

  const handleDeleteConfirm = async () => {
    if (!bookToDelete || !bookToDelete.id) return

    setDeleteLoading(true)
    try {
      await deleteBook(bookToDelete.id)
    } finally {
      setDeleteLoading(false)
    }
  }

  const handleDeleteModalClose = () => {
    setIsDeleteModalOpen(false)
    setBookToDelete(null)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-balance">Book Management Dashboard</h1>
              <p className="text-muted-foreground mt-1">Manage your library inventory with ease</p>
            </div>
            <div className="flex items-center gap-2">
              <BookOpen className="h-8 w-8 text-primary" />
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Books</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{totalBooks}</div>
              <p className="text-xs text-muted-foreground">
                {hasActiveFilters && `${filteredStats.total} filtered`}
                {!hasActiveFilters && "Complete inventory count"}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Available</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-primary">{availableBooks}</div>
              <p className="text-xs text-muted-foreground">
                {hasActiveFilters && `${filteredStats.available} filtered`}
                {!hasActiveFilters && "Ready for checkout"}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Issued</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-destructive">{issuedBooks}</div>
              <p className="text-xs text-muted-foreground">
                {hasActiveFilters && `${filteredStats.issued} filtered`}
                {!hasActiveFilters && "Currently checked out"}
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Authors</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{uniqueAuthors}</div>
              <p className="text-xs text-muted-foreground">Unique contributors</p>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <div className="mb-6">
          <BookFilters
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            selectedGenre={selectedGenre}
            onGenreChange={setSelectedGenre}
            selectedStatus={selectedStatus}
            onStatusChange={setSelectedStatus}
            availableGenres={availableGenres}
            onClearFilters={clearFilters}
            hasActiveFilters={hasActiveFilters}
          />
        </div>

        {/* Book Table */}
        <BookTable
          books={filteredBooks}
          loading={loading}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onAdd={handleAdd}
          hasFilters={hasActiveFilters}
        />

        {/* Book Form Modal */}
        <BookFormModal
          isOpen={isFormOpen}
          onClose={handleFormClose}
          onSubmit={handleFormSubmit}
          book={selectedBook}
          loading={formLoading}
        />

        <DeleteConfirmationModal
          isOpen={isDeleteModalOpen}
          onClose={handleDeleteModalClose}
          onConfirm={handleDeleteConfirm}
          book={bookToDelete}
          loading={deleteLoading}
        />
      </main>
    </div>
  )
}
