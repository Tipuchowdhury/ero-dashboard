"use client"

import { useForm } from "react-hook-form"
import { useAppDispatch } from "@/lib/store/hooks"
import { createProduct } from "@/lib/store/slices/productsSlice"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface ProductFormData {
  title: string
  price: number
  brand: string
  category: string
}

interface ProductFormProps {
  product?: any
  onSuccess: () => void
}

export default function ProductForm({ product, onSuccess }: ProductFormProps) {
  const dispatch = useAppDispatch()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ProductFormData>({
    defaultValues: product || {
      title: "",
      price: 0,
      brand: "",
      category: "",
    },
  })

  const onSubmit = async (data: ProductFormData) => {
    try {
      if (product) {
        await dispatch(createProduct(data))
      } else {
        await dispatch(createProduct(data))
      }
      onSuccess()
    } catch (error) {
      console.error("Failed to save product:", error)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="title">Title</Label>
        <Input id="title" {...register("title", { required: "Title is required" })} />
        {errors.title && <p className="text-sm text-destructive">{errors.title.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="price">Price</Label>
        <Input
          id="price"
          type="number"
          step="0.01"
          {...register("price", {
            required: "Price is required",
            min: { value: 0, message: "Price must be positive" },
            valueAsNumber: true,
          })}
        />
        {errors.price && <p className="text-sm text-destructive">{errors.price.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="brand">Brand</Label>
        <Input id="brand" {...register("brand", { required: "Brand is required" })} />
        {errors.brand && <p className="text-sm text-destructive">{errors.brand.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="category">Category</Label>
        <Input id="category" {...register("category", { required: "Category is required" })} />
        {errors.category && <p className="text-sm text-destructive">{errors.category.message}</p>}
      </div>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : product ? "Update Product" : "Create Product"}
      </Button>
    </form>
  )
}
