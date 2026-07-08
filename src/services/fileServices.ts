import { prisma } from "../utils/prisma.js";
import { authErrors, resourceErrors, validationErrors } from "../utils/ERROR_HANDLING_GUIDE.js";
import logger from "../utils/logger.js";
import { config } from "../config/env.config.js";

// Helper functions to trigger FastAPI AI Service operations
const triggerAiIngestion = async (file: any) => {
    try {
        const response = await fetch(`${config.aiService.url}/api/v1/files/ingest`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                file_id: file.id,
                team_id: file.teamId,
                owner_id: file.ownerId,
                url: file.url,
                file_type: file.type,
            }),
        });
        if (!response.ok) {
            logger.error(`AI Service Ingestion request failed for file ${file.id}: ${response.statusText}`);
        } else {
            logger.info(`AI Service Ingestion successfully queued for file ${file.id}`);
        }
    } catch (err: any) {
        logger.error(`Failed to connect to AI Service for ingestion of file ${file.id}: ${err.message}`);
    }
};

const triggerAiDeletion = async (fileId: string) => {
    try {
        const response = await fetch(`${config.aiService.url}/api/v1/files/${fileId}`, {
            method: "DELETE",
        });
        if (!response.ok) {
            logger.error(`AI Service Deletion request failed for file ${fileId}: ${response.statusText}`);
        } else {
            logger.info(`AI Service Deletion successfully executed for file ${fileId}`);
        }
    } catch (err: any) {
        logger.error(`Failed to connect to AI Service for deletion of file ${fileId}: ${err.message}`);
    }
};

const verifyMembership = async (userId: string, teamId: string) => {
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

export const getFilesService = async (teamId: string, userId: string) => {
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

export const uploadFileService = async (
    teamId: string,
    userId: string,
    data: { name: string; type: string; size: number; url: string }
) => {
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

export const deleteFileService = async (teamId: string, fileId: string, userId: string) => {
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

    // If it was indexed in the AI knowledge base, trigger vector cleanup
    if (file.addedToKnowledgeBase) {
        triggerAiDeletion(fileId).catch((err) =>
            logger.error(`Async error triggering AI Deletion on file delete: ${err.message}`)
        );
    }

    return fileId;
};

export const toggleKnowledgeBaseService = async (teamId: string, fileId: string, userId: string) => {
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

    // Trigger AI background job based on the new knowledge base state
    if (updatedFile.addedToKnowledgeBase) {
        triggerAiIngestion(updatedFile).catch((err) =>
            logger.error(`Async error triggering AI Ingestion: ${err.message}`)
        );
    } else {
        triggerAiDeletion(fileId).catch((err) =>
            logger.error(`Async error triggering AI Deletion: ${err.message}`)
        );
    }

    return updatedFile;
};
