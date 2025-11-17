
export type TStatus = "idle" | "loading" | "success" | "error";

export class CResponseApi<T> {
    data?: T | [];
    status: TStatus;
    error?: string | undefined;

    constructor({ data, status, error }: { data?: T | []; status: TStatus; error?: string | undefined; }) {
        this.data = data;
        this.status = status;
        this.error = error;
    }

    static create<T>(data: T, status: TStatus, error?: string | undefined): CResponseApi<T> {
        return new CResponseApi({ data, status, error });
    }

    static isError<T>(error: string | undefined): CResponseApi<T> {
        return new CResponseApi({ status: "error", error });
    }

    static isLoading<T>(): CResponseApi<T> {
        return new CResponseApi({ status: "loading" });
    }

    static isIdle<T>(): CResponseApi<T> {
        return new CResponseApi({ status: "idle" });
    }

    static isSuccess<T>(data: T | []): CResponseApi<T> {
        return new CResponseApi({ status: "success", data });
    }

    static isUpdate<T>(data: T | []): CResponseApi<T> {
        return new CResponseApi({ status: "success", data });
    }

    static isDelete<T>(data: T | []): CResponseApi<T> {
        return new CResponseApi({ status: "success", data });
    }

    static isCreate<T>(data: T | []): CResponseApi<T> {
        return new CResponseApi({ status: "success", data });
    }
}