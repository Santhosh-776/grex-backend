/\*\*

- MIDDLEWARE ARCHITECTURE & ORDERING GUIDE
-
- The order of middleware in Express is critical.
- Middleware is executed in the order it's registered.
-
- Current architecture in app.ts should follow this exact order:
  \*/

// 1. SAFETY & SECURITY MIDDLEWARE (runs first)
// - helmet() - sets security HTTP headers
// - cors() - handles cross-origin requests
// - express.json() - parses JSON body
// - express.urlencoded() - parses form data
// - cookieParser() - parses cookies from headers

// 2. RATE LIMITING MIDDLEWARE
// - globalRateLimit - limits requests per IP

// 3. REQUEST LOGGING MIDDLEWARE
// - reqLogger - logs all incoming requests

// 4. ROUTE-SPECIFIC MIDDLEWARE
// - Per-route or route-group middleware (auth, validation)
// - Applied at router.use() or specific route handler level

// 5. ROUTE HANDLERS
// - The actual controller functions

// 6. ERROR HANDLING MIDDLEWARE (runs last)
// - errorHandler - custom error handler
// - Must be registered after all other middleware and routes

/\*\*

- MIDDLEWARE REGISTRATION PATTERN
-
- Global middlewares in app.ts:
- ```typescript

  ```
- import cors from "cors";
- import helmet from "helmet";
- import cookieParser from "cookie-parser";
- import { globalRateLimit } from "./middlewares/rateLimit.middleware.js";
- import { reqLogger } from "./middlewares/logger.middleware.js";
- import { errorHandler } from "./middlewares/error.middleware.js";
-
- const app = express();
-
- // 1. Safety & Security (order matters)
- app.use(cors());
- app.use(helmet());
- app.use(express.json());
- app.use(express.urlencoded({ extended: true }));
- app.use(cookieParser());
-
- // 2. Rate Limiting
- app.use(globalRateLimit);
-
- // 3. Request Logging
- app.use(reqLogger);
-
- // 4. Health check (before routes)
- app.get("/health", (\_req, res) => res.json({ status: "ok" }));
-
- // 5. Routes
- app.use("/api/v1", v1Router);
-
- // 6. 404 Handler
- app.use(notFoundHandler); // optional, catches unmatched routes
-
- // 7. Error Handler (must be last)
- app.use(errorHandler);
- ```
  */
  ```

/\*\*

- ROUTE-LEVEL MIDDLEWARE PATTERN
-
- For protected routes:
- ```typescript

  ```
- import { autheticate } from "../middlewares/auth.middleware.js";
- import { authorize, authorizeMultiple } from "../middlewares/auth.guard.js";
- import { validateRequest } from "../middlewares/validation.middleware.js";
- import { createTeamSchema } from "../validators/team.validator.js";
-
- const router = express.Router();
-
- // Apply to all routes in this router
- router.use(autheticate);
-
- // Applied to specific route
- router.post(
- "/",
- validateRequest(createTeamSchema),
- createTeamController
- );
-
- // Applied to specific route with role check
- router.delete(
- "/:teamId",
- authorize("ADMIN"),
- deleteTeamController
- );
-
- // Multiple roles allowed
- router.patch(
- "/:teamId/members/:memberId/role",
- authorizeMultiple(["OWNER", "ADMIN"]),
- validateRequest(updateRoleSchema),
- updateMemberRoleController
- );
- ```
  */
  ```

/\*\*

- MIDDLEWARE CHAIN FOR PROTECTED ENDPOINTS
-
- Request flow:
-   1. cors() - Allow/block based on origin
-   2. helmet() - Set security headers
-   3. express.json() - Parse body
-   4. cookieParser() - Extract cookies
-   5. globalRateLimit - Check rate limit
-   6. reqLogger - Log request
-   7. autheticate - Verify JWT token, populate req.user
-   8. authorize/validateRequest - Check permissions/input
-   9. Controller - Handle business logic
-   10. errorHandler - Catch any errors
-
- Response flow:
-   1. sendResponse() - Format response
-   2. (middleware chains back through)
-   3. errorHandler - If error thrown anywhere
       \*/

/\*\*

- MIDDLEWARE EXECUTION ORDER - CRITICAL POINTS
-
- ❌ WRONG - Rate limit after routing
- app.use("/api/v1", v1Router);
- app.use(globalRateLimit);
-
- ✅ CORRECT - Rate limit before routing
- app.use(globalRateLimit);
- app.use("/api/v1", v1Router);
-
- ❌ WRONG - Error handler before routes
- app.use(errorHandler);
- app.use("/api/v1", v1Router);
-
- ✅ CORRECT - Error handler after routes
- app.use("/api/v1", v1Router);
- app.use(errorHandler);
-
- ❌ WRONG - Validation before auth
- validateRequest(schema),
- autheticate,
- controller
-
- ✅ CORRECT - Auth first, then validation
- autheticate,
- validateRequest(schema),
- controller
  \*/

/\*\*

- MIDDLEWARE TYPES & WHEN TO USE
-
-   1. GLOBAL MIDDLEWARES
-   - Apply to all requests
-   - Registered on app instance
-   - Examples: cors, helmet, logging, rate limiting
-
-   2. ROUTER MIDDLEWARES
-   - Apply to all routes in a router
-   - Registered with router.use()
-   - Example: router.use(authenticate)
-
-   3. ROUTE MIDDLEWARES
-   - Apply to specific routes
-   - Passed as middleware args to route handler
-   - Example: router.get("/", validate(), controller)
-
-   4. ERROR MIDDLEWARES
-   - Have 4 parameters: (err, req, res, next)
-   - Must be registered after other middleware
-   - Must be registered after all routes
      \*/

/\*\*

- WRITING CUSTOM MIDDLEWARE
-
- // Typical middleware signature
- export const myMiddleware = (req, res, next) => {
- // Do something
- next(); // Pass to next middleware
- };
-
- // Async middleware with error handling
- export const myAsyncMiddleware = (req, res, next) => {
- const handler = async () => {
-     // Do something async
-     // If error, throw AppError
-     // If ok, call next()
- };
- handler().catch(next); // Pass errors to error handler
- };
-
- // Or use asyncHandler wrapper
- export const myMiddleware = asyncHandler(async (req, res, next) => {
- // Do something async
- next();
- });
  \*/
