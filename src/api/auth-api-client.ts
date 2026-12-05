import {APIRequestContext, APIResponse} from "@playwright/test";
import {RegisterData, RegisterResponse} from "../data/register-data";
import {LoginResponseData} from "../data/login-response-data";

export class AuthApiClient {

    constructor(private readonly request: APIRequestContext) {
    }

    public async register(registerData: RegisterData): Promise<APIResponse<RegisterResponse>> {
        return await this.request.post("/api/auth/register", {data: registerData});
    }

    public async login(email: string, password: string): Promise<APIResponse<LoginResponseData>> {
        return await this.request.post("/api/auth/login", {data: {email: email, password: password}});
    }
}