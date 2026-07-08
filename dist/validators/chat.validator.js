import { z } from "zod";
export const createChannelSchema = z.object({
    name: z.string().min(1, "Channel name is required").max(100, "Channel name is too long"),
});
export const sendMessageSchema = z.object({
    content: z.string().min(1, "Message content cannot be empty"),
    replyToId: z.string().uuid().optional(),
});
export const toggleReactionSchema = z.object({
    emoji: z.string().min(1, "Emoji is required"),
});
//# sourceMappingURL=chat.validator.js.map