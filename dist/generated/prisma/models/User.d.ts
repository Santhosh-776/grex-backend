import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model User
 *
 */
export type UserModel = runtime.Types.Result.DefaultSelection<Prisma.$UserPayload>;
export type AggregateUser = {
    _count: UserCountAggregateOutputType | null;
    _min: UserMinAggregateOutputType | null;
    _max: UserMaxAggregateOutputType | null;
};
export type UserMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    email: string | null;
    profileImage: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    hashedPassword: string | null;
};
export type UserMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    email: string | null;
    profileImage: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    hashedPassword: string | null;
};
export type UserCountAggregateOutputType = {
    id: number;
    name: number;
    email: number;
    profileImage: number;
    createdAt: number;
    updatedAt: number;
    hashedPassword: number;
    _all: number;
};
export type UserMinAggregateInputType = {
    id?: true;
    name?: true;
    email?: true;
    profileImage?: true;
    createdAt?: true;
    updatedAt?: true;
    hashedPassword?: true;
};
export type UserMaxAggregateInputType = {
    id?: true;
    name?: true;
    email?: true;
    profileImage?: true;
    createdAt?: true;
    updatedAt?: true;
    hashedPassword?: true;
};
export type UserCountAggregateInputType = {
    id?: true;
    name?: true;
    email?: true;
    profileImage?: true;
    createdAt?: true;
    updatedAt?: true;
    hashedPassword?: true;
    _all?: true;
};
export type UserAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which User to aggregate.
     */
    where?: Prisma.UserWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Users to fetch.
     */
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.UserWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Users from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Users.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Users
    **/
    _count?: true | UserCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: UserMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: UserMaxAggregateInputType;
};
export type GetUserAggregateType<T extends UserAggregateArgs> = {
    [P in keyof T & keyof AggregateUser]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateUser[P]> : Prisma.GetScalarType<T[P], AggregateUser[P]>;
};
export type UserGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithAggregationInput | Prisma.UserOrderByWithAggregationInput[];
    by: Prisma.UserScalarFieldEnum[] | Prisma.UserScalarFieldEnum;
    having?: Prisma.UserScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: UserCountAggregateInputType | true;
    _min?: UserMinAggregateInputType;
    _max?: UserMaxAggregateInputType;
};
export type UserGroupByOutputType = {
    id: string;
    name: string;
    email: string;
    profileImage: string | null;
    createdAt: Date;
    updatedAt: Date;
    hashedPassword: string | null;
    _count: UserCountAggregateOutputType | null;
    _min: UserMinAggregateOutputType | null;
    _max: UserMaxAggregateOutputType | null;
};
type GetUserGroupByPayload<T extends UserGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<UserGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof UserGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], UserGroupByOutputType[P]> : Prisma.GetScalarType<T[P], UserGroupByOutputType[P]>;
}>>;
export type UserWhereInput = {
    AND?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    OR?: Prisma.UserWhereInput[];
    NOT?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    id?: Prisma.StringFilter<"User"> | string;
    name?: Prisma.StringFilter<"User"> | string;
    email?: Prisma.StringFilter<"User"> | string;
    profileImage?: Prisma.StringNullableFilter<"User"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    hashedPassword?: Prisma.StringNullableFilter<"User"> | string | null;
    teams?: Prisma.TeamMemberListRelationFilter;
    createdTeams?: Prisma.TeamListRelationFilter;
    tasks?: Prisma.TaskListRelationFilter;
    notes?: Prisma.NoteListRelationFilter;
    notifications?: Prisma.NotificationListRelationFilter;
    messages?: Prisma.MessageListRelationFilter;
    reactions?: Prisma.ReactionListRelationFilter;
    messageReads?: Prisma.MessageReadListRelationFilter;
    meetings?: Prisma.MeetingListRelationFilter;
    attendances?: Prisma.MeetingParticipantListRelationFilter;
    refreshTokens?: Prisma.RefreshTokenListRelationFilter;
    files?: Prisma.TeamFileListRelationFilter;
};
export type UserOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    profileImage?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    hashedPassword?: Prisma.SortOrderInput | Prisma.SortOrder;
    teams?: Prisma.TeamMemberOrderByRelationAggregateInput;
    createdTeams?: Prisma.TeamOrderByRelationAggregateInput;
    tasks?: Prisma.TaskOrderByRelationAggregateInput;
    notes?: Prisma.NoteOrderByRelationAggregateInput;
    notifications?: Prisma.NotificationOrderByRelationAggregateInput;
    messages?: Prisma.MessageOrderByRelationAggregateInput;
    reactions?: Prisma.ReactionOrderByRelationAggregateInput;
    messageReads?: Prisma.MessageReadOrderByRelationAggregateInput;
    meetings?: Prisma.MeetingOrderByRelationAggregateInput;
    attendances?: Prisma.MeetingParticipantOrderByRelationAggregateInput;
    refreshTokens?: Prisma.RefreshTokenOrderByRelationAggregateInput;
    files?: Prisma.TeamFileOrderByRelationAggregateInput;
};
export type UserWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    email?: string;
    AND?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    OR?: Prisma.UserWhereInput[];
    NOT?: Prisma.UserWhereInput | Prisma.UserWhereInput[];
    name?: Prisma.StringFilter<"User"> | string;
    profileImage?: Prisma.StringNullableFilter<"User"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"User"> | Date | string;
    hashedPassword?: Prisma.StringNullableFilter<"User"> | string | null;
    teams?: Prisma.TeamMemberListRelationFilter;
    createdTeams?: Prisma.TeamListRelationFilter;
    tasks?: Prisma.TaskListRelationFilter;
    notes?: Prisma.NoteListRelationFilter;
    notifications?: Prisma.NotificationListRelationFilter;
    messages?: Prisma.MessageListRelationFilter;
    reactions?: Prisma.ReactionListRelationFilter;
    messageReads?: Prisma.MessageReadListRelationFilter;
    meetings?: Prisma.MeetingListRelationFilter;
    attendances?: Prisma.MeetingParticipantListRelationFilter;
    refreshTokens?: Prisma.RefreshTokenListRelationFilter;
    files?: Prisma.TeamFileListRelationFilter;
}, "id" | "email">;
export type UserOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    profileImage?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    hashedPassword?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.UserCountOrderByAggregateInput;
    _max?: Prisma.UserMaxOrderByAggregateInput;
    _min?: Prisma.UserMinOrderByAggregateInput;
};
export type UserScalarWhereWithAggregatesInput = {
    AND?: Prisma.UserScalarWhereWithAggregatesInput | Prisma.UserScalarWhereWithAggregatesInput[];
    OR?: Prisma.UserScalarWhereWithAggregatesInput[];
    NOT?: Prisma.UserScalarWhereWithAggregatesInput | Prisma.UserScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"User"> | string;
    name?: Prisma.StringWithAggregatesFilter<"User"> | string;
    email?: Prisma.StringWithAggregatesFilter<"User"> | string;
    profileImage?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"User"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"User"> | Date | string;
    hashedPassword?: Prisma.StringNullableWithAggregatesFilter<"User"> | string | null;
};
export type UserCreateInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    teams?: Prisma.TeamMemberCreateNestedManyWithoutUserInput;
    createdTeams?: Prisma.TeamCreateNestedManyWithoutCreatedByInput;
    tasks?: Prisma.TaskCreateNestedManyWithoutAssignedToInput;
    notes?: Prisma.NoteCreateNestedManyWithoutCreatedByInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    messages?: Prisma.MessageCreateNestedManyWithoutSenderInput;
    reactions?: Prisma.ReactionCreateNestedManyWithoutUserInput;
    messageReads?: Prisma.MessageReadCreateNestedManyWithoutUserInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutCreatedByInput;
    attendances?: Prisma.MeetingParticipantCreateNestedManyWithoutUserInput;
    refreshTokens?: Prisma.RefreshTokenCreateNestedManyWithoutUserInput;
    files?: Prisma.TeamFileCreateNestedManyWithoutOwnerInput;
};
export type UserUncheckedCreateInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    teams?: Prisma.TeamMemberUncheckedCreateNestedManyWithoutUserInput;
    createdTeams?: Prisma.TeamUncheckedCreateNestedManyWithoutCreatedByInput;
    tasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAssignedToInput;
    notes?: Prisma.NoteUncheckedCreateNestedManyWithoutCreatedByInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutSenderInput;
    reactions?: Prisma.ReactionUncheckedCreateNestedManyWithoutUserInput;
    messageReads?: Prisma.MessageReadUncheckedCreateNestedManyWithoutUserInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutCreatedByInput;
    attendances?: Prisma.MeetingParticipantUncheckedCreateNestedManyWithoutUserInput;
    refreshTokens?: Prisma.RefreshTokenUncheckedCreateNestedManyWithoutUserInput;
    files?: Prisma.TeamFileUncheckedCreateNestedManyWithoutOwnerInput;
};
export type UserUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teams?: Prisma.TeamMemberUpdateManyWithoutUserNestedInput;
    createdTeams?: Prisma.TeamUpdateManyWithoutCreatedByNestedInput;
    tasks?: Prisma.TaskUpdateManyWithoutAssignedToNestedInput;
    notes?: Prisma.NoteUpdateManyWithoutCreatedByNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    messages?: Prisma.MessageUpdateManyWithoutSenderNestedInput;
    reactions?: Prisma.ReactionUpdateManyWithoutUserNestedInput;
    messageReads?: Prisma.MessageReadUpdateManyWithoutUserNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutCreatedByNestedInput;
    attendances?: Prisma.MeetingParticipantUpdateManyWithoutUserNestedInput;
    refreshTokens?: Prisma.RefreshTokenUpdateManyWithoutUserNestedInput;
    files?: Prisma.TeamFileUpdateManyWithoutOwnerNestedInput;
};
export type UserUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teams?: Prisma.TeamMemberUncheckedUpdateManyWithoutUserNestedInput;
    createdTeams?: Prisma.TeamUncheckedUpdateManyWithoutCreatedByNestedInput;
    tasks?: Prisma.TaskUncheckedUpdateManyWithoutAssignedToNestedInput;
    notes?: Prisma.NoteUncheckedUpdateManyWithoutCreatedByNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutSenderNestedInput;
    reactions?: Prisma.ReactionUncheckedUpdateManyWithoutUserNestedInput;
    messageReads?: Prisma.MessageReadUncheckedUpdateManyWithoutUserNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutCreatedByNestedInput;
    attendances?: Prisma.MeetingParticipantUncheckedUpdateManyWithoutUserNestedInput;
    refreshTokens?: Prisma.RefreshTokenUncheckedUpdateManyWithoutUserNestedInput;
    files?: Prisma.TeamFileUncheckedUpdateManyWithoutOwnerNestedInput;
};
export type UserCreateManyInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
};
export type UserUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type UserUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type UserCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    profileImage?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    hashedPassword?: Prisma.SortOrder;
};
export type UserMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    profileImage?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    hashedPassword?: Prisma.SortOrder;
};
export type UserMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    email?: Prisma.SortOrder;
    profileImage?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    hashedPassword?: Prisma.SortOrder;
};
export type UserScalarRelationFilter = {
    is?: Prisma.UserWhereInput;
    isNot?: Prisma.UserWhereInput;
};
export type UserNullableScalarRelationFilter = {
    is?: Prisma.UserWhereInput | null;
    isNot?: Prisma.UserWhereInput | null;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type UserCreateNestedOneWithoutRefreshTokensInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutRefreshTokensInput, Prisma.UserUncheckedCreateWithoutRefreshTokensInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutRefreshTokensInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutRefreshTokensNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutRefreshTokensInput, Prisma.UserUncheckedCreateWithoutRefreshTokensInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutRefreshTokensInput;
    upsert?: Prisma.UserUpsertWithoutRefreshTokensInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutRefreshTokensInput, Prisma.UserUpdateWithoutRefreshTokensInput>, Prisma.UserUncheckedUpdateWithoutRefreshTokensInput>;
};
export type UserCreateNestedOneWithoutCreatedTeamsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutCreatedTeamsInput, Prisma.UserUncheckedCreateWithoutCreatedTeamsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutCreatedTeamsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutCreatedTeamsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutCreatedTeamsInput, Prisma.UserUncheckedCreateWithoutCreatedTeamsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutCreatedTeamsInput;
    upsert?: Prisma.UserUpsertWithoutCreatedTeamsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutCreatedTeamsInput, Prisma.UserUpdateWithoutCreatedTeamsInput>, Prisma.UserUncheckedUpdateWithoutCreatedTeamsInput>;
};
export type UserCreateNestedOneWithoutTeamsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutTeamsInput, Prisma.UserUncheckedCreateWithoutTeamsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutTeamsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutTeamsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutTeamsInput, Prisma.UserUncheckedCreateWithoutTeamsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutTeamsInput;
    upsert?: Prisma.UserUpsertWithoutTeamsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutTeamsInput, Prisma.UserUpdateWithoutTeamsInput>, Prisma.UserUncheckedUpdateWithoutTeamsInput>;
};
export type UserCreateNestedOneWithoutMessagesInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutMessagesInput, Prisma.UserUncheckedCreateWithoutMessagesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutMessagesInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneWithoutMessagesNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutMessagesInput, Prisma.UserUncheckedCreateWithoutMessagesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutMessagesInput;
    upsert?: Prisma.UserUpsertWithoutMessagesInput;
    disconnect?: Prisma.UserWhereInput | boolean;
    delete?: Prisma.UserWhereInput | boolean;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutMessagesInput, Prisma.UserUpdateWithoutMessagesInput>, Prisma.UserUncheckedUpdateWithoutMessagesInput>;
};
export type UserCreateNestedOneWithoutReactionsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutReactionsInput, Prisma.UserUncheckedCreateWithoutReactionsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutReactionsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutReactionsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutReactionsInput, Prisma.UserUncheckedCreateWithoutReactionsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutReactionsInput;
    upsert?: Prisma.UserUpsertWithoutReactionsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutReactionsInput, Prisma.UserUpdateWithoutReactionsInput>, Prisma.UserUncheckedUpdateWithoutReactionsInput>;
};
export type UserCreateNestedOneWithoutMessageReadsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutMessageReadsInput, Prisma.UserUncheckedCreateWithoutMessageReadsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutMessageReadsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutMessageReadsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutMessageReadsInput, Prisma.UserUncheckedCreateWithoutMessageReadsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutMessageReadsInput;
    upsert?: Prisma.UserUpsertWithoutMessageReadsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutMessageReadsInput, Prisma.UserUpdateWithoutMessageReadsInput>, Prisma.UserUncheckedUpdateWithoutMessageReadsInput>;
};
export type UserCreateNestedOneWithoutTasksInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutTasksInput, Prisma.UserUncheckedCreateWithoutTasksInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutTasksInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutTasksNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutTasksInput, Prisma.UserUncheckedCreateWithoutTasksInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutTasksInput;
    upsert?: Prisma.UserUpsertWithoutTasksInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutTasksInput, Prisma.UserUpdateWithoutTasksInput>, Prisma.UserUncheckedUpdateWithoutTasksInput>;
};
export type UserCreateNestedOneWithoutMeetingsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutMeetingsInput, Prisma.UserUncheckedCreateWithoutMeetingsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutMeetingsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutMeetingsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutMeetingsInput, Prisma.UserUncheckedCreateWithoutMeetingsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutMeetingsInput;
    upsert?: Prisma.UserUpsertWithoutMeetingsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutMeetingsInput, Prisma.UserUpdateWithoutMeetingsInput>, Prisma.UserUncheckedUpdateWithoutMeetingsInput>;
};
export type UserCreateNestedOneWithoutAttendancesInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAttendancesInput, Prisma.UserUncheckedCreateWithoutAttendancesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAttendancesInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutAttendancesNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutAttendancesInput, Prisma.UserUncheckedCreateWithoutAttendancesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutAttendancesInput;
    upsert?: Prisma.UserUpsertWithoutAttendancesInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutAttendancesInput, Prisma.UserUpdateWithoutAttendancesInput>, Prisma.UserUncheckedUpdateWithoutAttendancesInput>;
};
export type UserCreateNestedOneWithoutNotesInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutNotesInput, Prisma.UserUncheckedCreateWithoutNotesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutNotesInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutNotesNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutNotesInput, Prisma.UserUncheckedCreateWithoutNotesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutNotesInput;
    upsert?: Prisma.UserUpsertWithoutNotesInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutNotesInput, Prisma.UserUpdateWithoutNotesInput>, Prisma.UserUncheckedUpdateWithoutNotesInput>;
};
export type UserCreateNestedOneWithoutNotificationsInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutNotificationsInput, Prisma.UserUncheckedCreateWithoutNotificationsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutNotificationsInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutNotificationsNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutNotificationsInput, Prisma.UserUncheckedCreateWithoutNotificationsInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutNotificationsInput;
    upsert?: Prisma.UserUpsertWithoutNotificationsInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutNotificationsInput, Prisma.UserUpdateWithoutNotificationsInput>, Prisma.UserUncheckedUpdateWithoutNotificationsInput>;
};
export type UserCreateNestedOneWithoutFilesInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutFilesInput, Prisma.UserUncheckedCreateWithoutFilesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutFilesInput;
    connect?: Prisma.UserWhereUniqueInput;
};
export type UserUpdateOneRequiredWithoutFilesNestedInput = {
    create?: Prisma.XOR<Prisma.UserCreateWithoutFilesInput, Prisma.UserUncheckedCreateWithoutFilesInput>;
    connectOrCreate?: Prisma.UserCreateOrConnectWithoutFilesInput;
    upsert?: Prisma.UserUpsertWithoutFilesInput;
    connect?: Prisma.UserWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.UserUpdateToOneWithWhereWithoutFilesInput, Prisma.UserUpdateWithoutFilesInput>, Prisma.UserUncheckedUpdateWithoutFilesInput>;
};
export type UserCreateWithoutRefreshTokensInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    teams?: Prisma.TeamMemberCreateNestedManyWithoutUserInput;
    createdTeams?: Prisma.TeamCreateNestedManyWithoutCreatedByInput;
    tasks?: Prisma.TaskCreateNestedManyWithoutAssignedToInput;
    notes?: Prisma.NoteCreateNestedManyWithoutCreatedByInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    messages?: Prisma.MessageCreateNestedManyWithoutSenderInput;
    reactions?: Prisma.ReactionCreateNestedManyWithoutUserInput;
    messageReads?: Prisma.MessageReadCreateNestedManyWithoutUserInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutCreatedByInput;
    attendances?: Prisma.MeetingParticipantCreateNestedManyWithoutUserInput;
    files?: Prisma.TeamFileCreateNestedManyWithoutOwnerInput;
};
export type UserUncheckedCreateWithoutRefreshTokensInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    teams?: Prisma.TeamMemberUncheckedCreateNestedManyWithoutUserInput;
    createdTeams?: Prisma.TeamUncheckedCreateNestedManyWithoutCreatedByInput;
    tasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAssignedToInput;
    notes?: Prisma.NoteUncheckedCreateNestedManyWithoutCreatedByInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutSenderInput;
    reactions?: Prisma.ReactionUncheckedCreateNestedManyWithoutUserInput;
    messageReads?: Prisma.MessageReadUncheckedCreateNestedManyWithoutUserInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutCreatedByInput;
    attendances?: Prisma.MeetingParticipantUncheckedCreateNestedManyWithoutUserInput;
    files?: Prisma.TeamFileUncheckedCreateNestedManyWithoutOwnerInput;
};
export type UserCreateOrConnectWithoutRefreshTokensInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutRefreshTokensInput, Prisma.UserUncheckedCreateWithoutRefreshTokensInput>;
};
export type UserUpsertWithoutRefreshTokensInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutRefreshTokensInput, Prisma.UserUncheckedUpdateWithoutRefreshTokensInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutRefreshTokensInput, Prisma.UserUncheckedCreateWithoutRefreshTokensInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutRefreshTokensInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutRefreshTokensInput, Prisma.UserUncheckedUpdateWithoutRefreshTokensInput>;
};
export type UserUpdateWithoutRefreshTokensInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teams?: Prisma.TeamMemberUpdateManyWithoutUserNestedInput;
    createdTeams?: Prisma.TeamUpdateManyWithoutCreatedByNestedInput;
    tasks?: Prisma.TaskUpdateManyWithoutAssignedToNestedInput;
    notes?: Prisma.NoteUpdateManyWithoutCreatedByNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    messages?: Prisma.MessageUpdateManyWithoutSenderNestedInput;
    reactions?: Prisma.ReactionUpdateManyWithoutUserNestedInput;
    messageReads?: Prisma.MessageReadUpdateManyWithoutUserNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutCreatedByNestedInput;
    attendances?: Prisma.MeetingParticipantUpdateManyWithoutUserNestedInput;
    files?: Prisma.TeamFileUpdateManyWithoutOwnerNestedInput;
};
export type UserUncheckedUpdateWithoutRefreshTokensInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teams?: Prisma.TeamMemberUncheckedUpdateManyWithoutUserNestedInput;
    createdTeams?: Prisma.TeamUncheckedUpdateManyWithoutCreatedByNestedInput;
    tasks?: Prisma.TaskUncheckedUpdateManyWithoutAssignedToNestedInput;
    notes?: Prisma.NoteUncheckedUpdateManyWithoutCreatedByNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutSenderNestedInput;
    reactions?: Prisma.ReactionUncheckedUpdateManyWithoutUserNestedInput;
    messageReads?: Prisma.MessageReadUncheckedUpdateManyWithoutUserNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutCreatedByNestedInput;
    attendances?: Prisma.MeetingParticipantUncheckedUpdateManyWithoutUserNestedInput;
    files?: Prisma.TeamFileUncheckedUpdateManyWithoutOwnerNestedInput;
};
export type UserCreateWithoutCreatedTeamsInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    teams?: Prisma.TeamMemberCreateNestedManyWithoutUserInput;
    tasks?: Prisma.TaskCreateNestedManyWithoutAssignedToInput;
    notes?: Prisma.NoteCreateNestedManyWithoutCreatedByInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    messages?: Prisma.MessageCreateNestedManyWithoutSenderInput;
    reactions?: Prisma.ReactionCreateNestedManyWithoutUserInput;
    messageReads?: Prisma.MessageReadCreateNestedManyWithoutUserInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutCreatedByInput;
    attendances?: Prisma.MeetingParticipantCreateNestedManyWithoutUserInput;
    refreshTokens?: Prisma.RefreshTokenCreateNestedManyWithoutUserInput;
    files?: Prisma.TeamFileCreateNestedManyWithoutOwnerInput;
};
export type UserUncheckedCreateWithoutCreatedTeamsInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    teams?: Prisma.TeamMemberUncheckedCreateNestedManyWithoutUserInput;
    tasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAssignedToInput;
    notes?: Prisma.NoteUncheckedCreateNestedManyWithoutCreatedByInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutSenderInput;
    reactions?: Prisma.ReactionUncheckedCreateNestedManyWithoutUserInput;
    messageReads?: Prisma.MessageReadUncheckedCreateNestedManyWithoutUserInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutCreatedByInput;
    attendances?: Prisma.MeetingParticipantUncheckedCreateNestedManyWithoutUserInput;
    refreshTokens?: Prisma.RefreshTokenUncheckedCreateNestedManyWithoutUserInput;
    files?: Prisma.TeamFileUncheckedCreateNestedManyWithoutOwnerInput;
};
export type UserCreateOrConnectWithoutCreatedTeamsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutCreatedTeamsInput, Prisma.UserUncheckedCreateWithoutCreatedTeamsInput>;
};
export type UserUpsertWithoutCreatedTeamsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutCreatedTeamsInput, Prisma.UserUncheckedUpdateWithoutCreatedTeamsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutCreatedTeamsInput, Prisma.UserUncheckedCreateWithoutCreatedTeamsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutCreatedTeamsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutCreatedTeamsInput, Prisma.UserUncheckedUpdateWithoutCreatedTeamsInput>;
};
export type UserUpdateWithoutCreatedTeamsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teams?: Prisma.TeamMemberUpdateManyWithoutUserNestedInput;
    tasks?: Prisma.TaskUpdateManyWithoutAssignedToNestedInput;
    notes?: Prisma.NoteUpdateManyWithoutCreatedByNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    messages?: Prisma.MessageUpdateManyWithoutSenderNestedInput;
    reactions?: Prisma.ReactionUpdateManyWithoutUserNestedInput;
    messageReads?: Prisma.MessageReadUpdateManyWithoutUserNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutCreatedByNestedInput;
    attendances?: Prisma.MeetingParticipantUpdateManyWithoutUserNestedInput;
    refreshTokens?: Prisma.RefreshTokenUpdateManyWithoutUserNestedInput;
    files?: Prisma.TeamFileUpdateManyWithoutOwnerNestedInput;
};
export type UserUncheckedUpdateWithoutCreatedTeamsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teams?: Prisma.TeamMemberUncheckedUpdateManyWithoutUserNestedInput;
    tasks?: Prisma.TaskUncheckedUpdateManyWithoutAssignedToNestedInput;
    notes?: Prisma.NoteUncheckedUpdateManyWithoutCreatedByNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutSenderNestedInput;
    reactions?: Prisma.ReactionUncheckedUpdateManyWithoutUserNestedInput;
    messageReads?: Prisma.MessageReadUncheckedUpdateManyWithoutUserNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutCreatedByNestedInput;
    attendances?: Prisma.MeetingParticipantUncheckedUpdateManyWithoutUserNestedInput;
    refreshTokens?: Prisma.RefreshTokenUncheckedUpdateManyWithoutUserNestedInput;
    files?: Prisma.TeamFileUncheckedUpdateManyWithoutOwnerNestedInput;
};
export type UserCreateWithoutTeamsInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    createdTeams?: Prisma.TeamCreateNestedManyWithoutCreatedByInput;
    tasks?: Prisma.TaskCreateNestedManyWithoutAssignedToInput;
    notes?: Prisma.NoteCreateNestedManyWithoutCreatedByInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    messages?: Prisma.MessageCreateNestedManyWithoutSenderInput;
    reactions?: Prisma.ReactionCreateNestedManyWithoutUserInput;
    messageReads?: Prisma.MessageReadCreateNestedManyWithoutUserInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutCreatedByInput;
    attendances?: Prisma.MeetingParticipantCreateNestedManyWithoutUserInput;
    refreshTokens?: Prisma.RefreshTokenCreateNestedManyWithoutUserInput;
    files?: Prisma.TeamFileCreateNestedManyWithoutOwnerInput;
};
export type UserUncheckedCreateWithoutTeamsInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    createdTeams?: Prisma.TeamUncheckedCreateNestedManyWithoutCreatedByInput;
    tasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAssignedToInput;
    notes?: Prisma.NoteUncheckedCreateNestedManyWithoutCreatedByInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutSenderInput;
    reactions?: Prisma.ReactionUncheckedCreateNestedManyWithoutUserInput;
    messageReads?: Prisma.MessageReadUncheckedCreateNestedManyWithoutUserInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutCreatedByInput;
    attendances?: Prisma.MeetingParticipantUncheckedCreateNestedManyWithoutUserInput;
    refreshTokens?: Prisma.RefreshTokenUncheckedCreateNestedManyWithoutUserInput;
    files?: Prisma.TeamFileUncheckedCreateNestedManyWithoutOwnerInput;
};
export type UserCreateOrConnectWithoutTeamsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutTeamsInput, Prisma.UserUncheckedCreateWithoutTeamsInput>;
};
export type UserUpsertWithoutTeamsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutTeamsInput, Prisma.UserUncheckedUpdateWithoutTeamsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutTeamsInput, Prisma.UserUncheckedCreateWithoutTeamsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutTeamsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutTeamsInput, Prisma.UserUncheckedUpdateWithoutTeamsInput>;
};
export type UserUpdateWithoutTeamsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdTeams?: Prisma.TeamUpdateManyWithoutCreatedByNestedInput;
    tasks?: Prisma.TaskUpdateManyWithoutAssignedToNestedInput;
    notes?: Prisma.NoteUpdateManyWithoutCreatedByNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    messages?: Prisma.MessageUpdateManyWithoutSenderNestedInput;
    reactions?: Prisma.ReactionUpdateManyWithoutUserNestedInput;
    messageReads?: Prisma.MessageReadUpdateManyWithoutUserNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutCreatedByNestedInput;
    attendances?: Prisma.MeetingParticipantUpdateManyWithoutUserNestedInput;
    refreshTokens?: Prisma.RefreshTokenUpdateManyWithoutUserNestedInput;
    files?: Prisma.TeamFileUpdateManyWithoutOwnerNestedInput;
};
export type UserUncheckedUpdateWithoutTeamsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdTeams?: Prisma.TeamUncheckedUpdateManyWithoutCreatedByNestedInput;
    tasks?: Prisma.TaskUncheckedUpdateManyWithoutAssignedToNestedInput;
    notes?: Prisma.NoteUncheckedUpdateManyWithoutCreatedByNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutSenderNestedInput;
    reactions?: Prisma.ReactionUncheckedUpdateManyWithoutUserNestedInput;
    messageReads?: Prisma.MessageReadUncheckedUpdateManyWithoutUserNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutCreatedByNestedInput;
    attendances?: Prisma.MeetingParticipantUncheckedUpdateManyWithoutUserNestedInput;
    refreshTokens?: Prisma.RefreshTokenUncheckedUpdateManyWithoutUserNestedInput;
    files?: Prisma.TeamFileUncheckedUpdateManyWithoutOwnerNestedInput;
};
export type UserCreateWithoutMessagesInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    teams?: Prisma.TeamMemberCreateNestedManyWithoutUserInput;
    createdTeams?: Prisma.TeamCreateNestedManyWithoutCreatedByInput;
    tasks?: Prisma.TaskCreateNestedManyWithoutAssignedToInput;
    notes?: Prisma.NoteCreateNestedManyWithoutCreatedByInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    reactions?: Prisma.ReactionCreateNestedManyWithoutUserInput;
    messageReads?: Prisma.MessageReadCreateNestedManyWithoutUserInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutCreatedByInput;
    attendances?: Prisma.MeetingParticipantCreateNestedManyWithoutUserInput;
    refreshTokens?: Prisma.RefreshTokenCreateNestedManyWithoutUserInput;
    files?: Prisma.TeamFileCreateNestedManyWithoutOwnerInput;
};
export type UserUncheckedCreateWithoutMessagesInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    teams?: Prisma.TeamMemberUncheckedCreateNestedManyWithoutUserInput;
    createdTeams?: Prisma.TeamUncheckedCreateNestedManyWithoutCreatedByInput;
    tasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAssignedToInput;
    notes?: Prisma.NoteUncheckedCreateNestedManyWithoutCreatedByInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    reactions?: Prisma.ReactionUncheckedCreateNestedManyWithoutUserInput;
    messageReads?: Prisma.MessageReadUncheckedCreateNestedManyWithoutUserInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutCreatedByInput;
    attendances?: Prisma.MeetingParticipantUncheckedCreateNestedManyWithoutUserInput;
    refreshTokens?: Prisma.RefreshTokenUncheckedCreateNestedManyWithoutUserInput;
    files?: Prisma.TeamFileUncheckedCreateNestedManyWithoutOwnerInput;
};
export type UserCreateOrConnectWithoutMessagesInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutMessagesInput, Prisma.UserUncheckedCreateWithoutMessagesInput>;
};
export type UserUpsertWithoutMessagesInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutMessagesInput, Prisma.UserUncheckedUpdateWithoutMessagesInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutMessagesInput, Prisma.UserUncheckedCreateWithoutMessagesInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutMessagesInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutMessagesInput, Prisma.UserUncheckedUpdateWithoutMessagesInput>;
};
export type UserUpdateWithoutMessagesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teams?: Prisma.TeamMemberUpdateManyWithoutUserNestedInput;
    createdTeams?: Prisma.TeamUpdateManyWithoutCreatedByNestedInput;
    tasks?: Prisma.TaskUpdateManyWithoutAssignedToNestedInput;
    notes?: Prisma.NoteUpdateManyWithoutCreatedByNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    reactions?: Prisma.ReactionUpdateManyWithoutUserNestedInput;
    messageReads?: Prisma.MessageReadUpdateManyWithoutUserNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutCreatedByNestedInput;
    attendances?: Prisma.MeetingParticipantUpdateManyWithoutUserNestedInput;
    refreshTokens?: Prisma.RefreshTokenUpdateManyWithoutUserNestedInput;
    files?: Prisma.TeamFileUpdateManyWithoutOwnerNestedInput;
};
export type UserUncheckedUpdateWithoutMessagesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teams?: Prisma.TeamMemberUncheckedUpdateManyWithoutUserNestedInput;
    createdTeams?: Prisma.TeamUncheckedUpdateManyWithoutCreatedByNestedInput;
    tasks?: Prisma.TaskUncheckedUpdateManyWithoutAssignedToNestedInput;
    notes?: Prisma.NoteUncheckedUpdateManyWithoutCreatedByNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    reactions?: Prisma.ReactionUncheckedUpdateManyWithoutUserNestedInput;
    messageReads?: Prisma.MessageReadUncheckedUpdateManyWithoutUserNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutCreatedByNestedInput;
    attendances?: Prisma.MeetingParticipantUncheckedUpdateManyWithoutUserNestedInput;
    refreshTokens?: Prisma.RefreshTokenUncheckedUpdateManyWithoutUserNestedInput;
    files?: Prisma.TeamFileUncheckedUpdateManyWithoutOwnerNestedInput;
};
export type UserCreateWithoutReactionsInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    teams?: Prisma.TeamMemberCreateNestedManyWithoutUserInput;
    createdTeams?: Prisma.TeamCreateNestedManyWithoutCreatedByInput;
    tasks?: Prisma.TaskCreateNestedManyWithoutAssignedToInput;
    notes?: Prisma.NoteCreateNestedManyWithoutCreatedByInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    messages?: Prisma.MessageCreateNestedManyWithoutSenderInput;
    messageReads?: Prisma.MessageReadCreateNestedManyWithoutUserInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutCreatedByInput;
    attendances?: Prisma.MeetingParticipantCreateNestedManyWithoutUserInput;
    refreshTokens?: Prisma.RefreshTokenCreateNestedManyWithoutUserInput;
    files?: Prisma.TeamFileCreateNestedManyWithoutOwnerInput;
};
export type UserUncheckedCreateWithoutReactionsInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    teams?: Prisma.TeamMemberUncheckedCreateNestedManyWithoutUserInput;
    createdTeams?: Prisma.TeamUncheckedCreateNestedManyWithoutCreatedByInput;
    tasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAssignedToInput;
    notes?: Prisma.NoteUncheckedCreateNestedManyWithoutCreatedByInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutSenderInput;
    messageReads?: Prisma.MessageReadUncheckedCreateNestedManyWithoutUserInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutCreatedByInput;
    attendances?: Prisma.MeetingParticipantUncheckedCreateNestedManyWithoutUserInput;
    refreshTokens?: Prisma.RefreshTokenUncheckedCreateNestedManyWithoutUserInput;
    files?: Prisma.TeamFileUncheckedCreateNestedManyWithoutOwnerInput;
};
export type UserCreateOrConnectWithoutReactionsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutReactionsInput, Prisma.UserUncheckedCreateWithoutReactionsInput>;
};
export type UserUpsertWithoutReactionsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutReactionsInput, Prisma.UserUncheckedUpdateWithoutReactionsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutReactionsInput, Prisma.UserUncheckedCreateWithoutReactionsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutReactionsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutReactionsInput, Prisma.UserUncheckedUpdateWithoutReactionsInput>;
};
export type UserUpdateWithoutReactionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teams?: Prisma.TeamMemberUpdateManyWithoutUserNestedInput;
    createdTeams?: Prisma.TeamUpdateManyWithoutCreatedByNestedInput;
    tasks?: Prisma.TaskUpdateManyWithoutAssignedToNestedInput;
    notes?: Prisma.NoteUpdateManyWithoutCreatedByNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    messages?: Prisma.MessageUpdateManyWithoutSenderNestedInput;
    messageReads?: Prisma.MessageReadUpdateManyWithoutUserNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutCreatedByNestedInput;
    attendances?: Prisma.MeetingParticipantUpdateManyWithoutUserNestedInput;
    refreshTokens?: Prisma.RefreshTokenUpdateManyWithoutUserNestedInput;
    files?: Prisma.TeamFileUpdateManyWithoutOwnerNestedInput;
};
export type UserUncheckedUpdateWithoutReactionsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teams?: Prisma.TeamMemberUncheckedUpdateManyWithoutUserNestedInput;
    createdTeams?: Prisma.TeamUncheckedUpdateManyWithoutCreatedByNestedInput;
    tasks?: Prisma.TaskUncheckedUpdateManyWithoutAssignedToNestedInput;
    notes?: Prisma.NoteUncheckedUpdateManyWithoutCreatedByNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutSenderNestedInput;
    messageReads?: Prisma.MessageReadUncheckedUpdateManyWithoutUserNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutCreatedByNestedInput;
    attendances?: Prisma.MeetingParticipantUncheckedUpdateManyWithoutUserNestedInput;
    refreshTokens?: Prisma.RefreshTokenUncheckedUpdateManyWithoutUserNestedInput;
    files?: Prisma.TeamFileUncheckedUpdateManyWithoutOwnerNestedInput;
};
export type UserCreateWithoutMessageReadsInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    teams?: Prisma.TeamMemberCreateNestedManyWithoutUserInput;
    createdTeams?: Prisma.TeamCreateNestedManyWithoutCreatedByInput;
    tasks?: Prisma.TaskCreateNestedManyWithoutAssignedToInput;
    notes?: Prisma.NoteCreateNestedManyWithoutCreatedByInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    messages?: Prisma.MessageCreateNestedManyWithoutSenderInput;
    reactions?: Prisma.ReactionCreateNestedManyWithoutUserInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutCreatedByInput;
    attendances?: Prisma.MeetingParticipantCreateNestedManyWithoutUserInput;
    refreshTokens?: Prisma.RefreshTokenCreateNestedManyWithoutUserInput;
    files?: Prisma.TeamFileCreateNestedManyWithoutOwnerInput;
};
export type UserUncheckedCreateWithoutMessageReadsInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    teams?: Prisma.TeamMemberUncheckedCreateNestedManyWithoutUserInput;
    createdTeams?: Prisma.TeamUncheckedCreateNestedManyWithoutCreatedByInput;
    tasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAssignedToInput;
    notes?: Prisma.NoteUncheckedCreateNestedManyWithoutCreatedByInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutSenderInput;
    reactions?: Prisma.ReactionUncheckedCreateNestedManyWithoutUserInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutCreatedByInput;
    attendances?: Prisma.MeetingParticipantUncheckedCreateNestedManyWithoutUserInput;
    refreshTokens?: Prisma.RefreshTokenUncheckedCreateNestedManyWithoutUserInput;
    files?: Prisma.TeamFileUncheckedCreateNestedManyWithoutOwnerInput;
};
export type UserCreateOrConnectWithoutMessageReadsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutMessageReadsInput, Prisma.UserUncheckedCreateWithoutMessageReadsInput>;
};
export type UserUpsertWithoutMessageReadsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutMessageReadsInput, Prisma.UserUncheckedUpdateWithoutMessageReadsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutMessageReadsInput, Prisma.UserUncheckedCreateWithoutMessageReadsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutMessageReadsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutMessageReadsInput, Prisma.UserUncheckedUpdateWithoutMessageReadsInput>;
};
export type UserUpdateWithoutMessageReadsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teams?: Prisma.TeamMemberUpdateManyWithoutUserNestedInput;
    createdTeams?: Prisma.TeamUpdateManyWithoutCreatedByNestedInput;
    tasks?: Prisma.TaskUpdateManyWithoutAssignedToNestedInput;
    notes?: Prisma.NoteUpdateManyWithoutCreatedByNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    messages?: Prisma.MessageUpdateManyWithoutSenderNestedInput;
    reactions?: Prisma.ReactionUpdateManyWithoutUserNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutCreatedByNestedInput;
    attendances?: Prisma.MeetingParticipantUpdateManyWithoutUserNestedInput;
    refreshTokens?: Prisma.RefreshTokenUpdateManyWithoutUserNestedInput;
    files?: Prisma.TeamFileUpdateManyWithoutOwnerNestedInput;
};
export type UserUncheckedUpdateWithoutMessageReadsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teams?: Prisma.TeamMemberUncheckedUpdateManyWithoutUserNestedInput;
    createdTeams?: Prisma.TeamUncheckedUpdateManyWithoutCreatedByNestedInput;
    tasks?: Prisma.TaskUncheckedUpdateManyWithoutAssignedToNestedInput;
    notes?: Prisma.NoteUncheckedUpdateManyWithoutCreatedByNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutSenderNestedInput;
    reactions?: Prisma.ReactionUncheckedUpdateManyWithoutUserNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutCreatedByNestedInput;
    attendances?: Prisma.MeetingParticipantUncheckedUpdateManyWithoutUserNestedInput;
    refreshTokens?: Prisma.RefreshTokenUncheckedUpdateManyWithoutUserNestedInput;
    files?: Prisma.TeamFileUncheckedUpdateManyWithoutOwnerNestedInput;
};
export type UserCreateWithoutTasksInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    teams?: Prisma.TeamMemberCreateNestedManyWithoutUserInput;
    createdTeams?: Prisma.TeamCreateNestedManyWithoutCreatedByInput;
    notes?: Prisma.NoteCreateNestedManyWithoutCreatedByInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    messages?: Prisma.MessageCreateNestedManyWithoutSenderInput;
    reactions?: Prisma.ReactionCreateNestedManyWithoutUserInput;
    messageReads?: Prisma.MessageReadCreateNestedManyWithoutUserInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutCreatedByInput;
    attendances?: Prisma.MeetingParticipantCreateNestedManyWithoutUserInput;
    refreshTokens?: Prisma.RefreshTokenCreateNestedManyWithoutUserInput;
    files?: Prisma.TeamFileCreateNestedManyWithoutOwnerInput;
};
export type UserUncheckedCreateWithoutTasksInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    teams?: Prisma.TeamMemberUncheckedCreateNestedManyWithoutUserInput;
    createdTeams?: Prisma.TeamUncheckedCreateNestedManyWithoutCreatedByInput;
    notes?: Prisma.NoteUncheckedCreateNestedManyWithoutCreatedByInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutSenderInput;
    reactions?: Prisma.ReactionUncheckedCreateNestedManyWithoutUserInput;
    messageReads?: Prisma.MessageReadUncheckedCreateNestedManyWithoutUserInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutCreatedByInput;
    attendances?: Prisma.MeetingParticipantUncheckedCreateNestedManyWithoutUserInput;
    refreshTokens?: Prisma.RefreshTokenUncheckedCreateNestedManyWithoutUserInput;
    files?: Prisma.TeamFileUncheckedCreateNestedManyWithoutOwnerInput;
};
export type UserCreateOrConnectWithoutTasksInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutTasksInput, Prisma.UserUncheckedCreateWithoutTasksInput>;
};
export type UserUpsertWithoutTasksInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutTasksInput, Prisma.UserUncheckedUpdateWithoutTasksInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutTasksInput, Prisma.UserUncheckedCreateWithoutTasksInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutTasksInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutTasksInput, Prisma.UserUncheckedUpdateWithoutTasksInput>;
};
export type UserUpdateWithoutTasksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teams?: Prisma.TeamMemberUpdateManyWithoutUserNestedInput;
    createdTeams?: Prisma.TeamUpdateManyWithoutCreatedByNestedInput;
    notes?: Prisma.NoteUpdateManyWithoutCreatedByNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    messages?: Prisma.MessageUpdateManyWithoutSenderNestedInput;
    reactions?: Prisma.ReactionUpdateManyWithoutUserNestedInput;
    messageReads?: Prisma.MessageReadUpdateManyWithoutUserNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutCreatedByNestedInput;
    attendances?: Prisma.MeetingParticipantUpdateManyWithoutUserNestedInput;
    refreshTokens?: Prisma.RefreshTokenUpdateManyWithoutUserNestedInput;
    files?: Prisma.TeamFileUpdateManyWithoutOwnerNestedInput;
};
export type UserUncheckedUpdateWithoutTasksInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teams?: Prisma.TeamMemberUncheckedUpdateManyWithoutUserNestedInput;
    createdTeams?: Prisma.TeamUncheckedUpdateManyWithoutCreatedByNestedInput;
    notes?: Prisma.NoteUncheckedUpdateManyWithoutCreatedByNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutSenderNestedInput;
    reactions?: Prisma.ReactionUncheckedUpdateManyWithoutUserNestedInput;
    messageReads?: Prisma.MessageReadUncheckedUpdateManyWithoutUserNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutCreatedByNestedInput;
    attendances?: Prisma.MeetingParticipantUncheckedUpdateManyWithoutUserNestedInput;
    refreshTokens?: Prisma.RefreshTokenUncheckedUpdateManyWithoutUserNestedInput;
    files?: Prisma.TeamFileUncheckedUpdateManyWithoutOwnerNestedInput;
};
export type UserCreateWithoutMeetingsInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    teams?: Prisma.TeamMemberCreateNestedManyWithoutUserInput;
    createdTeams?: Prisma.TeamCreateNestedManyWithoutCreatedByInput;
    tasks?: Prisma.TaskCreateNestedManyWithoutAssignedToInput;
    notes?: Prisma.NoteCreateNestedManyWithoutCreatedByInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    messages?: Prisma.MessageCreateNestedManyWithoutSenderInput;
    reactions?: Prisma.ReactionCreateNestedManyWithoutUserInput;
    messageReads?: Prisma.MessageReadCreateNestedManyWithoutUserInput;
    attendances?: Prisma.MeetingParticipantCreateNestedManyWithoutUserInput;
    refreshTokens?: Prisma.RefreshTokenCreateNestedManyWithoutUserInput;
    files?: Prisma.TeamFileCreateNestedManyWithoutOwnerInput;
};
export type UserUncheckedCreateWithoutMeetingsInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    teams?: Prisma.TeamMemberUncheckedCreateNestedManyWithoutUserInput;
    createdTeams?: Prisma.TeamUncheckedCreateNestedManyWithoutCreatedByInput;
    tasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAssignedToInput;
    notes?: Prisma.NoteUncheckedCreateNestedManyWithoutCreatedByInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutSenderInput;
    reactions?: Prisma.ReactionUncheckedCreateNestedManyWithoutUserInput;
    messageReads?: Prisma.MessageReadUncheckedCreateNestedManyWithoutUserInput;
    attendances?: Prisma.MeetingParticipantUncheckedCreateNestedManyWithoutUserInput;
    refreshTokens?: Prisma.RefreshTokenUncheckedCreateNestedManyWithoutUserInput;
    files?: Prisma.TeamFileUncheckedCreateNestedManyWithoutOwnerInput;
};
export type UserCreateOrConnectWithoutMeetingsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutMeetingsInput, Prisma.UserUncheckedCreateWithoutMeetingsInput>;
};
export type UserUpsertWithoutMeetingsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutMeetingsInput, Prisma.UserUncheckedUpdateWithoutMeetingsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutMeetingsInput, Prisma.UserUncheckedCreateWithoutMeetingsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutMeetingsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutMeetingsInput, Prisma.UserUncheckedUpdateWithoutMeetingsInput>;
};
export type UserUpdateWithoutMeetingsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teams?: Prisma.TeamMemberUpdateManyWithoutUserNestedInput;
    createdTeams?: Prisma.TeamUpdateManyWithoutCreatedByNestedInput;
    tasks?: Prisma.TaskUpdateManyWithoutAssignedToNestedInput;
    notes?: Prisma.NoteUpdateManyWithoutCreatedByNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    messages?: Prisma.MessageUpdateManyWithoutSenderNestedInput;
    reactions?: Prisma.ReactionUpdateManyWithoutUserNestedInput;
    messageReads?: Prisma.MessageReadUpdateManyWithoutUserNestedInput;
    attendances?: Prisma.MeetingParticipantUpdateManyWithoutUserNestedInput;
    refreshTokens?: Prisma.RefreshTokenUpdateManyWithoutUserNestedInput;
    files?: Prisma.TeamFileUpdateManyWithoutOwnerNestedInput;
};
export type UserUncheckedUpdateWithoutMeetingsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teams?: Prisma.TeamMemberUncheckedUpdateManyWithoutUserNestedInput;
    createdTeams?: Prisma.TeamUncheckedUpdateManyWithoutCreatedByNestedInput;
    tasks?: Prisma.TaskUncheckedUpdateManyWithoutAssignedToNestedInput;
    notes?: Prisma.NoteUncheckedUpdateManyWithoutCreatedByNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutSenderNestedInput;
    reactions?: Prisma.ReactionUncheckedUpdateManyWithoutUserNestedInput;
    messageReads?: Prisma.MessageReadUncheckedUpdateManyWithoutUserNestedInput;
    attendances?: Prisma.MeetingParticipantUncheckedUpdateManyWithoutUserNestedInput;
    refreshTokens?: Prisma.RefreshTokenUncheckedUpdateManyWithoutUserNestedInput;
    files?: Prisma.TeamFileUncheckedUpdateManyWithoutOwnerNestedInput;
};
export type UserCreateWithoutAttendancesInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    teams?: Prisma.TeamMemberCreateNestedManyWithoutUserInput;
    createdTeams?: Prisma.TeamCreateNestedManyWithoutCreatedByInput;
    tasks?: Prisma.TaskCreateNestedManyWithoutAssignedToInput;
    notes?: Prisma.NoteCreateNestedManyWithoutCreatedByInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    messages?: Prisma.MessageCreateNestedManyWithoutSenderInput;
    reactions?: Prisma.ReactionCreateNestedManyWithoutUserInput;
    messageReads?: Prisma.MessageReadCreateNestedManyWithoutUserInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutCreatedByInput;
    refreshTokens?: Prisma.RefreshTokenCreateNestedManyWithoutUserInput;
    files?: Prisma.TeamFileCreateNestedManyWithoutOwnerInput;
};
export type UserUncheckedCreateWithoutAttendancesInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    teams?: Prisma.TeamMemberUncheckedCreateNestedManyWithoutUserInput;
    createdTeams?: Prisma.TeamUncheckedCreateNestedManyWithoutCreatedByInput;
    tasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAssignedToInput;
    notes?: Prisma.NoteUncheckedCreateNestedManyWithoutCreatedByInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutSenderInput;
    reactions?: Prisma.ReactionUncheckedCreateNestedManyWithoutUserInput;
    messageReads?: Prisma.MessageReadUncheckedCreateNestedManyWithoutUserInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutCreatedByInput;
    refreshTokens?: Prisma.RefreshTokenUncheckedCreateNestedManyWithoutUserInput;
    files?: Prisma.TeamFileUncheckedCreateNestedManyWithoutOwnerInput;
};
export type UserCreateOrConnectWithoutAttendancesInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutAttendancesInput, Prisma.UserUncheckedCreateWithoutAttendancesInput>;
};
export type UserUpsertWithoutAttendancesInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutAttendancesInput, Prisma.UserUncheckedUpdateWithoutAttendancesInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutAttendancesInput, Prisma.UserUncheckedCreateWithoutAttendancesInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutAttendancesInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutAttendancesInput, Prisma.UserUncheckedUpdateWithoutAttendancesInput>;
};
export type UserUpdateWithoutAttendancesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teams?: Prisma.TeamMemberUpdateManyWithoutUserNestedInput;
    createdTeams?: Prisma.TeamUpdateManyWithoutCreatedByNestedInput;
    tasks?: Prisma.TaskUpdateManyWithoutAssignedToNestedInput;
    notes?: Prisma.NoteUpdateManyWithoutCreatedByNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    messages?: Prisma.MessageUpdateManyWithoutSenderNestedInput;
    reactions?: Prisma.ReactionUpdateManyWithoutUserNestedInput;
    messageReads?: Prisma.MessageReadUpdateManyWithoutUserNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutCreatedByNestedInput;
    refreshTokens?: Prisma.RefreshTokenUpdateManyWithoutUserNestedInput;
    files?: Prisma.TeamFileUpdateManyWithoutOwnerNestedInput;
};
export type UserUncheckedUpdateWithoutAttendancesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teams?: Prisma.TeamMemberUncheckedUpdateManyWithoutUserNestedInput;
    createdTeams?: Prisma.TeamUncheckedUpdateManyWithoutCreatedByNestedInput;
    tasks?: Prisma.TaskUncheckedUpdateManyWithoutAssignedToNestedInput;
    notes?: Prisma.NoteUncheckedUpdateManyWithoutCreatedByNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutSenderNestedInput;
    reactions?: Prisma.ReactionUncheckedUpdateManyWithoutUserNestedInput;
    messageReads?: Prisma.MessageReadUncheckedUpdateManyWithoutUserNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutCreatedByNestedInput;
    refreshTokens?: Prisma.RefreshTokenUncheckedUpdateManyWithoutUserNestedInput;
    files?: Prisma.TeamFileUncheckedUpdateManyWithoutOwnerNestedInput;
};
export type UserCreateWithoutNotesInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    teams?: Prisma.TeamMemberCreateNestedManyWithoutUserInput;
    createdTeams?: Prisma.TeamCreateNestedManyWithoutCreatedByInput;
    tasks?: Prisma.TaskCreateNestedManyWithoutAssignedToInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    messages?: Prisma.MessageCreateNestedManyWithoutSenderInput;
    reactions?: Prisma.ReactionCreateNestedManyWithoutUserInput;
    messageReads?: Prisma.MessageReadCreateNestedManyWithoutUserInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutCreatedByInput;
    attendances?: Prisma.MeetingParticipantCreateNestedManyWithoutUserInput;
    refreshTokens?: Prisma.RefreshTokenCreateNestedManyWithoutUserInput;
    files?: Prisma.TeamFileCreateNestedManyWithoutOwnerInput;
};
export type UserUncheckedCreateWithoutNotesInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    teams?: Prisma.TeamMemberUncheckedCreateNestedManyWithoutUserInput;
    createdTeams?: Prisma.TeamUncheckedCreateNestedManyWithoutCreatedByInput;
    tasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAssignedToInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutSenderInput;
    reactions?: Prisma.ReactionUncheckedCreateNestedManyWithoutUserInput;
    messageReads?: Prisma.MessageReadUncheckedCreateNestedManyWithoutUserInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutCreatedByInput;
    attendances?: Prisma.MeetingParticipantUncheckedCreateNestedManyWithoutUserInput;
    refreshTokens?: Prisma.RefreshTokenUncheckedCreateNestedManyWithoutUserInput;
    files?: Prisma.TeamFileUncheckedCreateNestedManyWithoutOwnerInput;
};
export type UserCreateOrConnectWithoutNotesInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutNotesInput, Prisma.UserUncheckedCreateWithoutNotesInput>;
};
export type UserUpsertWithoutNotesInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutNotesInput, Prisma.UserUncheckedUpdateWithoutNotesInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutNotesInput, Prisma.UserUncheckedCreateWithoutNotesInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutNotesInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutNotesInput, Prisma.UserUncheckedUpdateWithoutNotesInput>;
};
export type UserUpdateWithoutNotesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teams?: Prisma.TeamMemberUpdateManyWithoutUserNestedInput;
    createdTeams?: Prisma.TeamUpdateManyWithoutCreatedByNestedInput;
    tasks?: Prisma.TaskUpdateManyWithoutAssignedToNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    messages?: Prisma.MessageUpdateManyWithoutSenderNestedInput;
    reactions?: Prisma.ReactionUpdateManyWithoutUserNestedInput;
    messageReads?: Prisma.MessageReadUpdateManyWithoutUserNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutCreatedByNestedInput;
    attendances?: Prisma.MeetingParticipantUpdateManyWithoutUserNestedInput;
    refreshTokens?: Prisma.RefreshTokenUpdateManyWithoutUserNestedInput;
    files?: Prisma.TeamFileUpdateManyWithoutOwnerNestedInput;
};
export type UserUncheckedUpdateWithoutNotesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teams?: Prisma.TeamMemberUncheckedUpdateManyWithoutUserNestedInput;
    createdTeams?: Prisma.TeamUncheckedUpdateManyWithoutCreatedByNestedInput;
    tasks?: Prisma.TaskUncheckedUpdateManyWithoutAssignedToNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutSenderNestedInput;
    reactions?: Prisma.ReactionUncheckedUpdateManyWithoutUserNestedInput;
    messageReads?: Prisma.MessageReadUncheckedUpdateManyWithoutUserNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutCreatedByNestedInput;
    attendances?: Prisma.MeetingParticipantUncheckedUpdateManyWithoutUserNestedInput;
    refreshTokens?: Prisma.RefreshTokenUncheckedUpdateManyWithoutUserNestedInput;
    files?: Prisma.TeamFileUncheckedUpdateManyWithoutOwnerNestedInput;
};
export type UserCreateWithoutNotificationsInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    teams?: Prisma.TeamMemberCreateNestedManyWithoutUserInput;
    createdTeams?: Prisma.TeamCreateNestedManyWithoutCreatedByInput;
    tasks?: Prisma.TaskCreateNestedManyWithoutAssignedToInput;
    notes?: Prisma.NoteCreateNestedManyWithoutCreatedByInput;
    messages?: Prisma.MessageCreateNestedManyWithoutSenderInput;
    reactions?: Prisma.ReactionCreateNestedManyWithoutUserInput;
    messageReads?: Prisma.MessageReadCreateNestedManyWithoutUserInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutCreatedByInput;
    attendances?: Prisma.MeetingParticipantCreateNestedManyWithoutUserInput;
    refreshTokens?: Prisma.RefreshTokenCreateNestedManyWithoutUserInput;
    files?: Prisma.TeamFileCreateNestedManyWithoutOwnerInput;
};
export type UserUncheckedCreateWithoutNotificationsInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    teams?: Prisma.TeamMemberUncheckedCreateNestedManyWithoutUserInput;
    createdTeams?: Prisma.TeamUncheckedCreateNestedManyWithoutCreatedByInput;
    tasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAssignedToInput;
    notes?: Prisma.NoteUncheckedCreateNestedManyWithoutCreatedByInput;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutSenderInput;
    reactions?: Prisma.ReactionUncheckedCreateNestedManyWithoutUserInput;
    messageReads?: Prisma.MessageReadUncheckedCreateNestedManyWithoutUserInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutCreatedByInput;
    attendances?: Prisma.MeetingParticipantUncheckedCreateNestedManyWithoutUserInput;
    refreshTokens?: Prisma.RefreshTokenUncheckedCreateNestedManyWithoutUserInput;
    files?: Prisma.TeamFileUncheckedCreateNestedManyWithoutOwnerInput;
};
export type UserCreateOrConnectWithoutNotificationsInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutNotificationsInput, Prisma.UserUncheckedCreateWithoutNotificationsInput>;
};
export type UserUpsertWithoutNotificationsInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutNotificationsInput, Prisma.UserUncheckedUpdateWithoutNotificationsInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutNotificationsInput, Prisma.UserUncheckedCreateWithoutNotificationsInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutNotificationsInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutNotificationsInput, Prisma.UserUncheckedUpdateWithoutNotificationsInput>;
};
export type UserUpdateWithoutNotificationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teams?: Prisma.TeamMemberUpdateManyWithoutUserNestedInput;
    createdTeams?: Prisma.TeamUpdateManyWithoutCreatedByNestedInput;
    tasks?: Prisma.TaskUpdateManyWithoutAssignedToNestedInput;
    notes?: Prisma.NoteUpdateManyWithoutCreatedByNestedInput;
    messages?: Prisma.MessageUpdateManyWithoutSenderNestedInput;
    reactions?: Prisma.ReactionUpdateManyWithoutUserNestedInput;
    messageReads?: Prisma.MessageReadUpdateManyWithoutUserNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutCreatedByNestedInput;
    attendances?: Prisma.MeetingParticipantUpdateManyWithoutUserNestedInput;
    refreshTokens?: Prisma.RefreshTokenUpdateManyWithoutUserNestedInput;
    files?: Prisma.TeamFileUpdateManyWithoutOwnerNestedInput;
};
export type UserUncheckedUpdateWithoutNotificationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teams?: Prisma.TeamMemberUncheckedUpdateManyWithoutUserNestedInput;
    createdTeams?: Prisma.TeamUncheckedUpdateManyWithoutCreatedByNestedInput;
    tasks?: Prisma.TaskUncheckedUpdateManyWithoutAssignedToNestedInput;
    notes?: Prisma.NoteUncheckedUpdateManyWithoutCreatedByNestedInput;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutSenderNestedInput;
    reactions?: Prisma.ReactionUncheckedUpdateManyWithoutUserNestedInput;
    messageReads?: Prisma.MessageReadUncheckedUpdateManyWithoutUserNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutCreatedByNestedInput;
    attendances?: Prisma.MeetingParticipantUncheckedUpdateManyWithoutUserNestedInput;
    refreshTokens?: Prisma.RefreshTokenUncheckedUpdateManyWithoutUserNestedInput;
    files?: Prisma.TeamFileUncheckedUpdateManyWithoutOwnerNestedInput;
};
export type UserCreateWithoutFilesInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    teams?: Prisma.TeamMemberCreateNestedManyWithoutUserInput;
    createdTeams?: Prisma.TeamCreateNestedManyWithoutCreatedByInput;
    tasks?: Prisma.TaskCreateNestedManyWithoutAssignedToInput;
    notes?: Prisma.NoteCreateNestedManyWithoutCreatedByInput;
    notifications?: Prisma.NotificationCreateNestedManyWithoutUserInput;
    messages?: Prisma.MessageCreateNestedManyWithoutSenderInput;
    reactions?: Prisma.ReactionCreateNestedManyWithoutUserInput;
    messageReads?: Prisma.MessageReadCreateNestedManyWithoutUserInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutCreatedByInput;
    attendances?: Prisma.MeetingParticipantCreateNestedManyWithoutUserInput;
    refreshTokens?: Prisma.RefreshTokenCreateNestedManyWithoutUserInput;
};
export type UserUncheckedCreateWithoutFilesInput = {
    id?: string;
    name: string;
    email: string;
    profileImage?: string | null;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    hashedPassword?: string | null;
    teams?: Prisma.TeamMemberUncheckedCreateNestedManyWithoutUserInput;
    createdTeams?: Prisma.TeamUncheckedCreateNestedManyWithoutCreatedByInput;
    tasks?: Prisma.TaskUncheckedCreateNestedManyWithoutAssignedToInput;
    notes?: Prisma.NoteUncheckedCreateNestedManyWithoutCreatedByInput;
    notifications?: Prisma.NotificationUncheckedCreateNestedManyWithoutUserInput;
    messages?: Prisma.MessageUncheckedCreateNestedManyWithoutSenderInput;
    reactions?: Prisma.ReactionUncheckedCreateNestedManyWithoutUserInput;
    messageReads?: Prisma.MessageReadUncheckedCreateNestedManyWithoutUserInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutCreatedByInput;
    attendances?: Prisma.MeetingParticipantUncheckedCreateNestedManyWithoutUserInput;
    refreshTokens?: Prisma.RefreshTokenUncheckedCreateNestedManyWithoutUserInput;
};
export type UserCreateOrConnectWithoutFilesInput = {
    where: Prisma.UserWhereUniqueInput;
    create: Prisma.XOR<Prisma.UserCreateWithoutFilesInput, Prisma.UserUncheckedCreateWithoutFilesInput>;
};
export type UserUpsertWithoutFilesInput = {
    update: Prisma.XOR<Prisma.UserUpdateWithoutFilesInput, Prisma.UserUncheckedUpdateWithoutFilesInput>;
    create: Prisma.XOR<Prisma.UserCreateWithoutFilesInput, Prisma.UserUncheckedCreateWithoutFilesInput>;
    where?: Prisma.UserWhereInput;
};
export type UserUpdateToOneWithWhereWithoutFilesInput = {
    where?: Prisma.UserWhereInput;
    data: Prisma.XOR<Prisma.UserUpdateWithoutFilesInput, Prisma.UserUncheckedUpdateWithoutFilesInput>;
};
export type UserUpdateWithoutFilesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teams?: Prisma.TeamMemberUpdateManyWithoutUserNestedInput;
    createdTeams?: Prisma.TeamUpdateManyWithoutCreatedByNestedInput;
    tasks?: Prisma.TaskUpdateManyWithoutAssignedToNestedInput;
    notes?: Prisma.NoteUpdateManyWithoutCreatedByNestedInput;
    notifications?: Prisma.NotificationUpdateManyWithoutUserNestedInput;
    messages?: Prisma.MessageUpdateManyWithoutSenderNestedInput;
    reactions?: Prisma.ReactionUpdateManyWithoutUserNestedInput;
    messageReads?: Prisma.MessageReadUpdateManyWithoutUserNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutCreatedByNestedInput;
    attendances?: Prisma.MeetingParticipantUpdateManyWithoutUserNestedInput;
    refreshTokens?: Prisma.RefreshTokenUpdateManyWithoutUserNestedInput;
};
export type UserUncheckedUpdateWithoutFilesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    email?: Prisma.StringFieldUpdateOperationsInput | string;
    profileImage?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    hashedPassword?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    teams?: Prisma.TeamMemberUncheckedUpdateManyWithoutUserNestedInput;
    createdTeams?: Prisma.TeamUncheckedUpdateManyWithoutCreatedByNestedInput;
    tasks?: Prisma.TaskUncheckedUpdateManyWithoutAssignedToNestedInput;
    notes?: Prisma.NoteUncheckedUpdateManyWithoutCreatedByNestedInput;
    notifications?: Prisma.NotificationUncheckedUpdateManyWithoutUserNestedInput;
    messages?: Prisma.MessageUncheckedUpdateManyWithoutSenderNestedInput;
    reactions?: Prisma.ReactionUncheckedUpdateManyWithoutUserNestedInput;
    messageReads?: Prisma.MessageReadUncheckedUpdateManyWithoutUserNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutCreatedByNestedInput;
    attendances?: Prisma.MeetingParticipantUncheckedUpdateManyWithoutUserNestedInput;
    refreshTokens?: Prisma.RefreshTokenUncheckedUpdateManyWithoutUserNestedInput;
};
/**
 * Count Type UserCountOutputType
 */
export type UserCountOutputType = {
    teams: number;
    createdTeams: number;
    tasks: number;
    notes: number;
    notifications: number;
    messages: number;
    reactions: number;
    messageReads: number;
    meetings: number;
    attendances: number;
    refreshTokens: number;
    files: number;
};
export type UserCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    teams?: boolean | UserCountOutputTypeCountTeamsArgs;
    createdTeams?: boolean | UserCountOutputTypeCountCreatedTeamsArgs;
    tasks?: boolean | UserCountOutputTypeCountTasksArgs;
    notes?: boolean | UserCountOutputTypeCountNotesArgs;
    notifications?: boolean | UserCountOutputTypeCountNotificationsArgs;
    messages?: boolean | UserCountOutputTypeCountMessagesArgs;
    reactions?: boolean | UserCountOutputTypeCountReactionsArgs;
    messageReads?: boolean | UserCountOutputTypeCountMessageReadsArgs;
    meetings?: boolean | UserCountOutputTypeCountMeetingsArgs;
    attendances?: boolean | UserCountOutputTypeCountAttendancesArgs;
    refreshTokens?: boolean | UserCountOutputTypeCountRefreshTokensArgs;
    files?: boolean | UserCountOutputTypeCountFilesArgs;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the UserCountOutputType
     */
    select?: Prisma.UserCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountTeamsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TeamMemberWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountCreatedTeamsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TeamWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountTasksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TaskWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountNotesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.NoteWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountNotificationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.NotificationWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountMessagesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MessageWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountReactionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ReactionWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountMessageReadsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MessageReadWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountMeetingsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MeetingWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountAttendancesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MeetingParticipantWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountRefreshTokensArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.RefreshTokenWhereInput;
};
/**
 * UserCountOutputType without action
 */
export type UserCountOutputTypeCountFilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TeamFileWhereInput;
};
export type UserSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    email?: boolean;
    profileImage?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    hashedPassword?: boolean;
    teams?: boolean | Prisma.User$teamsArgs<ExtArgs>;
    createdTeams?: boolean | Prisma.User$createdTeamsArgs<ExtArgs>;
    tasks?: boolean | Prisma.User$tasksArgs<ExtArgs>;
    notes?: boolean | Prisma.User$notesArgs<ExtArgs>;
    notifications?: boolean | Prisma.User$notificationsArgs<ExtArgs>;
    messages?: boolean | Prisma.User$messagesArgs<ExtArgs>;
    reactions?: boolean | Prisma.User$reactionsArgs<ExtArgs>;
    messageReads?: boolean | Prisma.User$messageReadsArgs<ExtArgs>;
    meetings?: boolean | Prisma.User$meetingsArgs<ExtArgs>;
    attendances?: boolean | Prisma.User$attendancesArgs<ExtArgs>;
    refreshTokens?: boolean | Prisma.User$refreshTokensArgs<ExtArgs>;
    files?: boolean | Prisma.User$filesArgs<ExtArgs>;
    _count?: boolean | Prisma.UserCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["user"]>;
export type UserSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    email?: boolean;
    profileImage?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    hashedPassword?: boolean;
}, ExtArgs["result"]["user"]>;
export type UserSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    email?: boolean;
    profileImage?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    hashedPassword?: boolean;
}, ExtArgs["result"]["user"]>;
export type UserSelectScalar = {
    id?: boolean;
    name?: boolean;
    email?: boolean;
    profileImage?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    hashedPassword?: boolean;
};
export type UserOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "email" | "profileImage" | "createdAt" | "updatedAt" | "hashedPassword", ExtArgs["result"]["user"]>;
export type UserInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    teams?: boolean | Prisma.User$teamsArgs<ExtArgs>;
    createdTeams?: boolean | Prisma.User$createdTeamsArgs<ExtArgs>;
    tasks?: boolean | Prisma.User$tasksArgs<ExtArgs>;
    notes?: boolean | Prisma.User$notesArgs<ExtArgs>;
    notifications?: boolean | Prisma.User$notificationsArgs<ExtArgs>;
    messages?: boolean | Prisma.User$messagesArgs<ExtArgs>;
    reactions?: boolean | Prisma.User$reactionsArgs<ExtArgs>;
    messageReads?: boolean | Prisma.User$messageReadsArgs<ExtArgs>;
    meetings?: boolean | Prisma.User$meetingsArgs<ExtArgs>;
    attendances?: boolean | Prisma.User$attendancesArgs<ExtArgs>;
    refreshTokens?: boolean | Prisma.User$refreshTokensArgs<ExtArgs>;
    files?: boolean | Prisma.User$filesArgs<ExtArgs>;
    _count?: boolean | Prisma.UserCountOutputTypeDefaultArgs<ExtArgs>;
};
export type UserIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type UserIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $UserPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "User";
    objects: {
        teams: Prisma.$TeamMemberPayload<ExtArgs>[];
        createdTeams: Prisma.$TeamPayload<ExtArgs>[];
        tasks: Prisma.$TaskPayload<ExtArgs>[];
        notes: Prisma.$NotePayload<ExtArgs>[];
        notifications: Prisma.$NotificationPayload<ExtArgs>[];
        messages: Prisma.$MessagePayload<ExtArgs>[];
        reactions: Prisma.$ReactionPayload<ExtArgs>[];
        messageReads: Prisma.$MessageReadPayload<ExtArgs>[];
        meetings: Prisma.$MeetingPayload<ExtArgs>[];
        attendances: Prisma.$MeetingParticipantPayload<ExtArgs>[];
        refreshTokens: Prisma.$RefreshTokenPayload<ExtArgs>[];
        files: Prisma.$TeamFilePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        email: string;
        profileImage: string | null;
        createdAt: Date;
        updatedAt: Date;
        hashedPassword: string | null;
    }, ExtArgs["result"]["user"]>;
    composites: {};
};
export type UserGetPayload<S extends boolean | null | undefined | UserDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$UserPayload, S>;
export type UserCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<UserFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: UserCountAggregateInputType | true;
};
export interface UserDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['User'];
        meta: {
            name: 'User';
        };
    };
    /**
     * Find zero or one User that matches the filter.
     * @param {UserFindUniqueArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends UserFindUniqueArgs>(args: Prisma.SelectSubset<T, UserFindUniqueArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one User that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {UserFindUniqueOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends UserFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, UserFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first User that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends UserFindFirstArgs>(args?: Prisma.SelectSubset<T, UserFindFirstArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first User that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindFirstOrThrowArgs} args - Arguments to find a User
     * @example
     * // Get one User
     * const user = await prisma.user.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends UserFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, UserFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Users that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Users
     * const users = await prisma.user.findMany()
     *
     * // Get first 10 Users
     * const users = await prisma.user.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const userWithIdOnly = await prisma.user.findMany({ select: { id: true } })
     *
     */
    findMany<T extends UserFindManyArgs>(args?: Prisma.SelectSubset<T, UserFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a User.
     * @param {UserCreateArgs} args - Arguments to create a User.
     * @example
     * // Create one User
     * const User = await prisma.user.create({
     *   data: {
     *     // ... data to create a User
     *   }
     * })
     *
     */
    create<T extends UserCreateArgs>(args: Prisma.SelectSubset<T, UserCreateArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Users.
     * @param {UserCreateManyArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends UserCreateManyArgs>(args?: Prisma.SelectSubset<T, UserCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Users and returns the data saved in the database.
     * @param {UserCreateManyAndReturnArgs} args - Arguments to create many Users.
     * @example
     * // Create many Users
     * const user = await prisma.user.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Users and only return the `id`
     * const userWithIdOnly = await prisma.user.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends UserCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, UserCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a User.
     * @param {UserDeleteArgs} args - Arguments to delete one User.
     * @example
     * // Delete one User
     * const User = await prisma.user.delete({
     *   where: {
     *     // ... filter to delete one User
     *   }
     * })
     *
     */
    delete<T extends UserDeleteArgs>(args: Prisma.SelectSubset<T, UserDeleteArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one User.
     * @param {UserUpdateArgs} args - Arguments to update one User.
     * @example
     * // Update one User
     * const user = await prisma.user.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends UserUpdateArgs>(args: Prisma.SelectSubset<T, UserUpdateArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Users.
     * @param {UserDeleteManyArgs} args - Arguments to filter Users to delete.
     * @example
     * // Delete a few Users
     * const { count } = await prisma.user.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends UserDeleteManyArgs>(args?: Prisma.SelectSubset<T, UserDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends UserUpdateManyArgs>(args: Prisma.SelectSubset<T, UserUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Users and returns the data updated in the database.
     * @param {UserUpdateManyAndReturnArgs} args - Arguments to update many Users.
     * @example
     * // Update many Users
     * const user = await prisma.user.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Users and only return the `id`
     * const userWithIdOnly = await prisma.user.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends UserUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, UserUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one User.
     * @param {UserUpsertArgs} args - Arguments to update or create a User.
     * @example
     * // Update or create a User
     * const user = await prisma.user.upsert({
     *   create: {
     *     // ... data to create a User
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the User we want to update
     *   }
     * })
     */
    upsert<T extends UserUpsertArgs>(args: Prisma.SelectSubset<T, UserUpsertArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Users.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserCountArgs} args - Arguments to filter Users to count.
     * @example
     * // Count the number of Users
     * const count = await prisma.user.count({
     *   where: {
     *     // ... the filter for the Users we want to count
     *   }
     * })
    **/
    count<T extends UserCountArgs>(args?: Prisma.Subset<T, UserCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], UserCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends UserAggregateArgs>(args: Prisma.Subset<T, UserAggregateArgs>): Prisma.PrismaPromise<GetUserAggregateType<T>>;
    /**
     * Group by User.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {UserGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<T extends UserGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: UserGroupByArgs['orderBy'];
    } : {
        orderBy?: UserGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, UserGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUserGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the User model
     */
    readonly fields: UserFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for User.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__UserClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    teams<T extends Prisma.User$teamsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$teamsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeamMemberPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    createdTeams<T extends Prisma.User$createdTeamsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$createdTeamsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    tasks<T extends Prisma.User$tasksArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$tasksArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    notes<T extends Prisma.User$notesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$notesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$NotePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    notifications<T extends Prisma.User$notificationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$notificationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    messages<T extends Prisma.User$messagesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$messagesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MessagePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    reactions<T extends Prisma.User$reactionsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$reactionsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ReactionPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    messageReads<T extends Prisma.User$messageReadsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$messageReadsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MessageReadPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    meetings<T extends Prisma.User$meetingsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$meetingsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MeetingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    attendances<T extends Prisma.User$attendancesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$attendancesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MeetingParticipantPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    refreshTokens<T extends Prisma.User$refreshTokensArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$refreshTokensArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$RefreshTokenPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    files<T extends Prisma.User$filesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.User$filesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeamFilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
/**
 * Fields of the User model
 */
export interface UserFieldRefs {
    readonly id: Prisma.FieldRef<"User", 'String'>;
    readonly name: Prisma.FieldRef<"User", 'String'>;
    readonly email: Prisma.FieldRef<"User", 'String'>;
    readonly profileImage: Prisma.FieldRef<"User", 'String'>;
    readonly createdAt: Prisma.FieldRef<"User", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"User", 'DateTime'>;
    readonly hashedPassword: Prisma.FieldRef<"User", 'String'>;
}
/**
 * User findUnique
 */
export type UserFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * Filter, which User to fetch.
     */
    where: Prisma.UserWhereUniqueInput;
};
/**
 * User findUniqueOrThrow
 */
export type UserFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * Filter, which User to fetch.
     */
    where: Prisma.UserWhereUniqueInput;
};
/**
 * User findFirst
 */
export type UserFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * Filter, which User to fetch.
     */
    where?: Prisma.UserWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Users to fetch.
     */
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Users.
     */
    cursor?: Prisma.UserWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Users from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Users.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Users.
     */
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
/**
 * User findFirstOrThrow
 */
export type UserFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * Filter, which User to fetch.
     */
    where?: Prisma.UserWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Users to fetch.
     */
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Users.
     */
    cursor?: Prisma.UserWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Users from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Users.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Users.
     */
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
/**
 * User findMany
 */
export type UserFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * Filter, which Users to fetch.
     */
    where?: Prisma.UserWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Users to fetch.
     */
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Users.
     */
    cursor?: Prisma.UserWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Users from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Users.
     */
    skip?: number;
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
/**
 * User create
 */
export type UserCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * The data needed to create a User.
     */
    data: Prisma.XOR<Prisma.UserCreateInput, Prisma.UserUncheckedCreateInput>;
};
/**
 * User createMany
 */
export type UserCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Users.
     */
    data: Prisma.UserCreateManyInput | Prisma.UserCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * User createManyAndReturn
 */
export type UserCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * The data used to create many Users.
     */
    data: Prisma.UserCreateManyInput | Prisma.UserCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * User update
 */
export type UserUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * The data needed to update a User.
     */
    data: Prisma.XOR<Prisma.UserUpdateInput, Prisma.UserUncheckedUpdateInput>;
    /**
     * Choose, which User to update.
     */
    where: Prisma.UserWhereUniqueInput;
};
/**
 * User updateMany
 */
export type UserUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Users.
     */
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyInput>;
    /**
     * Filter which Users to update
     */
    where?: Prisma.UserWhereInput;
    /**
     * Limit how many Users to update.
     */
    limit?: number;
};
/**
 * User updateManyAndReturn
 */
export type UserUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * The data used to update Users.
     */
    data: Prisma.XOR<Prisma.UserUpdateManyMutationInput, Prisma.UserUncheckedUpdateManyInput>;
    /**
     * Filter which Users to update
     */
    where?: Prisma.UserWhereInput;
    /**
     * Limit how many Users to update.
     */
    limit?: number;
};
/**
 * User upsert
 */
export type UserUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * The filter to search for the User to update in case it exists.
     */
    where: Prisma.UserWhereUniqueInput;
    /**
     * In case the User found by the `where` argument doesn't exist, create a new User with this data.
     */
    create: Prisma.XOR<Prisma.UserCreateInput, Prisma.UserUncheckedCreateInput>;
    /**
     * In case the User was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.UserUpdateInput, Prisma.UserUncheckedUpdateInput>;
};
/**
 * User delete
 */
export type UserDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
    /**
     * Filter which User to delete.
     */
    where: Prisma.UserWhereUniqueInput;
};
/**
 * User deleteMany
 */
export type UserDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Users to delete
     */
    where?: Prisma.UserWhereInput;
    /**
     * Limit how many Users to delete.
     */
    limit?: number;
};
/**
 * User.teams
 */
export type User$teamsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamMember
     */
    select?: Prisma.TeamMemberSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TeamMember
     */
    omit?: Prisma.TeamMemberOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TeamMemberInclude<ExtArgs> | null;
    where?: Prisma.TeamMemberWhereInput;
    orderBy?: Prisma.TeamMemberOrderByWithRelationInput | Prisma.TeamMemberOrderByWithRelationInput[];
    cursor?: Prisma.TeamMemberWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TeamMemberScalarFieldEnum | Prisma.TeamMemberScalarFieldEnum[];
};
/**
 * User.createdTeams
 */
export type User$createdTeamsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: Prisma.TeamSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Team
     */
    omit?: Prisma.TeamOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TeamInclude<ExtArgs> | null;
    where?: Prisma.TeamWhereInput;
    orderBy?: Prisma.TeamOrderByWithRelationInput | Prisma.TeamOrderByWithRelationInput[];
    cursor?: Prisma.TeamWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TeamScalarFieldEnum | Prisma.TeamScalarFieldEnum[];
};
/**
 * User.tasks
 */
export type User$tasksArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Task
     */
    select?: Prisma.TaskSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Task
     */
    omit?: Prisma.TaskOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TaskInclude<ExtArgs> | null;
    where?: Prisma.TaskWhereInput;
    orderBy?: Prisma.TaskOrderByWithRelationInput | Prisma.TaskOrderByWithRelationInput[];
    cursor?: Prisma.TaskWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TaskScalarFieldEnum | Prisma.TaskScalarFieldEnum[];
};
/**
 * User.notes
 */
export type User$notesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Note
     */
    select?: Prisma.NoteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Note
     */
    omit?: Prisma.NoteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.NoteInclude<ExtArgs> | null;
    where?: Prisma.NoteWhereInput;
    orderBy?: Prisma.NoteOrderByWithRelationInput | Prisma.NoteOrderByWithRelationInput[];
    cursor?: Prisma.NoteWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.NoteScalarFieldEnum | Prisma.NoteScalarFieldEnum[];
};
/**
 * User.notifications
 */
export type User$notificationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Notification
     */
    select?: Prisma.NotificationSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Notification
     */
    omit?: Prisma.NotificationOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.NotificationInclude<ExtArgs> | null;
    where?: Prisma.NotificationWhereInput;
    orderBy?: Prisma.NotificationOrderByWithRelationInput | Prisma.NotificationOrderByWithRelationInput[];
    cursor?: Prisma.NotificationWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.NotificationScalarFieldEnum | Prisma.NotificationScalarFieldEnum[];
};
/**
 * User.messages
 */
export type User$messagesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Message
     */
    select?: Prisma.MessageSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Message
     */
    omit?: Prisma.MessageOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MessageInclude<ExtArgs> | null;
    where?: Prisma.MessageWhereInput;
    orderBy?: Prisma.MessageOrderByWithRelationInput | Prisma.MessageOrderByWithRelationInput[];
    cursor?: Prisma.MessageWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MessageScalarFieldEnum | Prisma.MessageScalarFieldEnum[];
};
/**
 * User.reactions
 */
export type User$reactionsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Reaction
     */
    select?: Prisma.ReactionSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Reaction
     */
    omit?: Prisma.ReactionOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.ReactionInclude<ExtArgs> | null;
    where?: Prisma.ReactionWhereInput;
    orderBy?: Prisma.ReactionOrderByWithRelationInput | Prisma.ReactionOrderByWithRelationInput[];
    cursor?: Prisma.ReactionWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ReactionScalarFieldEnum | Prisma.ReactionScalarFieldEnum[];
};
/**
 * User.messageReads
 */
export type User$messageReadsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MessageRead
     */
    select?: Prisma.MessageReadSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MessageRead
     */
    omit?: Prisma.MessageReadOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MessageReadInclude<ExtArgs> | null;
    where?: Prisma.MessageReadWhereInput;
    orderBy?: Prisma.MessageReadOrderByWithRelationInput | Prisma.MessageReadOrderByWithRelationInput[];
    cursor?: Prisma.MessageReadWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MessageReadScalarFieldEnum | Prisma.MessageReadScalarFieldEnum[];
};
/**
 * User.meetings
 */
export type User$meetingsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Meeting
     */
    select?: Prisma.MeetingSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Meeting
     */
    omit?: Prisma.MeetingOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MeetingInclude<ExtArgs> | null;
    where?: Prisma.MeetingWhereInput;
    orderBy?: Prisma.MeetingOrderByWithRelationInput | Prisma.MeetingOrderByWithRelationInput[];
    cursor?: Prisma.MeetingWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MeetingScalarFieldEnum | Prisma.MeetingScalarFieldEnum[];
};
/**
 * User.attendances
 */
export type User$attendancesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MeetingParticipant
     */
    select?: Prisma.MeetingParticipantSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the MeetingParticipant
     */
    omit?: Prisma.MeetingParticipantOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.MeetingParticipantInclude<ExtArgs> | null;
    where?: Prisma.MeetingParticipantWhereInput;
    orderBy?: Prisma.MeetingParticipantOrderByWithRelationInput | Prisma.MeetingParticipantOrderByWithRelationInput[];
    cursor?: Prisma.MeetingParticipantWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.MeetingParticipantScalarFieldEnum | Prisma.MeetingParticipantScalarFieldEnum[];
};
/**
 * User.refreshTokens
 */
export type User$refreshTokensArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the RefreshToken
     */
    select?: Prisma.RefreshTokenSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the RefreshToken
     */
    omit?: Prisma.RefreshTokenOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.RefreshTokenInclude<ExtArgs> | null;
    where?: Prisma.RefreshTokenWhereInput;
    orderBy?: Prisma.RefreshTokenOrderByWithRelationInput | Prisma.RefreshTokenOrderByWithRelationInput[];
    cursor?: Prisma.RefreshTokenWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.RefreshTokenScalarFieldEnum | Prisma.RefreshTokenScalarFieldEnum[];
};
/**
 * User.files
 */
export type User$filesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamFile
     */
    select?: Prisma.TeamFileSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the TeamFile
     */
    omit?: Prisma.TeamFileOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TeamFileInclude<ExtArgs> | null;
    where?: Prisma.TeamFileWhereInput;
    orderBy?: Prisma.TeamFileOrderByWithRelationInput | Prisma.TeamFileOrderByWithRelationInput[];
    cursor?: Prisma.TeamFileWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.TeamFileScalarFieldEnum | Prisma.TeamFileScalarFieldEnum[];
};
/**
 * User without action
 */
export type UserDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the User
     */
    select?: Prisma.UserSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the User
     */
    omit?: Prisma.UserOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.UserInclude<ExtArgs> | null;
};
export {};
//# sourceMappingURL=User.d.ts.map