import axios from 'axios';
import type { Product } from '@/types/product';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
})

export async function getProducts(): Promise<Product[]>{
    const response = await api.get<Product[]>('/products/');
    return response.data;
}

export async function createProduct(product: Omit<Product, 'id' | 'created_at'>): Promise<Product>{
    const response = await api.post<Product>(`/products/`, product);
    return response.data;
}

export async function updateProduct(id: number, product: Partial<Product>): Promise<Product>{
    const response = await api.patch<Product>(`/products/${id}/`, product);
    return response.data;
}

export async function deleteProduct(id: number): Promise<void>{
    await api.delete(`/products/${id}`);
}