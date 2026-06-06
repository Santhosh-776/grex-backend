# GREX Backend - Foundation & Standards Documentation

## Overview

This document describes the standardized patterns, contracts, and guidelines for the GREX backend application. All developers **must** follow these patterns when adding new features.

## Quick Reference

### 1. API Response Structure

- ✅ All responses use standardized contract format
- ✅ Success: `{ success: true, message, data }`
- ✅ Error: `{ success: false, message, code?, details? }`
- ✅ Use `sendResponse()` for success, `throw AppError()` for errors

### 2. Authentication

- ✅ HTTP-only cookies with JWT tokens
- ✅ Token stored in `auth-token` cookie
- ✅ Verified in `autheticate` middleware
- ✅ Available as `req.user` in all protected routes

### 3. Authorization

- ✅ Use `authorize(role)` for single role
- ✅ Use `authorizeMultiple([roles])` for multiple roles
- ✅ Roles: OWNER, ADMIN, MEMBER, VIEWER

### 4. Validation

- ✅ All input validation uses Zod schemas
- ✅ Apply `validateRequest(schema)` middleware to routes
- ✅ Validation errors return 400 Bad Request

### 5. Error Handling

- ✅ Throw `AppError(message, statusCode)` for errors
- ✅ Use error factories: `authErrors`, `validationErrors`, `resourceErrors`, `permissionErrors`
- ✅ Never leak sensitive data in error messages
- ✅ Error middleware catches all errors automatically

### 6. Services

- ✅ Business logic layer separate from controllers
- ✅ Services throw `AppError` for any failures
- ✅ Services are fully testable, no HTTP concerns

### 7. Controllers

- ✅ Thin HTTP handlers wrapped with `asyncHandler`
- ✅ Verify `req.user?.id` exists
- ✅ Extract data from request
- ✅ Call service function
- ✅ Return `sendResponse(200, result, message)`
- ✅ All errors automatically caught and formatted

### 8. Routes

- ✅ Express routers organized by resource type
- ✅ Apply authentication/authorization middleware
- ✅ Apply validation middleware
- ✅ Standard RESTful patterns
- ✅ Resource routes: GET / POST / DELETE / PATCH

## File Structure

```
grex-backend/src/
├── api/v1/              # API version 1 routes
│   ├── index.ts         # Aggregates all routers
│   ├── auth.routes.ts   # Authentication endpoints
│   └── team.routes.ts   # Team management endpoints
├── config/
│   └── env.config.ts    # Centralized environment configuration
├── controllers/         # HTTP request handlers
│   ├── auth.controllers.ts
│   └── team.controllers.ts
├── services/           # Business logic
│   ├── auth.services.ts
│   └── team.services.ts
├── validators/         # Input validation schemas
│   ├── auth.validators.ts
│   └── team.validator.ts
├── middlewares/        # Express middlewares
│   ├── auth.middleware.ts       # JWT verification
│   ├── auth.guard.ts            # Role-based authorization
│   ├── validation.middleware.ts # Schema validation
│   ├── error.middleware.ts      # Error handling
│   ├── logger.middleware.ts     # Request logging
│   └── rateLimit.middleware.ts  # Rate limiting
├── utils/             # Helper utilities
│   ├── AppError.ts          # Custom error class
│   ├── asyncHandler.ts      # Async error wrapper
│   ├── response.ts          # Response formatters
│   ├── jwt.utils.ts         # JWT token utilities
│   ├── logger.ts            # Logging utility
│   └── prisma.ts            # Prisma client
├── dto/               # Data Transfer Objects
│   └── user.dto.ts
├── types/             # TypeScript type definitions
│   ├── express.d.ts       # Express extensions
│   └── api.d.ts           # API contracts
├── docs/              # Documentation (this folder)
│   ├── API_CONTRACTS.md
│   ├── VALIDATION_PATTERNS.ts
│   ├── ERROR_HANDLING_GUIDE.ts
│   ├── MIDDLEWARE_GUIDE.md
│   └── RESPONSE_CONTRACTS.md
├── app.ts             # Express app configuration
└── server.ts          # Server startup
```

## Adding a New Feature

### Step 1: Define Validation Schema

File: `src/validators/feature.validator.ts`

```typescript
import { z } from "zod";

export const createFeatureSchema = z.object({
    name: z.string().min(1),
    description: z.string().optional(),
});
```

### Step 2: Write Service Layer

File: `src/services/feature.services.ts`

```typescript
import { AppError } from "../utils/AppError.js";
import { validationErrors } from "../docs/ERROR_HANDLING_GUIDE.js";

export const createFeatureService = async (data) => {
    // Validate
    if (!data.name) {
        throw validationErrors.missing_field("name");
    }

    // Check permissions
    const user = await prisma.user.findUnique({ where: { id: data.userId } });
    if (!user) {
        throw authErrors.unauthorized();
    }

    // Create resource
    const feature = await prisma.feature.create({
        data: {
            name: data.name,
            description: data.description,
            userId: data.userId,
        },
    });

    return feature;
};
```

### Step 3: Write Controller

File: `src/controllers/feature.controllers.ts`

```typescript
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendResponse } from "../utils/response.js";
import { createFeatureService } from "../services/feature.services.js";
import logger from "../utils/logger.js";

export const createFeatureController = asyncHandler(async (req, res) => {
    const userId = req.user?.id;
    if (!userId) {
        throw authErrors.unauthorized();
    }

    logger.info({ userId, name: req.body.name }, "Creating feature");

    const feature = await createFeatureService({
        ...req.body,
        userId,
    });

    sendResponse(res, 201, feature, "Feature created successfully");
});
```

### Step 4: Create Routes

File: `src/api/v1/feature.routes.ts`

```typescript
import { Router } from "express";
import { autheticate } from "../../middlewares/auth.middleware.js";
import { validateRequest } from "../../middlewares/validation.middleware.js";
import { authorize } from "../../middlewares/auth.guard.js";
import { createFeatureSchema } from "../../validators/feature.validator.js";
import { createFeatureController } from "../../controllers/feature.controllers.js";

const router = Router();

router.use(autheticate); // Apply auth to all routes

router.post("/", validateRequest(createFeatureSchema), createFeatureController);

router.delete("/:featureId", authorize("ADMIN"), deleteFeatureController);

export default router;
```

### Step 5: Register Routes

File: `src/api/v1/index.ts`

```typescript
import featureRouter from "./feature.routes.js";

router.use("/features", featureRouter);
```

## Environment Variables

See `.env.example` for all required variables. Critical ones:

- `JWT_SECRET` - Must be 32+ chars, unique per environment
- `DATABASE_URL` - PostgreSQL connection string
- `NODE_ENV` - development, production, or test
- `CORS_ORIGIN` - Frontend URL for CORS
- `PORT` - Server port (default 3001)

## Common Patterns

### Checking Resource Ownership

```typescript
const resource = await prisma.resource.findUnique({
    where: { id: resourceId },
});

if (resource?.userId !== userId) {
    throw permissionErrors.insufficient_permissions("access this resource");
}
```

### Paginated Responses

```typescript
const [data, total] = await Promise.all([
    prisma.model.findMany({
        skip: (page - 1) * pageSize,
        take: pageSize,
    }),
    prisma.model.count(),
]);

const pagination = {
    total,
    page,
    pageSize,
    totalPages: Math.ceil(total / pageSize),
};
```

### Handling Prisma Errors

Handled by error middleware automatically

- `P2002` (Unique constraint) → 409 Conflict
- `P2025` (Not found) → 404 Not Found
- Other errors → 500 Internal Server Error

## Testing Guide

All new features must have corresponding tests in `__tests__/` directory.

### Unit Test Template

```typescript
import { describe, it, expect } from "vitest";
import { createFeatureService } from "./feature.services.js";

describe("Feature Service", () => {
    it("should create a feature", async () => {
        const result = await createFeatureService({
            name: "Test Feature",
            userId: "user123",
        });

        expect(result.name).toBe("Test Feature");
        expect(result.id).toBeDefined();
    });

    it("should throw error if name is missing", async () => {
        expect(() =>
            createFeatureService({ userId: "user123" }),
        ).rejects.toThrow("name is required");
    });
});
```

## Logging Standards

Use the logger for important operations:

```typescript
logger.info({ userId, teamId }, "User joined team");
logger.error({ error, userId }, "Failed to create team");
logger.warn({ expiresIn: "1d" }, "Token expiring soon");
logger.debug({ query }, "Database query");
```

## Security Checklist

- ✅ All user inputs validated with Zod
- ✅ All mutations checked for permissions
- ✅ Sensitive data not logged
- ✅ No SQL injection (using Prisma)
- ✅ No XSS (not rendering user input)
- ✅ HTTPS enforced in production (cookies marked Secure)
- ✅ Rate limiting enabled
- ✅ CORS properly configured

## Performance Checklist

- ✅ Database queries optimized (select only needed fields)
- ✅ No N+1 queries (use Prisma relations)
- ✅ Caching strategy defined (if needed)
- ✅ Pagination implemented for list endpoints
- ✅ Indexes created for frequently queried fields

## Common Mistakes to Avoid

❌ **DON'T** log passwords or tokens
❌ **DON'T** expose database errors to clients
❌ **DON'T** skip validation
❌ **DON'T** allow unauth access to protected routes
❌ **DON'T** return sensitive data unnecessarily
❌ **DON'T** mix business logic with HTTP concerns
❌ **DON'T** call next() after sending response

✅ **DO** throw AppError for any failure
✅ **DO** validate all inputs
✅ **DO** check permissions explicitly
✅ **DO** use sendResponse for success
✅ **DO** log important operations
✅ **DO** keep controllers thin
✅ **DO** make services testable

## Quick Troubleshooting

| Issue                | Solution                                         |
| -------------------- | ------------------------------------------------ |
| "Unauthorized" error | Check if token exists in cookie and is valid     |
| Validation error     | Check schema in validators/ matches request body |
| "Not found" error    | Verify resource ID is correct in database        |
| "Forbidden" error    | Check user role is authorized for action         |
| Type errors          | Run `npm run build` to find TypeScript errors    |
| CORS error           | Check `CORS_ORIGIN` in `.env.local`              |

## References

- API Contracts: `src/docs/API_CONTRACTS.md`
- Validation: `src/docs/VALIDATION_PATTERNS.ts`
- Error Handling: `src/docs/ERROR_HANDLING_GUIDE.ts`
- Middleware: `src/docs/MIDDLEWARE_GUIDE.md`
- Response Contracts: `src/docs/RESPONSE_CONTRACTS.md`
