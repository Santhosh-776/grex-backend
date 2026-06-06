# API Response Contract

## Standard Format for All Responses

### Success Response (2xx)

```json
{
    "success": true,
    "message": "Operation completed successfully",
    "data": {}
}
```

### Error Response (4xx, 5xx)

```json
{
    "success": false,
    "message": "Human-readable error message",
    "code": "ERROR_CODE",
    "details": {}
}
```

## Status Codes

| Code | Name                  | When to Use                    |
| ---- | --------------------- | ------------------------------ |
| 200  | OK                    | General success                |
| 201  | Created               | Resource created               |
| 400  | Bad Request           | Validation error               |
| 401  | Unauthorized          | Not authenticated              |
| 403  | Forbidden             | Not authorized                 |
| 404  | Not Found             | Resource doesn't exist         |
| 409  | Conflict              | Duplicate/constraint violation |
| 500  | Internal Server Error | Unexpected server error        |

## Error Codes

| Code                | Meaning                  |
| ------------------- | ------------------------ |
| INVALID_CREDENTIALS | Login failed             |
| TOKEN_EXPIRED       | JWT expired              |
| INVALID_TOKEN       | Malformed JWT            |
| VALIDATION_ERROR    | Input validation failed  |
| NOT_FOUND           | Resource not found       |
| DUPLICATE           | Resource already exists  |
| FORBIDDEN           | Insufficient permissions |
| INTERNAL_ERROR      | Server error             |

## All Endpoints Must Return These Contracts

1. Use `sendResponse(res, status, data, message)` for success
2. Throw `AppError(message, status)` for errors
3. Let error middleware format error responses
4. Include meaningful messages for debugging
5. Never leak system details in error messages
