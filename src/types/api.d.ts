/**
 * STANDARDIZED API RESPONSE CONTRACTS
 * All API responses must follow these contracts for consistency
 */

/**
 * Success Response Contract
 * All successful responses return this structure
 */
export interface ApiSuccessResponse<T = unknown> {
    success: true;
    message: string;
    data: T;
}

/**
 * Error Response Contract
 * All error responses return this structure
 */
export interface ApiErrorResponse {
    success: false;
    message: string;
    code?: string;
    details?: Record<string, unknown>;
}

/**
 * Pagination Metadata for list endpoints
 */
export interface PaginationMeta {
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
}

/**
 * Paginated List Response
 */
export interface ApiListResponse<T> {
    success: true;
    message: string;
    data: T[];
    pagination: PaginationMeta;
}
