import api from '@/lib/services/api';
import { LoginRequest, RegisterRequest, ResponseModel, User } from '@/lib/type';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { jwtDecode } from 'jwt-decode';

interface AuthState {
    user: User | null;
    token: string | null;
    isLoading: boolean;
    error: string | null;
    isAuthenticated: boolean;
}

const initialState: AuthState = {
    user: null,
    token: null,
    isLoading: false,
    error: null,
    isAuthenticated: false,
};

export const login = createAsyncThunk(
    'auth/login',
    async (credentials: LoginRequest, { rejectWithValue }) => {
        try {
            const response = await api.post<ResponseModel<User>>('/Auth/Login', credentials);
            const user = response.data.data;
            const decodedToken = jwtDecode(user.token);
            const roles = (decodedToken as any).role as string[];
            user.roles = Array.isArray(roles) ? roles : [roles];
            
            localStorage.setItem('token', user.token);
            localStorage.setItem('user', JSON.stringify(user));

            return user;
        } catch (error: any) {
            return rejectWithValue('Login failed');
        }
    }
);

export const register = createAsyncThunk(
    'auth/register',
    async (credentials: RegisterRequest, { rejectWithValue }) => {
        try {
            const response = await api.post<ResponseModel<User>>('/Auth/Register', credentials);
            const user = response.data.data;
            const decodedToken = jwtDecode(user.token);
            const roles = (decodedToken as any).role as string[];
            user.roles = Array.isArray(roles) ? roles : [roles];
            
            console.log('Decoded Token:', decodedToken);
            console.log('User Roles:', user.roles);
            
            localStorage.setItem('token', user.token);
            localStorage.setItem('user', JSON.stringify(user));

            return user;
        } catch (error: any) {
            return rejectWithValue('Register failed');
        }
    }
);

export const loadUserFromStorage = createAsyncThunk(
    'auth/loadUserFromStorage',
    async (_, { rejectWithValue }) => {
        try {
            if (typeof window === 'undefined') {
                return rejectWithValue('Server side rendering');
            }

            const token = localStorage.getItem('token');
            const userData = localStorage.getItem('user');

            if (token && userData) {
                const user: User = JSON.parse(userData);
                
                // Eğer roller yoksa token'dan decode et
                if (!user.roles || user.roles.length === 0) {
                    const decodedToken = jwtDecode(token);
                    const roles = (decodedToken as any).role as string[];
                    user.roles = Array.isArray(roles) ? roles : [roles];
                }
                
              
                return { user, token };
            } else {
              
                return rejectWithValue('No token or user data found');
            }
        } catch (error) {
          
            return rejectWithValue('Failed to load user from storage');
        }
    }
);

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logout: (state) => {
            if (typeof window !== 'undefined') {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
            }
            state.user = null;
            state.token = null;
            state.isAuthenticated = false;
            state.error = null;
        },
        clearError: (state) => {
            state.error = null;
        }
    },
    extraReducers: (builder) => {
        // Login
        builder
            .addCase(login.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(login.fulfilled, (state, action: PayloadAction<User>) => {
                state.isLoading = false;
                state.user = action.payload;
                state.token = action.payload.token;
                state.isAuthenticated = true;
                state.error = null;
            })
            .addCase(login.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
                state.isAuthenticated = false;
                state.user = null;
                state.token = null;
            });

        // Register
        builder
            .addCase(register.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(register.fulfilled, (state, action: PayloadAction<User>) => {
                state.isLoading = false;
                state.user = action.payload;
                state.token = action.payload.token;
                state.isAuthenticated = true;
                state.error = null;
            })
            .addCase(register.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
                state.isAuthenticated = false;
                state.user = null;
                state.token = null;
            });

        // Load User from Storage
        builder
            .addCase(loadUserFromStorage.pending, (state) => {
                state.isLoading = true;
                state.error = null;
            })
            .addCase(loadUserFromStorage.fulfilled, (state, action: PayloadAction<{ user: User, token: string }>) => {
                state.isLoading = false;
                state.user = action.payload.user;
                state.token = action.payload.token;
                state.isAuthenticated = true;
                state.error = null;
               
            })
            .addCase(loadUserFromStorage.rejected, (state, action) => {
                state.isLoading = false;
                state.error = action.payload as string;
                state.isAuthenticated = false;
                state.user = null;
                state.token = null;
               
            });
    }
});

export const { logout, clearError } = authSlice.actions;
export default authSlice.reducer;