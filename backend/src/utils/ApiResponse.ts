export interface ApiResponse<T> { data: T; message?: string }
export const apiResponse = <T>(data: T, message?: string): ApiResponse<T> => ({ data, ...(message ? { message } : {}) })
