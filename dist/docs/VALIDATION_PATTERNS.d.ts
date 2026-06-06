/**
 * VALIDATION PATTERNS & STANDARDS
 *
 * All input validation must follow these patterns.
 * Use Zod for all schema validation.
 */
import { z } from "zod";
/**
 * Email validation pattern
 */
export declare const emailSchema: z.ZodString;
/**
 * Password validation pattern
 * Requirements: min 8 chars, at least one uppercase, one lowercase, one number
 */
export declare const passwordSchema: z.ZodString;
/**
 * Name validation pattern
 */
export declare const nameSchema: z.ZodString;
/**
 * UUID validation pattern
 */
export declare const uuidSchema: z.ZodString;
/**
 * Role validation pattern
 */
export declare const roleSchema: z.ZodEnum<{
    OWNER: "OWNER";
    ADMIN: "ADMIN";
    MEMBER: "MEMBER";
    VIEWER: "VIEWER";
}>;
/**
 * Pagination query schema
 */
export declare const paginationSchema: z.ZodObject<{
    page: z.ZodOptional<z.ZodDefault<z.ZodCoercedNumber<unknown>>>;
    pageSize: z.ZodOptional<z.ZodDefault<z.ZodCoercedNumber<unknown>>>;
    sortBy: z.ZodOptional<z.ZodString>;
    sortOrder: z.ZodOptional<z.ZodDefault<z.ZodEnum<{
        asc: "asc";
        desc: "desc";
    }>>>;
}, z.core.$strip>;
/**
 * How to use validation in routes:
 *
 * Example:
 * ```typescript
 * const signupSchema = z.object({
 *   email: emailSchema.describe("User's email address"),
 *   password: passwordSchema.describe("User's password"),
 *   name: nameSchema.describe("User's full name"),
 * });
 *
 * route.post("/signup", validateRequest(signupSchema), controller);
 * ```
 *
 * The validateRequest middleware will:
 * 1. Parse req.body against the schema
 * 2. Throw AppError if validation fails
 * 3. Call next() if validation passes
 */
/**
 * Validation errors are caught by the error middleware and return:
 *
 * {
 *   "success": false,
 *   "message": "Validation error: Invalid email address, Password must be at least 8 characters",
 *   "code": "VALIDATION_ERROR"
 * }
 *
 * HTTP Status: 400 Bad Request
 */
/**
 * Authentication schemas
 */
export declare const authSchemas: {
    signup: z.ZodObject<{
        email: z.ZodString;
        password: z.ZodString;
        name: z.ZodString;
    }, z.core.$strip>;
    login: z.ZodObject<{
        email: z.ZodString;
        password: z.ZodString;
    }, z.core.$strip>;
};
/**
 * Team schemas
 */
export declare const teamSchemas: {
    create: z.ZodObject<{
        name: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        createdBy: z.ZodString;
    }, z.core.$strip>;
    updateRole: z.ZodObject<{
        role: z.ZodEnum<{
            OWNER: "OWNER";
            ADMIN: "ADMIN";
            MEMBER: "MEMBER";
            VIEWER: "VIEWER";
        }>;
    }, z.core.$strip>;
    acceptInvite: z.ZodObject<{
        token: z.ZodString;
    }, z.core.$strip>;
};
/**
 * User schemas - for DTO/response validation
 */
export declare const userSchemas: {
    userResponse: z.ZodObject<{
        id: z.ZodString;
        email: z.ZodString;
        name: z.ZodString;
        role: z.ZodEnum<{
            OWNER: "OWNER";
            ADMIN: "ADMIN";
            MEMBER: "MEMBER";
            VIEWER: "VIEWER";
        }>;
        createdAt: z.ZodString;
    }, z.core.$strip>;
};
/**
 * 1. Always validate request payloads with Zod schemas
 * 2. Define schemas close to where they're used (in validators/*)
 * 3. Name schemas descriptively: createTeamSchema, updateUserSchema, etc.
 * 4. Use `.describe()` for clarity in error messages
 * 5. Apply strict validation - don't allow extra fields unless explicitly needed
 * 6. For optional fields, use `.optional()`, not union with null
 * 7. Always include `.trim()` for string inputs
 * 8. Validate enum-like fields using `.enum()` instead of string
 * 9. Use `.readonly()` for fields that should not be modified
 * 10. Document validation rules in comments for complex schemas
 */
//# sourceMappingURL=VALIDATION_PATTERNS.d.ts.map