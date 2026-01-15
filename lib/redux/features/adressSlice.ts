import api from "@/lib/services/api";
import { CreateAddressDTO, UpdateAddressDTO, Address, ResponseModel } from "@/lib/type";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

interface AddressState {
    addresses: ResponseModel<Address[]> | null;
    selectedAddress: Address | null;
    isLoading: boolean;
    error: string | null;
}

const initialState: AddressState = {
    addresses: null,
    selectedAddress: null,
    isLoading: false,
    error: null,
};

// Fetch all addresses
export const fetchAllAddresses = createAsyncThunk(
    'addresses/fetchAll',
    async (_, { rejectWithValue }) => {
        try {
            const response = await api.get<ResponseModel<Address[]>>('/Address');
            return response.data;
        } catch (error: any) {
            return rejectWithValue('Failed to fetch addresses');
        }
    }
);

// Fetch address by id
export const fetchAddressById = createAsyncThunk(
    'addresses/fetchById',
    async (addressId: string, { rejectWithValue }) => {
        try {
            const response = await api.get<ResponseModel<Address>>(`/Address/${addressId}`);
            return response.data;
        } catch (error: any) {
            return rejectWithValue('Failed to fetch address');
        }
    }
);

// Create address
export const createAddress = createAsyncThunk(
    'addresses/createAddress',
    async (addressData: CreateAddressDTO, { rejectWithValue }) => {
        try {
            const response = await api.post<ResponseModel<Address>>('/Address', addressData);
            return response.data;
        } catch (error: any) {
            return rejectWithValue('Failed to create address');
        }
    }
);

// Update address
export const updateAddress = createAsyncThunk(
    'addresses/updateAddress',
    async ({ id, data }: { id: string; data: UpdateAddressDTO }, { rejectWithValue }) => {
        try {
            const response = await api.put<ResponseModel<Address>>(`/Address/${id}`, data);
            return response.data;
        } catch (error: any) {
            return rejectWithValue('Failed to update address');
        }
    }
);

// Delete address
export const deleteAddress = createAsyncThunk(
    'addresses/deleteAddress',
    async (addressId: string, { rejectWithValue }) => {
        try {
            const response = await api.delete<ResponseModel<Address>>(`/Address/${addressId}`);
            return response.data;
        } catch (error: any) {
            return rejectWithValue('Failed to delete address');
        }
    }
);

const addressSlice = createSlice({
    name: 'address',
    initialState,
    reducers: {
        clearError(state) {
            state.error = null;
        },
        setSelectedAddress(state, action) {
            state.selectedAddress = action.payload;
        }
    },
    extraReducers: (builder) => {
        // Fetch all addresses
        builder.addCase(fetchAllAddresses.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(fetchAllAddresses.fulfilled, (state, action) => {
            state.isLoading = false;
            state.addresses = action.payload;
        });
        builder.addCase(fetchAllAddresses.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });

        // Fetch address by id
        builder.addCase(fetchAddressById.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(fetchAddressById.fulfilled, (state, action) => {
            state.isLoading = false;
            state.selectedAddress = action.payload.data;
        });
        builder.addCase(fetchAddressById.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });

        // Create address
        builder.addCase(createAddress.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(createAddress.fulfilled, (state, action) => {
            state.isLoading = false;
            if (state.addresses) {
                state.addresses.data.push(action.payload.data);
            }
        });
        builder.addCase(createAddress.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });

        // Update address
        builder.addCase(updateAddress.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(updateAddress.fulfilled, (state, action) => {
            state.isLoading = false;
            if (state.addresses) {
                const index = state.addresses.data.findIndex(address => address.id === action.payload.data.id);
                if (index !== -1) {
                    state.addresses.data[index] = { ...state.addresses.data[index], ...action.payload.data };
                }
            }
            // Update selected address if it's the one being updated
            if (state.selectedAddress && state.selectedAddress.id === action.payload.data.id) {
                state.selectedAddress = action.payload.data;
            }
        });
        builder.addCase(updateAddress.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });

        // Delete address
        builder.addCase(deleteAddress.pending, (state) => {
            state.isLoading = true;
            state.error = null;
        });
        builder.addCase(deleteAddress.fulfilled, (state, action) => {
            state.isLoading = false;
            if (state.addresses) {
                state.addresses.data = state.addresses.data.filter(address => address.id !== action.payload.data.id);
            }
            // Clear selected address if it's the one being deleted
            if (state.selectedAddress && state.selectedAddress.id === action.payload.data.id) {
                state.selectedAddress = null;
            }
        });
        builder.addCase(deleteAddress.rejected, (state, action) => {
            state.isLoading = false;
            state.error = action.payload as string;
        });
    }
});

export const { clearError, setSelectedAddress } = addressSlice.actions;
export default addressSlice.reducer;