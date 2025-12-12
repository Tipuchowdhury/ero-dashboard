import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import axiosInstance from "../../axios"

interface Product {
  id: number
  title: string
  price: number
  brand: string
  category: string
  description?: string
}

interface ProductsState {
  products: Product[]
  loading: boolean
  error: string | null
}

const initialState: ProductsState = {
  products: [],
  loading: false,
  error: null,
}

export const fetchProducts = createAsyncThunk("products/fetchProducts", async (_, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get("/products")
    return response.data.products
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || "Failed to fetch products")
  }
})

export const createProduct = createAsyncThunk(
  "products/createProduct",
  async (product: Omit<Product, "id">, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/products/add", product)
      return response.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to create product")
    }
  },
)

export const updateProduct = createAsyncThunk(
  "products/updateProduct",
  async (product: Product, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.put(`/products/${product.id}`, product)
      return response.data
    } catch (error: any) {
      return rejectWithValue(error.response?.data?.message || "Failed to update product")
    }
  },
)

export const deleteProduct = createAsyncThunk("products/deleteProduct", async (id: number, { rejectWithValue }) => {
  try {
    await axiosInstance.delete(`/products/${id}`)
    return id
  } catch (error: any) {
    return rejectWithValue(error.response?.data?.message || "Failed to delete product")
  }
})

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false
        state.products = action.payload
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false
        state.error = action.payload as string
      })
      .addCase(createProduct.fulfilled, (state, action) => {
        state.products.unshift(action.payload)
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        const index = state.products.findIndex((p) => p.id === action.payload.id)
        if (index !== -1) {
          state.products[index] = action.payload
        }
      })
      .addCase(deleteProduct.fulfilled, (state, action) => {
        state.products = state.products.filter((p) => p.id !== action.payload)
      })
  },
})

export default productsSlice.reducer
