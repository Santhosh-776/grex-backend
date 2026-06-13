import nodemailer from "nodemailer";
import logger from "./logger.js";

interface SendCodeOptions {
    to: string;
    code: string;
}

export const sendVerificationCodeEmail = async ({ to, code }: SendCodeOptions) => {
    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.GMAIL_USER,
                pass: process.env.GMAIL_APP_PASSWORD,
            },
        });


        const info = await transporter.sendMail({
            from: `"Grex Security" <security@grex.app>`,
            to,
            subject: "Your Grex Password Reset Code",
            text: `Your password reset code is: ${code}. It will expire in 15 minutes.`,
            html: `
                <div style="font-family: sans-serif; max-width: 500px; margin: 0 auto; padding: 20px; border: 1px solid #eaeaea; border-radius: 10px;">
                    <h2 style="color: #333; text-align: center;">Reset Your Password</h2>
                    <p style="color: #555; font-size: 16px;">We received a request to reset your Grex password. Use the code below to proceed:</p>
                    <div style="text-align: center; margin: 30px 0;">
                        <span style="font-size: 32px; font-weight: bold; letter-spacing: 5px; color: #000; background: #f5f5f5; padding: 15px 25px; border-radius: 8px;">${code}</span>
                    </div>
                    <p style="color: #888; font-size: 14px; text-align: center;">This code will expire in 15 minutes.</p>
                    <hr style="border: none; border-top: 1px solid #eaeaea; margin: 30px 0;" />
                    <p style="color: #aaa; font-size: 12px; text-align: center;">If you didn't request this, you can safely ignore this email.</p>
                </div>
            `,
        });

        logger.info({ messageId: info.messageId }, "Password reset email sent");

        if (!process.env.GMAIL_USER) {
            logger.info({ previewUrl: nodemailer.getTestMessageUrl(info) }, "Ethereal Email Preview URL");
        }

        return true;
    } catch (error) {
        logger.error(error, "Failed to send password reset email");
        throw new Error("Failed to send verification email");
    }
};
