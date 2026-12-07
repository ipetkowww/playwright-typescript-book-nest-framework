import {APIRequestContext, APIResponse} from "@playwright/test";
import {RegisterData, RegisterResponse} from "../data/register-data";
import {LoginResponseData} from "../data/login-response-data";

export class AuthApiClient {

    constructor(private readonly request: APIRequestContext) {
    }

    /**
     * Registers a new user account.
     *
     * Sends `POST /api/auth/register` with the given data as the JSON body.
     *
     * @param registerData Registration details for the new user.
     * @returns The raw API response, typed as `RegisterResponse`.
     */
    public async register(registerData: RegisterData): Promise<APIResponse<RegisterResponse>> {
        return await this.request.post("/api/auth/register", {data: registerData});
    }

    /**
     * Logs in an existing user.
     *
     * Sends `POST /api/auth/login` with `{email, password}` as the JSON body.
     *
     * @param email The user's email address.
     * @param password The user's password.
     * @returns The raw API response, typed as `LoginResponseData`.
     */
    public async login(email: string, password: string): Promise<APIResponse<LoginResponseData>> {
        return await this.request.post("/api/auth/login", {data: {email: email, password: password}});
    }
}