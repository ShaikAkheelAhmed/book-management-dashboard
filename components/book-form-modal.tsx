"use client"

import { useEffect } from "react"
import { useForm, Controller } from "react-hook-form"
import type { Book } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Input as ShadcnInput } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Loader2 } from "lucide-react"

interface BookFormData {
  title: string
  author: string
  genre: string
  publishedYear: number
  status: "Available" | "Issued"
}

interface BookFormModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: Omit<Book, "id">) => Promise<boolean>
  book?: Book | null
  loading?: boolean
}

const GENRES = [
  "Fiction", "Non-Fiction", "Mystery", "Romance", "Science Fiction", "Fantasy", "Biography", "History", "Self-Help", "Business",
  "Technology", "Health", "Travel", "Cooking", "Art", "Poetry", "Drama", "Horror", "Thriller", "Adventure"
]

export function BookFormModal({
  isOpen,
  onClose,
  onSubmit,
  book,
  loading = false,
}: BookFormModalProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<BookFormData>({
    defaultValues: {
      title: "",
      author: "",
      genre: "",
      publishedYear: new Date().getFullYear(),
      status: "Available",
    },
  })

  useEffect(() => {
    if (isOpen) {
      if (book) {
        reset({
          title: book.title,
          author: book.author,
          genre: book.genre,
          publishedYear: book.publishedYear,
          status: book.status,
        })
      } else {
        reset({
          title: "",
          author: "",
          genre: "",
          publishedYear: new Date().getFullYear(),
          status: "Available",
        })
      }
    }
  }, [isOpen, book, reset])

  const onFormSubmit = async (data: BookFormData) => {
    const success = await onSubmit(data)
    if (success) onClose()
  }

  const handleClose = () => {
    if (!isSubmitting) onClose()
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">
            {book ? "Edit Book" : "Add New Book"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            {/* Title */}
            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="title">Title *</Label>
              <Controller
                name="title"
                control={control}
                rules={{
                  required: "Title is required",
                  minLength: { value: 2, message: "Min 2 chars" },
                  maxLength: { value: 200, message: "Max 200 chars" },
                }}
                render={({ field }) => (
                  <ShadcnInput
                    id="title"
                    placeholder="Enter book title"
                    {...field}
                    className={errors.title ? "border-destructive" : ""}
                  />
                )}
              />
              {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
            </div>

            {/* Author */}
            <div className="space-y-2">
              <Label htmlFor="author">Author *</Label>
              <Controller
                name="author"
                control={control}
                rules={{
                  required: "Author required",
                  minLength: { value: 2, message: "Min 2 chars" },
                  maxLength: { value: 100, message: "Max 100 chars" },
                }}
                render={({ field }) => (
                  <ShadcnInput
                    id="author"
                    placeholder="Enter author name"
                    {...field}
                    className={errors.author ? "border-destructive" : ""}
                  />
                )}
              />
              {errors.author && <p className="text-sm text-destructive">{errors.author.message}</p>}
            </div>

            {/* Genre */}
            <div className="space-y-2">
              <Label htmlFor="genre">
                Genre <span className="text-black">*</span>
              </Label>
              <Controller
                name="genre"
                control={control}
                rules={{ required: "Genre is required" }}
                render={({ field }) => (
                  <Select
                    value={field.value ?? ""}
                    onValueChange={field.onChange}
                  >
                    <SelectTrigger
                      id="genre"
                      className={errors.genre ? "border-destructive" : ""}
                    >
                      <SelectValue placeholder="Select a genre" />
                    </SelectTrigger>
                    <SelectContent>
                      {GENRES.map((genre) => (
                        <SelectItem key={genre} value={genre}>
                          {genre}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.genre && (
                <p className="text-sm text-destructive">{errors.genre.message}</p>
              )}
            </div>



            {/* Published Year */}
            <div className="space-y-2">
              <Label htmlFor="publishedYear">Published Year *</Label>
              <Controller
                name="publishedYear"
                control={control}
                rules={{
                  required: "Year required",
                  min: { value: 1000, message: "After 1000" },
                  max: { value: new Date().getFullYear() + 1, message: "Too late" },
                }}
                render={({ field }) => (
                  <ShadcnInput
                    id="publishedYear"
                    type="number"
                    placeholder="Enter year"
                    value={field.value || ""}
                    onChange={(e) => field.onChange(e.target.value ? Number(e.target.value) : "")}
                    className={errors.publishedYear ? "border-destructive" : ""}
                  />
                )}
              />
              {errors.publishedYear && (
                <p className="text-sm text-destructive">{errors.publishedYear.message}</p>
              )}
            </div>


            {/* Status */}
            <div className="space-y-2">
              <Label htmlFor="status">Status *</Label>
              <Controller
                name="status"
                control={control}
                rules={{ required: "Status is required" }}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Available">Available</SelectItem>
                      <SelectItem value="Issued">Issued</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.status && (
                <p className="text-sm text-destructive">{errors.status.message}</p>
              )}
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={handleClose}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {book ? "Update Book" : "Add Book"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
