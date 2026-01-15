 // api isteklerini oluşturmak için kullanılan axios instance'ı
import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../services/api';
import { Product, CreateProductRequest, UpdateProductRequest, ResponseModel, AddProductImageRequest } from '@/lib/type';

interface ProductState {
  products: ResponseModel<Product[]> | null;
  selectedProduct: Product | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: ProductState = {
  products: null,
  selectedProduct: null,
  isLoading: false,
  error: null,
};

export const fetchProductsByCategory = createAsyncThunk(
  'products/fetchAllByCategory',
  async (categoryId:string|undefined,{rejectWithValue}) => {
    try {
        const url = categoryId ? `/Product/category?categoryId=${categoryId}` : '/Product/category';
        const response = await api.get<ResponseModel<Product[]>>(url);
        return response.data;


    } catch (error:any) {
      return rejectWithValue('Failed to fetch products');
    }
  })
// /Product/38f30c73-36c5-4e37-9faf-33e2919ecb99
  export const fetchProductById = createAsyncThunk(
    'products/fetchById',
    async (productId:string,{rejectWithValue}) => {
      try {
          const response = await api.get<ResponseModel<Product>>(`/Product/${productId}`);
          return response.data;
        } catch (error:any) {
        return rejectWithValue('Failed to fetch product');
        }
        }
    )


    export const createProduct = createAsyncThunk(
      'products/createProduct',
        async (productData: CreateProductRequest, { rejectWithValue }) => {
        try {
          const response = await api.post<ResponseModel<Product>>('/Product', productData);
          return response.data;
        } catch (error:any) {
          return rejectWithValue('Failed to create product');
        }
        }
    )


    export const updateProduct = createAsyncThunk(
        'products/updateProduct',
        async ({id,data}:{id:string, data: UpdateProductRequest}, { rejectWithValue }) => {
        try {
          const response = await api.put<ResponseModel<Product>>(`/Product/${id}`, data);
          return response.data;
        } catch (error:any) {
          return rejectWithValue('Failed to update product');
        }
    }
)

    export const deleteProduct = createAsyncThunk(
        'products/deleteProduct',
        async (productId: string, { rejectWithValue }) => {
        try {
          const response = await api.delete<ResponseModel<Product>>(`/Product/${productId}`);
          return response.data;
        } catch (error:any) {
          return rejectWithValue('Failed to delete product');
        }
    }
)

export const addProductImage = createAsyncThunk(
    'products/addProductImage',
    async ({productId, imageData}:{productId:string, imageData:AddProductImageRequest}, { rejectWithValue }) => {
    try {
      const response = await api.post<ResponseModel<Product>>(`/Product/${productId}/images`, imageData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      return response.data;
    } catch (error:any) {
      return rejectWithValue('Failed to add product image');
    }
  }
)


export const deleteProductImage = createAsyncThunk(
    'products/deleteProductImage',
    async ({productId, imageId}:{productId:string, imageId:string}, { rejectWithValue }) => {
    try {
      const response = await api.delete<ResponseModel<Product>>(`/Product/${productId}/images/${imageId}`);
      return response.data;
    } catch (error:any) {
      return rejectWithValue('Failed to delete product image');
    }
  }
)


const productSlice = createSlice({
    name: 'product',
    initialState,
    reducers: {
        clearError(state) {
            state.error = null;
        },
        setSelectedProduct(state, action) {
            state.selectedProduct = action.payload;
        }
    },
    extraReducers: (builder) => {
        //fetch all products by category
        builder.addCase(fetchProductsByCategory.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(fetchProductsByCategory.fulfilled, (state, action) => {
            state.isLoading = false;
            state.products = action.payload;
        });
        builder.addCase(fetchProductsByCategory.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });
        //fetch product by id
        builder.addCase(fetchProductById.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(fetchProductById.fulfilled, (state, action) => {
            state.isLoading = false;
            state.selectedProduct = action.payload.data;
        });
        builder.addCase(fetchProductById.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });
        //create product
        builder.addCase(createProduct.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(createProduct.fulfilled, (state, action) => {
            state.isLoading = false;    
            if(state.products){
                state.products.data.push(action.payload.data);
            }
        });
        builder.addCase(createProduct.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });
        //update product
        builder.addCase(updateProduct.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        }); 
        builder.addCase(updateProduct.fulfilled, (state, action) => {
            state.isLoading = false;    
            if(state.products){
                const index = state.products.data.findIndex(product => product.id === action.payload.data.id);
                if(index !== -1){
                    state.products.data[index] = {...state.products.data[index], ...action.payload.data};
                }
            }
        });
        builder.addCase(updateProduct.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });
        //delete product
        builder.addCase(deleteProduct.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(deleteProduct.fulfilled, (state, action) => {
            state.isLoading = false;
            if(state.products){
                state.products.data = state.products.data.filter(product => product.id !== action.payload.data.id);
            }
        });
        builder.addCase(deleteProduct.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });
        //add product image
        builder.addCase(addProductImage.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(addProductImage.fulfilled, (state, action) => {
            state.isLoading = false;
            if(state.products){
                const index = state.products.data.findIndex(product => product.id === action.payload.data.id);
                if(index !== -1){
                    state.products.data[index] = {...state.products.data[index], ...action.payload.data};
                }
            }
        });
        builder.addCase(addProductImage.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });
    }
})

export const {clearError,setSelectedProduct} = productSlice.actions;
export default productSlice.reducer;