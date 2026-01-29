declare const ok: (data: any, message: "Success") => {
    success: boolean;
    message: "Success";
    data: any;
};
declare const fail: (message?: string, code?: string) => {
    success: boolean;
    code: string;
    message: string;
};

declare class AppError extends Error {
    code: string;
    status: number;
    constructor(code: string, message: string, status?: number);
}
declare const appError: (code: string, message: string, status?: number) => AppError;

declare const safe: <T extends (...args: any[]) => any>(fn: T) => (...args: Parameters<T>) => Promise<any>;

declare const getEnv: (key: string) => string;

export { AppError, appError, fail, getEnv, ok, safe };
