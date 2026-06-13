interface SendCodeOptions {
    to: string;
    code: string;
}
export declare const sendVerificationCodeEmail: ({ to, code }: SendCodeOptions) => Promise<boolean>;
export {};
//# sourceMappingURL=email.utils.d.ts.map