/**
 * VALIDATION PATTERNS & STANDARDS
 *
 * All input validation must follow these patterns.
 * Use Zod for all schema validation.
 */
import { z } from "zod";
// ============================================================================
// COMMON VALIDATION PATTERNS
// ============================================================================
/**
 * Email validation pattern
 */
export const emailSchema = z
    .string()
    .email("Invalid email address")
    .toLowerCase();
/**
 * Password validation pattern
 * Requirements: min 8 chars, at least one uppercase, one lowercase, one number
 */
export const passwordSchema = z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number");
/**
 * Name validation pattern
 */
export const nameSchema = z
    .string()
    .min(1, "Name is required")
    .max(100, "Name must be less than 100 characters")
    .trim();
/**
 * UUID validation pattern
 */
export const uuidSchema = z.string().uuid("Invalid UUID format");
/**
 * Role validation pattern
 */
export const roleSchema = z.enum(["OWNER", "ADMIN", "MEMBER", "VIEWER"]);
/**
 * Pagination query schema
 */
export const paginationSchema = z.object({
    page: z.coerce.number().int().positive().default(1).optional(),
    pageSize: z.coerce.number().int().min(1).max(100).default(20).optional(),
    sortBy: z.string().optional(),
    sortOrder: z.enum(["asc", "desc"]).default("asc").optional(),
});
// ============================================================================
// VALIDATION MIDDLEWARE PATTERN
// ============================================================================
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
// ============================================================================
// VALIDATION ERROR HANDLING
// ============================================================================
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
// ============================================================================
// COMMON VALIDATION SCHEMAS
// ============================================================================
/**
 * Authentication schemas
 */
export const authSchemas = {
    signup: z.object({
        email: emailSchema,
        password: passwordSchema,
        name: nameSchema,
    }),
    login: z.object({
        email: emailSchema,
        password: z.string().min(1, "Password is required"),
    }),
};
/**
 * Team schemas
 */
export const teamSchemas = {
    create: z.object({
        name: z
            .string()
            .min(1, "Team name is required")
            .max(100, "Team name must be less than 100 characters")
            .trim(),
        description: z
            .string()
            .max(500, "Description must be less than 500 characters")
            .trim()
            .optional(),
        createdBy: uuidSchema,
    }),
    updateRole: z.object({
        role: roleSchema,
    }),
    acceptInvite: z.object({
        token: z.string().min(1, "Invite token is required"),
    }),
};
/**
 * User schemas - for DTO/response validation
 */
export const userSchemas = {
    userResponse: z.object({
        id: uuidSchema,
        email: emailSchema,
        name: nameSchema,
        role: roleSchema,
        createdAt: z.string().datetime(),
    }),
};
// ============================================================================
// VALIDATION BEST PRACTICES
// ============================================================================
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
//# sourceMappingURL=VALIDATION_PATTERNS.js.map