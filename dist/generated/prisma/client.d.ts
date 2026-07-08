import * as runtime from "@prisma/client/runtime/client";
import * as $Class from "./internal/class.js";
import * as Prisma from "./internal/prismaNamespace.js";
export * as $Enums from './enums.js';
export * from "./enums.js";
/**
 * ## Prisma Client
 *
 * Type-safe database client for TypeScript
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Users
 * const users = await prisma.user.findMany()
 * ```
 *
 * Read more in our [docs](https://pris.ly/d/client).
 */
export declare const PrismaClient: $Class.PrismaClientConstructor;
export type PrismaClient<LogOpts extends Prisma.LogLevel = never, OmitOpts extends Prisma.PrismaClientOptions["omit"] = Prisma.PrismaClientOptions["omit"], ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = $Class.PrismaClient<LogOpts, OmitOpts, ExtArgs>;
export { Prisma };
/**
 * Model User
 *
 */
export type User = Prisma.UserModel;
/**
 * Model RefreshToken
 *
 */
export type RefreshToken = Prisma.RefreshTokenModel;
/**
 * Model Team
 *
 */
export type Team = Prisma.TeamModel;
/**
 * Model TeamMember
 *
 */
export type TeamMember = Prisma.TeamMemberModel;
/**
 * Model Channel
 *
 */
export type Channel = Prisma.ChannelModel;
/**
 * Model Message
 *
 */
export type Message = Prisma.MessageModel;
/**
 * Model Reaction
 *
 */
export type Reaction = Prisma.ReactionModel;
/**
 * Model MessageRead
 *
 */
export type MessageRead = Prisma.MessageReadModel;
/**
 * Model Task
 *
 */
export type Task = Prisma.TaskModel;
/**
 * Model Meeting
 *
 */
export type Meeting = Prisma.MeetingModel;
/**
 * Model MeetingParticipant
 *
 */
export type MeetingParticipant = Prisma.MeetingParticipantModel;
/**
 * Model Note
 *
 */
export type Note = Prisma.NoteModel;
/**
 * Model Notification
 *
 */
export type Notification = Prisma.NotificationModel;
/**
 * Model Invite
 *
 */
export type Invite = Prisma.InviteModel;
/**
 * Model PasswordResetToken
 *
 */
export type PasswordResetToken = Prisma.PasswordResetTokenModel;
/**
 * Model TeamFile
 *
 */
export type TeamFile = Prisma.TeamFileModel;
//# sourceMappingURL=client.d.ts.map