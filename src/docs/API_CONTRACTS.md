/\*\*

- API ENDPOINT CONTRACT DOCUMENTATION
-
- This file documents all API endpoints, their contracts, and behavior.
- All endpoints MUST follow these contracts.
  \*/

// ============================================================================
// AUTHENTICATION ENDPOINTS
// ============================================================================

/\*\*

- POST /api/v1/auth/signup
- Register a new user
-
- Request:
- {
- "email": "user@example.com",
- "password": "password123",
- "name": "User Name"
- }
-
- Response (201):
- {
- "success": true,
- "message": "User registered successfully",
- "data": {
-     "id": "uuid",
-     "email": "user@example.com",
-     "name": "User Name",
-     "role": "USER",
-     "createdAt": "ISO8601"
- }
- }
-
- Errors:
-   - 400: Validation error (invalid email, weak password)
-   - 409: Email already registered
-   - 500: Internal server error
      \*/

/\*\*

- POST /api/v1/auth/login
- Authenticate a user
-
- Request:
- {
- "email": "user@example.com",
- "password": "password123"
- }
-
- Response (200):
- {
- "success": true,
- "message": "Login successful",
- "data": {
-     "id": "uuid",
-     "email": "user@example.com",
-     "name": "User Name",
-     "role": "USER",
-     "createdAt": "ISO8601"
- }
- }
-
- Set-Cookie: auth-token=JWT_TOKEN; HttpOnly; Secure; SameSite=Lax; Max-Age=86400
-
- Errors:
-   - 400: Validation error
-   - 401: Invalid credentials
-   - 500: Internal server error
      \*/

/\*\*

- POST /api/v1/auth/logout
- Logout the current user (requires authentication)
-
- Headers:
-   - Cookie: auth-token=JWT_TOKEN
-
- Response (200):
- {
- "success": true,
- "message": "Logout successful",
- "data": null
- }
-
- Set-Cookie: auth-token=; Max-Age=0
-
- Errors:
-   - 401: Not authenticated
-   - 500: Internal server error
      \*/

/\*\*

- GET /api/v1/auth/me
- Get current user profile (requires authentication)
-
- Headers:
-   - Cookie: auth-token=JWT_TOKEN
-
- Response (200):
- {
- "success": true,
- "message": "User fetched successfully",
- "data": {
-     "id": "uuid",
-     "email": "user@example.com",
-     "name": "User Name",
-     "role": "USER",
-     "createdAt": "ISO8601"
- }
- }
-
- Errors:
-   - 401: Not authenticated
-   - 500: Internal server error
      \*/

// ============================================================================
// TEAM ENDPOINTS
// ============================================================================

/\*\*

- GET /api/v1/teams
- List all teams for the current user (requires authentication)
-
- Headers:
-   - Cookie: auth-token=JWT_TOKEN
-
- Response (200):
- {
- "success": true,
- "message": "Teams fetched successfully",
- "data": [
-     {
-       "id": "uuid",
-       "name": "Team Name",
-       "description": "Team Description",
-       "createdAt": "ISO8601",
-       "updatedAt": "ISO8601",
-       "TeamMember": [
-         {
-           "id": "uuid",
-           "userId": "uuid",
-           "teamId": "uuid",
-           "role": "ADMIN",
-           "joinedAt": "ISO8601"
-         }
-       ]
-     }
- ]
- }
-
- Errors:
-   - 401: Not authenticated
-   - 500: Internal server error
      \*/

/\*\*

- POST /api/v1/teams
- Create a new team (requires authentication)
-
- Headers:
-   - Cookie: auth-token=JWT_TOKEN
-
- Request:
- {
- "name": "Team Name",
- "description": "Team Description",
- "createdBy": "user-uuid"
- }
-
- Response (201):
- {
- "success": true,
- "message": "Team created successfully",
- "data": {
-     "id": "uuid",
-     "name": "Team Name",
-     "description": "Team Description",
-     "createdAt": "ISO8601",
-     "updatedAt": "ISO8601"
- }
- }
-
- Errors:
-   - 400: Validation error
-   - 401: Not authenticated
-   - 409: Team name already exists for user
-   - 500: Internal server error
      \*/

/\*\*

- DELETE /api/v1/teams/:teamId
- Delete a team (requires ADMIN or OWNER role)
-
- Headers:
-   - Cookie: auth-token=JWT_TOKEN
-
- Response (200):
- {
- "success": true,
- "message": "Team deleted successfully",
- "data": null
- }
-
- Errors:
-   - 401: Not authenticated
-   - 403: Insufficient permissions
-   - 404: Team not found
-   - 500: Internal server error
      \*/

/\*\*

- POST /api/v1/teams/:teamId/invite
- Generate an invite link for a team (requires ADMIN or OWNER role)
-
- Headers:
-   - Cookie: auth-token=JWT_TOKEN
-
- Response (200):
- {
- "success": true,
- "message": "Invite link generated successfully",
- "data": {
-     "inviteToken": "unique-token-string",
-     "expiresAt": "ISO8601" (24 hours from now)
- }
- }
-
- Errors:
-   - 401: Not authenticated
-   - 403: Insufficient permissions
-   - 404: Team not found
-   - 500: Internal server error
      \*/

/\*\*

- POST /api/v1/teams/invite/accept
- Accept an invite link and join a team
-
- Headers:
-   - Cookie: auth-token=JWT_TOKEN
-
- Request:
- {
- "token": "unique-token-string"
- }
-
- Response (200):
- {
- "success": true,
- "message": "Successfully joined team",
- "data": {
-     "teamId": "uuid",
-     "userId": "uuid",
-     "role": "MEMBER"
- }
- }
-
- Errors:
-   - 400: Invalid or expired token
-   - 401: Not authenticated
-   - 409: User already member of team
-   - 500: Internal server error
      \*/

/\*\*

- DELETE /api/v1/teams/:teamId/members/:memberId
- Remove a member from a team (requires ADMIN or OWNER role)
- Cannot remove self
-
- Headers:
-   - Cookie: auth-token=JWT_TOKEN
-
- Response (200):
- {
- "success": true,
- "message": "Member removed successfully",
- "data": null
- }
-
- Errors:
-   - 400: Cannot remove self
-   - 401: Not authenticated
-   - 403: Insufficient permissions
-   - 404: Team or member not found
-   - 500: Internal server error
      \*/

/\*\*

- PATCH /api/v1/teams/:teamId/members/:memberId/role
- Update a member's role (requires ADMIN or OWNER role)
-
- Headers:
-   - Cookie: auth-token=JWT_TOKEN
-
- Request:
- {
- "role": "ADMIN" | "MEMBER" | "VIEWER"
- }
-
- Response (200):
- {
- "success": true,
- "message": "Member role updated successfully",
- "data": {
-     "teamId": "uuid",
-     "userId": "uuid",
-     "role": "ADMIN"
- }
- }
-
- Errors:
-   - 400: Invalid role
-   - 401: Not authenticated
-   - 403: Insufficient permissions
-   - 404: Team or member not found
-   - 500: Internal server error
      \*/

// ============================================================================
// STANDARD ERROR RESPONSE FORMAT
// ============================================================================

/\*\*

- All errors follow this format:
-
- {
- "success": false,
- "message": "Human-readable error message",
- "code": "ERROR_CODE" (optional, for programmatic handling),
- "details": {} (optional, additional context)
- }
-
- Common status codes:
-   - 400: Bad Request (validation error)
-   - 401: Unauthorized (not authenticated)
-   - 403: Forbidden (insufficient permissions)
-   - 404: Not Found
-   - 409: Conflict (duplicate, constraint violation)
-   - 500: Internal Server Error
      \*/
