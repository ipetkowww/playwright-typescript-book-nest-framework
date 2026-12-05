export interface LoginResponseData {
    token: string;
    user: LoginResponseUserData
}

export interface LoginResponseUserData {
    id: number;
    name: string;
    email: string;
    role: string;
}