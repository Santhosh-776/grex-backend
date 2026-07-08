export declare const getChannelsService: (teamId: string, userId: string) => Promise<{
    name: string;
    id: string;
    teamId: string;
}[]>;
export declare const createChannelService: (teamId: string, userId: string, name: string) => Promise<{
    name: string;
    id: string;
    teamId: string;
}>;
export declare const getMessagesService: (teamId: string, channelId: string, userId: string) => Promise<({
    reactions: {
        id: string;
        createdAt: Date;
        userId: string;
        messageId: string;
        emoji: string;
    }[];
    sender: {
        name: string;
        id: string;
        profileImage: string | null;
    } | null;
    replyTo: ({
        sender: {
            name: string;
            id: string;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        userId: string | null;
        channelId: string;
        content: string;
        isAiResponse: boolean;
        isPinned: boolean;
        replyToId: string | null;
    }) | null;
    reads: {
        userId: string;
    }[];
} & {
    id: string;
    createdAt: Date;
    userId: string | null;
    channelId: string;
    content: string;
    isAiResponse: boolean;
    isPinned: boolean;
    replyToId: string | null;
})[]>;
export declare const sendMessageService: (teamId: string, channelId: string, userId: string, content: string, replyToId?: string) => Promise<{
    reactions: {
        id: string;
        createdAt: Date;
        userId: string;
        messageId: string;
        emoji: string;
    }[];
    sender: {
        name: string;
        id: string;
        profileImage: string | null;
    } | null;
    replyTo: ({
        sender: {
            name: string;
            id: string;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        userId: string | null;
        channelId: string;
        content: string;
        isAiResponse: boolean;
        isPinned: boolean;
        replyToId: string | null;
    }) | null;
    reads: {
        userId: string;
    }[];
} & {
    id: string;
    createdAt: Date;
    userId: string | null;
    channelId: string;
    content: string;
    isAiResponse: boolean;
    isPinned: boolean;
    replyToId: string | null;
}>;
export declare const deleteMessageService: (teamId: string, channelId: string, messageId: string, userId: string) => Promise<string>;
export declare const togglePinMessageService: (teamId: string, channelId: string, messageId: string, userId: string) => Promise<{
    reactions: {
        id: string;
        createdAt: Date;
        userId: string;
        messageId: string;
        emoji: string;
    }[];
    sender: {
        name: string;
        id: string;
        profileImage: string | null;
    } | null;
    replyTo: ({
        sender: {
            name: string;
            id: string;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        userId: string | null;
        channelId: string;
        content: string;
        isAiResponse: boolean;
        isPinned: boolean;
        replyToId: string | null;
    }) | null;
} & {
    id: string;
    createdAt: Date;
    userId: string | null;
    channelId: string;
    content: string;
    isAiResponse: boolean;
    isPinned: boolean;
    replyToId: string | null;
}>;
export declare const toggleReactionService: (teamId: string, channelId: string, messageId: string, userId: string, emoji: string) => Promise<({
    reactions: {
        id: string;
        createdAt: Date;
        userId: string;
        messageId: string;
        emoji: string;
    }[];
    sender: {
        name: string;
        id: string;
        profileImage: string | null;
    } | null;
    replyTo: ({
        sender: {
            name: string;
            id: string;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        userId: string | null;
        channelId: string;
        content: string;
        isAiResponse: boolean;
        isPinned: boolean;
        replyToId: string | null;
    }) | null;
} & {
    id: string;
    createdAt: Date;
    userId: string | null;
    channelId: string;
    content: string;
    isAiResponse: boolean;
    isPinned: boolean;
    replyToId: string | null;
}) | null>;
export declare const markMessagesReadService: (teamId: string, channelId: string, userId: string) => Promise<{
    count: number;
    messageIds: string[];
}>;
//# sourceMappingURL=chatServices.d.ts.map