import api from "@/lib/services/api";
import { CreateOrderDto, OrderDto, ResponseModel } from "@/lib/type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface OrderState {
    orders: ResponseModel<OrderDto[]> | null;
    currentOrder: OrderDto | null;
    isLoading: boolean;
    error: string | null;
}

const initialState: OrderState = {
    orders: null,
    currentOrder: null,
    isLoading: false,
    error: null,
};

// Create order
export const createOrder = createAsyncThunk(
    'orders/createOrder',
    async (orderData: CreateOrderDto, { rejectWithValue }) => {
        try {
            const response = await api.post<ResponseModel<OrderDto>>('/Order', orderData);
            return response.data;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to create order');
        }
    }
);

// Fetch all orders
export const fetchOrders = createAsyncThunk(
    'orders/fetchAll',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get<ResponseModel<OrderDto[]>>('/Order');
            return response.data;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to fetch orders');
        }
    }
);

// Fetch order by id
export const fetchOrderById = createAsyncThunk(
    'orders/fetchById',
    async (orderId: string, { rejectWithValue }) => {
        try {
            const response = await api.get<ResponseModel<OrderDto>>(`/Order/${orderId}`);
            return response.data;
        } catch (error: any) {
            return rejectWithValue(error.response?.data?.message || 'Failed to fetch order');
        }
    }
);

const orderSlice = createSlice({
    name: 'order',
    initialState,
    reducers: {
        clearError(state) {
            state.error = null;
        },
        setSelectedOrder(state, action) {
            state.currentOrder = action.payload;
        }
    },
    extraReducers: (builder) => {
        // Create order
        builder.addCase(createOrder.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(createOrder.fulfilled, (state, action) => {
            state.isLoading = false;
            if (state.orders) {
                state.orders.data.unshift(action.payload.data);
            }
            state.currentOrder = action.payload.data;
        });
        builder.addCase(createOrder.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });

        // Fetch all orders
        builder.addCase(fetchOrders.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(fetchOrders.fulfilled, (state, action) => {
            state.isLoading = false;
            state.orders = action.payload;
        });
        builder.addCase(fetchOrders.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });

        // Fetch order by id
        builder.addCase(fetchOrderById.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(fetchOrderById.fulfilled, (state, action) => {
            state.isLoading = false;
            state.currentOrder = action.payload.data;
        });
        builder.addCase(fetchOrderById.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });
    }
});

export const { clearError, setSelectedOrder } = orderSlice.actions;
export default orderSlice.reducer;