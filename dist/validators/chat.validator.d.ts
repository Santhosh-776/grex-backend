import { z } from "zod";
export declare const createChannelSchema: z.ZodObject<{
    name: z.ZodString;
}, z.core.$strip>;
export declare const sendMessageSchema: z.ZodObject<{
    content: z.ZodString;
    replyToId: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const toggleReactionSchema: z.ZodObject<{
    emoji: z.ZodString;
}, z.core.$strip>;
//# sourceMappingURL=chat.validator.d.ts.map