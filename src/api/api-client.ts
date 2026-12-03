import { APIRequestContext, APIResponse } from '@playwright/test';

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE';

export interface RequestOptions {
    headers?: Record<string, string>;
    params?: Record<string, string | number | boolean>;
    data?: unknown;
    timeout?: number;
    /** Throw on non-2xx. Default: false (so you can assert 4xx/5xx in tests). */
    failOnStatusCode?: boolean;
}

export interface ApiResult<T = unknown> {
    status: number;
    ok: boolean;
    headers: Record<string, string>;
    body: T;
    raw: APIResponse;
}

export class ApiClient {
    constructor(
        private readonly ctx: APIRequestContext,
        private readonly defaults: { token?: string; log?: boolean } = {},
    ) {}

    get<T = unknown>(url: string, opts?: RequestOptions) {
        return this.send<T>('GET', url, opts);
    }
    post<T = unknown>(url: string, data?: unknown, opts?: RequestOptions) {
        return this.send<T>('POST', url, { ...opts, data });
    }
    put<T = unknown>(url: string, data?: unknown, opts?: RequestOptions) {
        return this.send<T>('PUT', url, { ...opts, data });
    }
    patch<T = unknown>(url: string, data?: unknown, opts?: RequestOptions) {
        return this.send<T>('PATCH', url, { ...opts, data });
    }
    delete<T = unknown>(url: string, opts?: RequestOptions) {
        return this.send<T>('DELETE', url, opts);
    }

    async send<T>(method: HttpMethod, url: string, opts: RequestOptions = {}): Promise<ApiResult<T>> {
        const headers: Record<string, string> = { ...opts.headers };
        if (this.defaults.token && !headers.Authorization) {
            headers.Authorization = `Bearer ${this.defaults.token}`;
        }

        const started = Date.now();
        const raw = await this.ctx.fetch(url, {
            method,
            headers,
            params: opts.params,
            data: opts.data,
            timeout: opts.timeout,
            failOnStatusCode: opts.failOnStatusCode ?? false,
        });

        const text = await raw.text();
        let body: unknown = text;
        try {
            body = text ? JSON.parse(text) : undefined;
        } catch {
            /* non-JSON body, keep as text */
        }

        if (this.defaults.log) {
            console.log(`[api] ${method} ${url} -> ${raw.status()} (${Date.now() - started}ms)`);
        }

        return { status: raw.status(), ok: raw.ok(), headers: raw.headers(), body: body as T, raw };
    }
}