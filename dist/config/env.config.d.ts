/**
 * ENVIRONMENT CONFIGURATION
 * Centralized configuration from environment variables
 * All required vars are validated at startup
 */
export declare const config: {
    readonly nodeEnv: "development" | "production" | "test";
    readonly isDevelopment: boolean;
    readonly isProduction: boolean;
    readonly isTest: boolean;
    readonly port: number;
    readonly host: string;
    readonly jwt: {
        readonly secret: string;
        readonly expiresIn: string;
        readonly refreshExpiresIn: string;
        readonly algorithm: "HS256";
    };
    readonly cors: {
        readonly origin: string;
        readonly credentials: true;
    };
    readonly rateLimit: {
        readonly windowMs: number;
        readonly maxRequests: number;
    };
    readonly cookies: {
        readonly secure: boolean;
        readonly sameSite: "lax";
        readonly maxAge: number;
    };
    readonly database: {
        readonly url: string;
    };
    readonly logging: {
        readonly level: string;
    };
};
export type Config = typeof config;
//# sourceMappingURL=env.config.d.ts.map