export interface ResponseModel<T>{
    data: T;
    isSuccess: boolean;
    message: string;
}


export interface Category{
    id: string;
    name: string;   
    description: string;
}


export interface CreateCategoryRequest{
    name: string;
    description: string;
}

export interface UpdateCategoryRequest{
    name: string;
    description: string;
}


export interface Product{
    id: string;
    name: string;
    description: string;
    price: number;
    categoryId: string;
    categoryName: string;
    stock: number;
    images: ProductImage[];
}

export interface ProductImage{
    id: string;
    imageUrl: string;
    isMain: boolean;
}


export interface User{
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    token: string;
    roles: string[];
}

export interface LoginRequest{
    email: string;
    password: string;
}

export interface RegisterRequest{
    firstName: string;
    lastName: string;
    email: string;
    password: string;
}


export interface CreateProductRequest{
    name: string;
    description: string;
    price: number;
    stock: number;
    categoryId: string;
}

export interface UpdateProductRequest{
    name: string;
    description: string;
    price: number;
    stock: number;
    categoryId: string;
}
export interface AddProductImageRequest{
    image: File;
    isMain: boolean;
}


export interface Basket{
    id: string;
    items: BasketItem[];
    total: number;
}

export interface BasketItem{
    productId: string;
    productName: string;
    price: number;
    quantity: number;
    imageUrl: string;
}

export interface AddBasketItemRequest{
    productId: string;
    quantity: number;
}

export interface Address{
    id: string;
    fullName: string;
    phoneNumber: string;
    city: string;
    district: string;
    addressLine: string;
    zipCode?: string;
    isDefault: boolean;
}

export interface CreateAddressDTO{
    fullName: string;
    phoneNumber: string;
    city: string;
    district: string;
    addressLine: string;
    zipCode?: string;
    isDefault: boolean;
}


export interface UpdateAddressDTO{
    fullName: string;
    phoneNumber: string;
    city: string;
    district: string;
    addressLine: string;
    zipCode?: string;
    isDefault: boolean;
}


export interface OrderDto {
    id: string;
    orderNumber: string;
    shippingFullName: string;
    shippingPhone: string;
    shippingCity: string;
    shippingDistrict: string;
    shippingAddressLine: string;
    shippingZipCode?: string;
    totalAmount: number;
    paymentStatus: string;
    orderStatus: string;
    createdAt: string;
    paymentId?: string;
    orderItems: OrderItemDto[];
}

export interface OrderItemDto {
    id: string;
    productId: string;
    productName: string;
    price: number;
    quantity: number;
    subtotal: number;
}

export interface CreateOrderDto {
    addressId: string;
    items: CreateOrderItemDto[];
    card: PaymentCardDto;
}

export interface CreateOrderItemDto {
    productId: string;
    quantity: number;
}

export interface PaymentCardDto {
    cardHolderName: string;
    cardNumber: string;
    expireMonth: string;
    expireYear: string;
    cvc: string;
}



export type DecodedToken = {
    exp?: number;
    [key: string]: any;
}