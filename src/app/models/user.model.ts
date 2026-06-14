export interface User { id: string; name: string; email: string; role: string; }
export interface AuthData { token: string; user: User; }
export interface ApiResponse<T=unknown> { success: boolean; message?: string; data?: T; }
