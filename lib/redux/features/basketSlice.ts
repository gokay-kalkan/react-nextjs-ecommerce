
import api from "@/lib/services/api";
import { AddBasketItemRequest, Basket, ResponseModel } from "@/lib/type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit/react";

interface BasketState{
    basket:Basket|null;
    isLoading:boolean;
    error:string|null;
}


const initialState:BasketState={
    basket:null,
    isLoading:false,
    error:null,
};



const generateUUID = () => {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

const getBasketId = () => {
   
    let basketId = localStorage.getItem('basketId');
    if (!basketId) {
        basketId = "telefericcommerce" + generateUUID();
        localStorage.setItem('basketId', basketId);
    }
 
    return basketId;
}


export const fetchBasket = createAsyncThunk(
    'basket/fetchBasket',
    async (_, { rejectWithValue }) => {
        try {
            const basketId = getBasketId();
            const response = await api.get<ResponseModel<Basket>>(`/Basket/${basketId}`);
            return response.data;
        } catch (error:any) {
            return rejectWithValue('Failed to fetch basket');
        }
    }
);


export const addToBasketItem = createAsyncThunk(
    'basket/addToBasketItem',
    async (requestData: AddBasketItemRequest , { rejectWithValue }) => {
        try {
            const basketId = getBasketId();
          
            const response = await api.post<ResponseModel<Basket>>(`/Basket/${basketId}`, requestData);

            return response.data;
        } catch (error:any) {
         
            return rejectWithValue(error.response?.data?.message || 'Failed to add item to basket');
        }
    }
);


export const removeBasketItem = createAsyncThunk(
    'basket/removeBasketItem',
    async (productId:string , { rejectWithValue }) => {
        try {
            const basketId = getBasketId();
            const response = await api.delete<ResponseModel<Basket>>(`/Basket/${basketId}/items/${productId}`);
            return response.data;
        }
        catch (error:any) {
            return rejectWithValue('Failed to remove item from basket');
        }
    }
);

export const clearBasket = createAsyncThunk(
    'basket/clearBasket',
    async (_, { rejectWithValue }) => {
        try {
            const basketId = getBasketId();
            const response = await api.delete<ResponseModel<Basket>>(`/Basket/${basketId}`);
            return response.data;
        } catch (error:any) {
            return rejectWithValue('Failed to clear basket');
        }   
    }
);


export const basketSlice = createSlice({
    name:'basket',
    initialState,
    reducers:{
        clearError:(state) => {
            state.error = null;
        }
    },
    extraReducers:(builder) => {
        // Define async actions here if needed
        builder.addCase(fetchBasket.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(fetchBasket.fulfilled, (state, action) => {
            state.isLoading = false;
            state.basket = action.payload.data;
        });
        builder.addCase(fetchBasket.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });
        builder.addCase(addToBasketItem.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(addToBasketItem.fulfilled, (state, action) => {
            state.isLoading = false;
            state.basket = action.payload.data;
        });         
        builder.addCase(addToBasketItem.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });
        builder.addCase(removeBasketItem.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        }); 
        builder.addCase(removeBasketItem.fulfilled, (state, action) => {
            state.isLoading = false;
            state.basket = action.payload.data;
        }
        );
        builder.addCase(removeBasketItem.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });
        builder.addCase(clearBasket.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(clearBasket.fulfilled, (state, action) => {
            state.isLoading = false;
            state.basket = action.payload.data;
        });
        builder.addCase(clearBasket.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });
    }
});

export const {clearError} = basketSlice.actions;
export default basketSlice.reducer;