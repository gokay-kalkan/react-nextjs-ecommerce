import api from "@/lib/services/api";
import { Category, CreateCategoryRequest, ResponseModel, UpdateCategoryRequest } from "@/lib/type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";




interface CategoryState {
    categories: ResponseModel<Category[]> | null;
    selectedCategory: Category | null;
    isLoading: boolean;
    error: string | null;
}

const initialState : CategoryState = {
    categories: null,
    selectedCategory: null,
    isLoading: false,
    error: null,
};




export const fetchCategories = createAsyncThunk(
  'categories/fetchCategories',
  async (_,{rejectWithValue}) => {
    try {

        const response = await api.get<ResponseModel<Category[]>>('/Category/GetAllCategories');
        return response.data;


    } catch (error:any) {
      return rejectWithValue('Failed to fetch categories');
    }

  })



export const createCategory = createAsyncThunk(
  'categories/createCategory',
  async (categoryData: CreateCategoryRequest, { rejectWithValue }) => {
    try {
      const response = await api.post<ResponseModel<Category>>('/Category/AddCategory', categoryData);
      return response.data;
    } catch (error:any) {
      return rejectWithValue('Failed to create category');
    }
  })
// /Category/UpdateCategory/49499bd9-98c4-4ed7-8e67-f60bfc2ab409

export const updateCategory = createAsyncThunk(
  'categories/updateCategory',
  async ({id,data}:{id:string, data: UpdateCategoryRequest}, { rejectWithValue }) => {
    try {
      const response = await api.put<ResponseModel<Category>>(`/Category/UpdateCategory/${id}`, data);
      return response.data;
    } catch (error:any) {
      return rejectWithValue('Failed to update category');
    }
  })

//   /Category/DeleteCategory/be637d24-91ea-42e9-a3af-e3b8829c4877
export const deleteCategory = createAsyncThunk(
  'categories/deleteCategory',
  async (id:string, { rejectWithValue }) => {
    try {
      const response = await api.delete<ResponseModel<boolean>>(`/Category/DeleteCategory/${id}`);
      return response.data;
    } catch (error:any) {
      return rejectWithValue('Failed to delete category');
    }
  })

const categorySlice = createSlice({
  name: 'category',
  initialState,
    reducers: {
        clearError(state) {
            state.error = null;
        },
    setSelectedCategory(state, action) {
            state.selectedCategory = action.payload;
        }


    },
 extraReducers: (builder) => {
    builder.addCase(fetchCategories.pending, (state) => {
        state.isLoading = true;
        state.error = null;
    });
    builder.addCase(fetchCategories.fulfilled, (state, action) => {
        state.isLoading = false;
        state.categories = action.payload;
    });
    builder.addCase(fetchCategories.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
    });
    builder.addCase(createCategory.pending, (state) => {
        state.isLoading = true;
        state.error = null;
    }
    );
    builder.addCase(createCategory.fulfilled, (state, action) => {
        state.isLoading = false;
        if(state.categories){
            state.categories.data.push(action.payload.data);
        }
    });
    builder.addCase(createCategory.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
    });
    builder.addCase(updateCategory.pending, (state) => {
        state.isLoading = true;
        state.error = null;
    });
    builder.addCase(updateCategory.fulfilled, (state, action) => {
        state.isLoading = false;
        if(state.categories){
            const index = state.categories.data.findIndex(category => category.id === action.payload.data.id);
            if(index !== -1){
                state.categories.data[index] = {...state.categories.data[index], ...action.payload.data};
            }
        }
    });
    builder.addCase(updateCategory.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
    });
    builder.addCase(deleteCategory.pending, (state) => {
        state.isLoading = true;
        state.error = null;
    });
    builder.addCase(deleteCategory.fulfilled, (state, action) => {
        state.isLoading = false;
        if(state.categories){
            state.categories.data = state.categories.data.filter(category => category.id !== action.meta.arg);
        }
    });
    builder.addCase(deleteCategory.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
    });
 }
});



export const { clearError, setSelectedCategory } = categorySlice.actions;
export default categorySlice.reducer;