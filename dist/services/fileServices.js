import { prisma } from "../utils/prisma.js";
import { authErrors, resourceErrors, validationErrors } from "../utils/ERROR_HANDLING_GUIDE.js";
import logger from "../utils/logger.js";
const verifyMembership = async (userId, teamId) => {
    const membership = await prisma.teamMember.findUnique({
        where: {
            userId_teamId: { userId, teamId },
        },
    });
    if (!membership) {
        throw authErrors.forbidden("You must be a member of this team to access its files.");
    }
    return membership;
};
export const getFilesService = async (teamId, userId) => {
    await verifyMembership(userId, teamId);
    const files = await prisma.teamFile.findMany({
        where: { teamId },
        orderBy: { uploadedAt: "desc" },
        include: {
            owner: {
                select: {
                    id: true,
                    name: true,
                    profileImage: true,
                },
            },
        },
    });
    return files;
};
export const uploadFileService = async (teamId, userId, data) => {
    await verifyMembership(userId, teamId);
    if (!data.name || !data.type || !data.url) {
        throw validationErrors.missing_field("name, type, or url");
    }
    const newFile = await prisma.teamFile.create({
        data: {
            teamId,
            ownerId: userId,
            name: data.name,
            type: data.type,
            size: data.size,
            url: data.url,
            addedToKnowledgeBase: false,
        },
        include: {
            owner: {
                select: {
                    id: true,
                    name: true,
                    profileImage: true,
                },
            },
        },
    });
    return newFile;
};
export const deleteFileService = async (teamId, fileId, userId) => {
    await verifyMembership(userId, teamId);
    const file = await prisma.teamFile.findUnique({
        where: { id: fileId },
    });
    if (!file || file.teamId !== teamId) {
        throw resourceErrors.not_found("File", fileId);
    }
    // Optional: Only owner or team admin/owner can delete files
    // For now we allow any member of the team to delete to keep it flexible
    await prisma.teamFile.delete({
        where: { id: fileId },
    });
    return fileId;
};
export const toggleKnowledgeBaseService = async (teamId, fileId, userId) => {
    await verifyMembership(userId, teamId);
    const file = await prisma.teamFile.findUnique({
        where: { id: fileId },
    });
    if (!file || file.teamId !== teamId) {
        throw resourceErrors.not_found("File", fileId);
    }
    const updatedFile = await prisma.teamFile.update({
        where: { id: fileId },
        data: {
            addedToKnowledgeBase: !file.addedToKnowledgeBase,
        },
        include: {
            owner: {
                select: {
                    id: true,
                    name: true,
                    profileImage: true,
                },
            },
        },
    });
    return updatedFile;
};
//# sourceMappingURL=fileServices.js.map