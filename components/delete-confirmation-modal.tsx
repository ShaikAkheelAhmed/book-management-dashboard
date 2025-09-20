"use client"

import type { Book } from "@/lib/types"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog"
import { AlertTriangle, Loader2 } from "lucide-react"

interface DeleteConfirmationModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => Promise<void>
  book: Book | null
  loading?: boolean
}

export function DeleteConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  book,
  loading = false,
}: DeleteConfirmationModalProps) {
  const handleConfirm = async () => {
    await onConfirm()
    onClose()
  }

  const handleClose = () => {
    if (!loading) {
      onClose()
    }
  }

  if (!book) return null

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-destructive/10">
              <AlertTriangle className="h-5 w-5 text-destructive" />
            </div>
            <div>
              <DialogTitle className="text-lg font-semibold">Delete Book</DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground mt-1">
                This action cannot be undone.
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="py-4">
          <p className="text-sm text-muted-foreground mb-4">
            Are you sure you want to delete this book from your inventory?
          </p>

          <div className="bg-muted/50 rounded-lg p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-sm font-medium">Title:</span>
              <span className="text-sm text-muted-foreground">{book.title}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-medium">Author:</span>
              <span className="text-sm text-muted-foreground">{book.author}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-medium">Genre:</span>
              <span className="text-sm text-muted-foreground">{book.genre}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm font-medium">Status:</span>
              <span
                className={`text-sm font-medium ${book.status === "Available" ? "text-primary" : "text-destructive"}`}
              >
                {book.status}
              </span>
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button type="button" variant="outline" onClick={handleClose} disabled={loading}>
            Cancel
          </Button>
          <Button type="button" variant="destructive" onClick={handleConfirm} disabled={loading}>
            {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Delete Book
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
