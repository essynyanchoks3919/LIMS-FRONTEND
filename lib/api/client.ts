import axios, { AxiosInstance, InternalAxiosRequestConfig } from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';
const TOKEN_KEY = process.env.NEXT_PUBLIC_JWT_TOKEN_KEY || 'lims_auth_token';

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

class ApiClient {
  private client: AxiosInstance;

  constructor() {
    this.client = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    });

   this.client.interceptors.request.use(
     (config: InternalAxiosRequestConfig) => {
       const token =
         typeof window !== 'undefined'
           ? localStorage.getItem(TOKEN_KEY)
           : null;

       const isAuthEndpoint =
         config.url?.includes('/auth/login') ||
         config.url?.includes('/auth/register');

       if (token && !isAuthEndpoint) {
         config.headers.Authorization = `Bearer ${token}`;
       }

       return config;
     },
     (error) => Promise.reject(error)
   );

    this.client.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          if (typeof window !== 'undefined') {
            localStorage.removeItem(TOKEN_KEY);
            window.location.href = '/login';
          }
        }

        console.log("Response Status:", error.response?.status);
        console.log("Response Data:", error.response?.data);

        const message =
          error.response?.data?.message ||
          error.response?.data?.error ||
          error.message;

        return Promise.reject(new Error(message));
      }
    );
  }

  async get<T>(url: string, config?: any): Promise<T> {
    const response = await this.client.get<T>(url, config);
    return response.data;
  }

  async post<T>(url: string, data?: any, config?: any): Promise<T> {
    const response = await this.client.post<T>(url, data, config);
    return response.data;
  }

  async put<T>(url: string, data?: any, config?: any): Promise<T> {
    const response = await this.client.put<T>(url, data, config);
    return response.data;
  }

  async delete<T>(url: string, config?: any): Promise<T> {
    const response = await this.client.delete<T>(url, config);
    return response.data;
  }

  setAuthToken(token: string) {
    if (typeof window !== 'undefined') {
      localStorage.setItem(TOKEN_KEY, token);
    }
  }

  getAuthToken() {
    if (typeof window !== 'undefined') {
      return localStorage.getItem(TOKEN_KEY);
    }
    return null;
  }

  clearAuthToken() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem(TOKEN_KEY);
    }
  }
}

export const apiClient = new ApiClient();