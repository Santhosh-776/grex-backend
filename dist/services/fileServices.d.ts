export declare const getFilesService: (teamId: string, userId: string) => Promise<({
    owner: {
        name: string;
        id: string;
        profileImage: string | null;
    };
} & {
    url: string;
    name: string;
    id: string;
    type: string;
    teamId: string;
    size: number;
    ownerId: string;
    uploadedAt: Date;
    addedToKnowledgeBase: boolean;
})[]>;
export declare const uploadFileService: (teamId: string, userId: string, data: {
    name: string;
    type: string;
    size: number;
    url: string;
}) => Promise<{
    owner: {
        name: string;
        id: string;
        profileImage: string | null;
    };
} & {
    url: string;
    name: string;
    id: string;
    type: string;
    teamId: string;
    size: number;
    ownerId: string;
    uploadedAt: Date;
    addedToKnowledgeBase: boolean;
}>;
export declare const deleteFileService: (teamId: string, fileId: string, userId: string) => Promise<string>;
export declare const toggleKnowledgeBaseService: (teamId: string, fileId: string, userId: string) => Promise<{
    owner: {
        name: string;
        id: string;
        profileImage: string | null;
    };
} & {
    url: string;
    name: string;
    id: string;
    type: string;
    teamId: string;
    size: number;
    ownerId: string;
    uploadedAt: Date;
    addedToKnowledgeBase: boolean;
}>;
//# sourceMappingURL=fileServices.d.ts.map