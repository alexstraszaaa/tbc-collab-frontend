export interface AuthResponse {
    token: string;
    userId: number;
    email: string;
    firstName: string;
    lastName: string;
    role: string;
    expiresAt: string;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phoneNumber: string;
    departmentId: string | number;
}
