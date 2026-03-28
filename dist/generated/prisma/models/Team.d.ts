import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model Team
 *
 */
export type TeamModel = runtime.Types.Result.DefaultSelection<Prisma.$TeamPayload>;
export type AggregateTeam = {
    _count: TeamCountAggregateOutputType | null;
    _min: TeamMinAggregateOutputType | null;
    _max: TeamMaxAggregateOutputType | null;
};
export type TeamMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    userId: string | null;
    createdAt: Date | null;
    description: string | null;
};
export type TeamMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    userId: string | null;
    createdAt: Date | null;
    description: string | null;
};
export type TeamCountAggregateOutputType = {
    id: number;
    name: number;
    userId: number;
    createdAt: number;
    description: number;
    _all: number;
};
export type TeamMinAggregateInputType = {
    id?: true;
    name?: true;
    userId?: true;
    createdAt?: true;
    description?: true;
};
export type TeamMaxAggregateInputType = {
    id?: true;
    name?: true;
    userId?: true;
    createdAt?: true;
    description?: true;
};
export type TeamCountAggregateInputType = {
    id?: true;
    name?: true;
    userId?: true;
    createdAt?: true;
    description?: true;
    _all?: true;
};
export type TeamAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Team to aggregate.
     */
    where?: Prisma.TeamWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Teams to fetch.
     */
    orderBy?: Prisma.TeamOrderByWithRelationInput | Prisma.TeamOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.TeamWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Teams from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Teams.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Teams
    **/
    _count?: true | TeamCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: TeamMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: TeamMaxAggregateInputType;
};
export type GetTeamAggregateType<T extends TeamAggregateArgs> = {
    [P in keyof T & keyof AggregateTeam]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateTeam[P]> : Prisma.GetScalarType<T[P], AggregateTeam[P]>;
};
export type TeamGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TeamWhereInput;
    orderBy?: Prisma.TeamOrderByWithAggregationInput | Prisma.TeamOrderByWithAggregationInput[];
    by: Prisma.TeamScalarFieldEnum[] | Prisma.TeamScalarFieldEnum;
    having?: Prisma.TeamScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: TeamCountAggregateInputType | true;
    _min?: TeamMinAggregateInputType;
    _max?: TeamMaxAggregateInputType;
};
export type TeamGroupByOutputType = {
    id: string;
    name: string;
    userId: string;
    createdAt: Date;
    description: string | null;
    _count: TeamCountAggregateOutputType | null;
    _min: TeamMinAggregateOutputType | null;
    _max: TeamMaxAggregateOutputType | null;
};
type GetTeamGroupByPayload<T extends TeamGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<TeamGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof TeamGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], TeamGroupByOutputType[P]> : Prisma.GetScalarType<T[P], TeamGroupByOutputType[P]>;
}>>;
export type TeamWhereInput = {
    AND?: Prisma.TeamWhereInput | Prisma.TeamWhereInput[];
    OR?: Prisma.TeamWhereInput[];
    NOT?: Prisma.TeamWhereInput | Prisma.TeamWhereInput[];
    id?: Prisma.StringFilter<"Team"> | string;
    name?: Prisma.StringFilter<"Team"> | string;
    userId?: Prisma.StringFilter<"Team"> | string;
    createdAt?: Prisma.DateTimeFilter<"Team"> | Date | string;
    description?: Prisma.StringNullableFilter<"Team"> | string | null;
    files?: Prisma.FileListRelationFilter;
    invites?: Prisma.InviteListRelationFilter;
    meetings?: Prisma.MeetingListRelationFilter;
    Notification?: Prisma.NotificationListRelationFilter;
    Task?: Prisma.TaskListRelationFilter;
    createdBy?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    members?: Prisma.TeamMemberListRelationFilter;
};
export type TeamOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    files?: Prisma.FileOrderByRelationAggregateInput;
    invites?: Prisma.InviteOrderByRelationAggregateInput;
    meetings?: Prisma.MeetingOrderByRelationAggregateInput;
    Notification?: Prisma.NotificationOrderByRelationAggregateInput;
    Task?: Prisma.TaskOrderByRelationAggregateInput;
    createdBy?: Prisma.UserOrderByWithRelationInput;
    members?: Prisma.TeamMemberOrderByRelationAggregateInput;
};
export type TeamWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    name?: string;
    AND?: Prisma.TeamWhereInput | Prisma.TeamWhereInput[];
    OR?: Prisma.TeamWhereInput[];
    NOT?: Prisma.TeamWhereInput | Prisma.TeamWhereInput[];
    userId?: Prisma.StringFilter<"Team"> | string;
    createdAt?: Prisma.DateTimeFilter<"Team"> | Date | string;
    description?: Prisma.StringNullableFilter<"Team"> | string | null;
    files?: Prisma.FileListRelationFilter;
    invites?: Prisma.InviteListRelationFilter;
    meetings?: Prisma.MeetingListRelationFilter;
    Notification?: Prisma.NotificationListRelationFilter;
    Task?: Prisma.TaskListRelationFilter;
    createdBy?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    members?: Prisma.TeamMemberListRelationFilter;
}, "id" | "name">;
export type TeamOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    description?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.TeamCountOrderByAggregateInput;
    _max?: Prisma.TeamMaxOrderByAggregateInput;
    _min?: Prisma.TeamMinOrderByAggregateInput;
};
export type TeamScalarWhereWithAggregatesInput = {
    AND?: Prisma.TeamScalarWhereWithAggregatesInput | Prisma.TeamScalarWhereWithAggregatesInput[];
    OR?: Prisma.TeamScalarWhereWithAggregatesInput[];
    NOT?: Prisma.TeamScalarWhereWithAggregatesInput | Prisma.TeamScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Team"> | string;
    name?: Prisma.StringWithAggregatesFilter<"Team"> | string;
    userId?: Prisma.StringWithAggregatesFilter<"Team"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Team"> | Date | string;
    description?: Prisma.StringNullableWithAggregatesFilter<"Team"> | string | null;
};
export type TeamCreateInput = {
    id?: string;
    name: string;
    createdAt?: Date | string;
    description?: string | null;
    files?: Prisma.FileCreateNestedManyWithoutTeamInput;
    invites?: Prisma.InviteCreateNestedManyWithoutTeamInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutTeamInput;
    Notification?: Prisma.NotificationCreateNestedManyWithoutTeamInput;
    Task?: Prisma.TaskCreateNestedManyWithoutTeamInput;
    createdBy: Prisma.UserCreateNestedOneWithoutCreatedTeamsInput;
    members?: Prisma.TeamMemberCreateNestedManyWithoutTeamInput;
};
export type TeamUncheckedCreateInput = {
    id?: string;
    name: string;
    userId: string;
    createdAt?: Date | string;
    description?: string | null;
    files?: Prisma.FileUncheckedCreateNestedManyWithoutTeamInput;
    invites?: Prisma.InviteUncheckedCreateNestedManyWithoutTeamInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutTeamInput;
    Notification?: Prisma.NotificationUncheckedCreateNestedManyWithoutTeamInput;
    Task?: Prisma.TaskUncheckedCreateNestedManyWithoutTeamInput;
    members?: Prisma.TeamMemberUncheckedCreateNestedManyWithoutTeamInput;
};
export type TeamUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    files?: Prisma.FileUpdateManyWithoutTeamNestedInput;
    invites?: Prisma.InviteUpdateManyWithoutTeamNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutTeamNestedInput;
    Notification?: Prisma.NotificationUpdateManyWithoutTeamNestedInput;
    Task?: Prisma.TaskUpdateManyWithoutTeamNestedInput;
    createdBy?: Prisma.UserUpdateOneRequiredWithoutCreatedTeamsNestedInput;
    members?: Prisma.TeamMemberUpdateManyWithoutTeamNestedInput;
};
export type TeamUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    files?: Prisma.FileUncheckedUpdateManyWithoutTeamNestedInput;
    invites?: Prisma.InviteUncheckedUpdateManyWithoutTeamNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutTeamNestedInput;
    Notification?: Prisma.NotificationUncheckedUpdateManyWithoutTeamNestedInput;
    Task?: Prisma.TaskUncheckedUpdateManyWithoutTeamNestedInput;
    members?: Prisma.TeamMemberUncheckedUpdateManyWithoutTeamNestedInput;
};
export type TeamCreateManyInput = {
    id?: string;
    name: string;
    userId: string;
    createdAt?: Date | string;
    description?: string | null;
};
export type TeamUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type TeamUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type TeamListRelationFilter = {
    every?: Prisma.TeamWhereInput;
    some?: Prisma.TeamWhereInput;
    none?: Prisma.TeamWhereInput;
};
export type TeamOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type TeamCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
};
export type TeamMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
};
export type TeamMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
};
export type TeamScalarRelationFilter = {
    is?: Prisma.TeamWhereInput;
    isNot?: Prisma.TeamWhereInput;
};
export type TeamNullableScalarRelationFilter = {
    is?: Prisma.TeamWhereInput | null;
    isNot?: Prisma.TeamWhereInput | null;
};
export type TeamCreateNestedManyWithoutCreatedByInput = {
    create?: Prisma.XOR<Prisma.TeamCreateWithoutCreatedByInput, Prisma.TeamUncheckedCreateWithoutCreatedByInput> | Prisma.TeamCreateWithoutCreatedByInput[] | Prisma.TeamUncheckedCreateWithoutCreatedByInput[];
    connectOrCreate?: Prisma.TeamCreateOrConnectWithoutCreatedByInput | Prisma.TeamCreateOrConnectWithoutCreatedByInput[];
    createMany?: Prisma.TeamCreateManyCreatedByInputEnvelope;
    connect?: Prisma.TeamWhereUniqueInput | Prisma.TeamWhereUniqueInput[];
};
export type TeamUncheckedCreateNestedManyWithoutCreatedByInput = {
    create?: Prisma.XOR<Prisma.TeamCreateWithoutCreatedByInput, Prisma.TeamUncheckedCreateWithoutCreatedByInput> | Prisma.TeamCreateWithoutCreatedByInput[] | Prisma.TeamUncheckedCreateWithoutCreatedByInput[];
    connectOrCreate?: Prisma.TeamCreateOrConnectWithoutCreatedByInput | Prisma.TeamCreateOrConnectWithoutCreatedByInput[];
    createMany?: Prisma.TeamCreateManyCreatedByInputEnvelope;
    connect?: Prisma.TeamWhereUniqueInput | Prisma.TeamWhereUniqueInput[];
};
export type TeamUpdateManyWithoutCreatedByNestedInput = {
    create?: Prisma.XOR<Prisma.TeamCreateWithoutCreatedByInput, Prisma.TeamUncheckedCreateWithoutCreatedByInput> | Prisma.TeamCreateWithoutCreatedByInput[] | Prisma.TeamUncheckedCreateWithoutCreatedByInput[];
    connectOrCreate?: Prisma.TeamCreateOrConnectWithoutCreatedByInput | Prisma.TeamCreateOrConnectWithoutCreatedByInput[];
    upsert?: Prisma.TeamUpsertWithWhereUniqueWithoutCreatedByInput | Prisma.TeamUpsertWithWhereUniqueWithoutCreatedByInput[];
    createMany?: Prisma.TeamCreateManyCreatedByInputEnvelope;
    set?: Prisma.TeamWhereUniqueInput | Prisma.TeamWhereUniqueInput[];
    disconnect?: Prisma.TeamWhereUniqueInput | Prisma.TeamWhereUniqueInput[];
    delete?: Prisma.TeamWhereUniqueInput | Prisma.TeamWhereUniqueInput[];
    connect?: Prisma.TeamWhereUniqueInput | Prisma.TeamWhereUniqueInput[];
    update?: Prisma.TeamUpdateWithWhereUniqueWithoutCreatedByInput | Prisma.TeamUpdateWithWhereUniqueWithoutCreatedByInput[];
    updateMany?: Prisma.TeamUpdateManyWithWhereWithoutCreatedByInput | Prisma.TeamUpdateManyWithWhereWithoutCreatedByInput[];
    deleteMany?: Prisma.TeamScalarWhereInput | Prisma.TeamScalarWhereInput[];
};
export type TeamUncheckedUpdateManyWithoutCreatedByNestedInput = {
    create?: Prisma.XOR<Prisma.TeamCreateWithoutCreatedByInput, Prisma.TeamUncheckedCreateWithoutCreatedByInput> | Prisma.TeamCreateWithoutCreatedByInput[] | Prisma.TeamUncheckedCreateWithoutCreatedByInput[];
    connectOrCreate?: Prisma.TeamCreateOrConnectWithoutCreatedByInput | Prisma.TeamCreateOrConnectWithoutCreatedByInput[];
    upsert?: Prisma.TeamUpsertWithWhereUniqueWithoutCreatedByInput | Prisma.TeamUpsertWithWhereUniqueWithoutCreatedByInput[];
    createMany?: Prisma.TeamCreateManyCreatedByInputEnvelope;
    set?: Prisma.TeamWhereUniqueInput | Prisma.TeamWhereUniqueInput[];
    disconnect?: Prisma.TeamWhereUniqueInput | Prisma.TeamWhereUniqueInput[];
    delete?: Prisma.TeamWhereUniqueInput | Prisma.TeamWhereUniqueInput[];
    connect?: Prisma.TeamWhereUniqueInput | Prisma.TeamWhereUniqueInput[];
    update?: Prisma.TeamUpdateWithWhereUniqueWithoutCreatedByInput | Prisma.TeamUpdateWithWhereUniqueWithoutCreatedByInput[];
    updateMany?: Prisma.TeamUpdateManyWithWhereWithoutCreatedByInput | Prisma.TeamUpdateManyWithWhereWithoutCreatedByInput[];
    deleteMany?: Prisma.TeamScalarWhereInput | Prisma.TeamScalarWhereInput[];
};
export type TeamCreateNestedOneWithoutMembersInput = {
    create?: Prisma.XOR<Prisma.TeamCreateWithoutMembersInput, Prisma.TeamUncheckedCreateWithoutMembersInput>;
    connectOrCreate?: Prisma.TeamCreateOrConnectWithoutMembersInput;
    connect?: Prisma.TeamWhereUniqueInput;
};
export type TeamUpdateOneRequiredWithoutMembersNestedInput = {
    create?: Prisma.XOR<Prisma.TeamCreateWithoutMembersInput, Prisma.TeamUncheckedCreateWithoutMembersInput>;
    connectOrCreate?: Prisma.TeamCreateOrConnectWithoutMembersInput;
    upsert?: Prisma.TeamUpsertWithoutMembersInput;
    connect?: Prisma.TeamWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TeamUpdateToOneWithWhereWithoutMembersInput, Prisma.TeamUpdateWithoutMembersInput>, Prisma.TeamUncheckedUpdateWithoutMembersInput>;
};
export type TeamCreateNestedOneWithoutInvitesInput = {
    create?: Prisma.XOR<Prisma.TeamCreateWithoutInvitesInput, Prisma.TeamUncheckedCreateWithoutInvitesInput>;
    connectOrCreate?: Prisma.TeamCreateOrConnectWithoutInvitesInput;
    connect?: Prisma.TeamWhereUniqueInput;
};
export type TeamUpdateOneRequiredWithoutInvitesNestedInput = {
    create?: Prisma.XOR<Prisma.TeamCreateWithoutInvitesInput, Prisma.TeamUncheckedCreateWithoutInvitesInput>;
    connectOrCreate?: Prisma.TeamCreateOrConnectWithoutInvitesInput;
    upsert?: Prisma.TeamUpsertWithoutInvitesInput;
    connect?: Prisma.TeamWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TeamUpdateToOneWithWhereWithoutInvitesInput, Prisma.TeamUpdateWithoutInvitesInput>, Prisma.TeamUncheckedUpdateWithoutInvitesInput>;
};
export type TeamCreateNestedOneWithoutFilesInput = {
    create?: Prisma.XOR<Prisma.TeamCreateWithoutFilesInput, Prisma.TeamUncheckedCreateWithoutFilesInput>;
    connectOrCreate?: Prisma.TeamCreateOrConnectWithoutFilesInput;
    connect?: Prisma.TeamWhereUniqueInput;
};
export type TeamUpdateOneRequiredWithoutFilesNestedInput = {
    create?: Prisma.XOR<Prisma.TeamCreateWithoutFilesInput, Prisma.TeamUncheckedCreateWithoutFilesInput>;
    connectOrCreate?: Prisma.TeamCreateOrConnectWithoutFilesInput;
    upsert?: Prisma.TeamUpsertWithoutFilesInput;
    connect?: Prisma.TeamWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TeamUpdateToOneWithWhereWithoutFilesInput, Prisma.TeamUpdateWithoutFilesInput>, Prisma.TeamUncheckedUpdateWithoutFilesInput>;
};
export type TeamCreateNestedOneWithoutNotificationInput = {
    create?: Prisma.XOR<Prisma.TeamCreateWithoutNotificationInput, Prisma.TeamUncheckedCreateWithoutNotificationInput>;
    connectOrCreate?: Prisma.TeamCreateOrConnectWithoutNotificationInput;
    connect?: Prisma.TeamWhereUniqueInput;
};
export type TeamUpdateOneWithoutNotificationNestedInput = {
    create?: Prisma.XOR<Prisma.TeamCreateWithoutNotificationInput, Prisma.TeamUncheckedCreateWithoutNotificationInput>;
    connectOrCreate?: Prisma.TeamCreateOrConnectWithoutNotificationInput;
    upsert?: Prisma.TeamUpsertWithoutNotificationInput;
    disconnect?: Prisma.TeamWhereInput | boolean;
    delete?: Prisma.TeamWhereInput | boolean;
    connect?: Prisma.TeamWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TeamUpdateToOneWithWhereWithoutNotificationInput, Prisma.TeamUpdateWithoutNotificationInput>, Prisma.TeamUncheckedUpdateWithoutNotificationInput>;
};
export type TeamCreateNestedOneWithoutMeetingsInput = {
    create?: Prisma.XOR<Prisma.TeamCreateWithoutMeetingsInput, Prisma.TeamUncheckedCreateWithoutMeetingsInput>;
    connectOrCreate?: Prisma.TeamCreateOrConnectWithoutMeetingsInput;
    connect?: Prisma.TeamWhereUniqueInput;
};
export type TeamUpdateOneRequiredWithoutMeetingsNestedInput = {
    create?: Prisma.XOR<Prisma.TeamCreateWithoutMeetingsInput, Prisma.TeamUncheckedCreateWithoutMeetingsInput>;
    connectOrCreate?: Prisma.TeamCreateOrConnectWithoutMeetingsInput;
    upsert?: Prisma.TeamUpsertWithoutMeetingsInput;
    connect?: Prisma.TeamWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TeamUpdateToOneWithWhereWithoutMeetingsInput, Prisma.TeamUpdateWithoutMeetingsInput>, Prisma.TeamUncheckedUpdateWithoutMeetingsInput>;
};
export type TeamCreateNestedOneWithoutTaskInput = {
    create?: Prisma.XOR<Prisma.TeamCreateWithoutTaskInput, Prisma.TeamUncheckedCreateWithoutTaskInput>;
    connectOrCreate?: Prisma.TeamCreateOrConnectWithoutTaskInput;
    connect?: Prisma.TeamWhereUniqueInput;
};
export type TeamUpdateOneRequiredWithoutTaskNestedInput = {
    create?: Prisma.XOR<Prisma.TeamCreateWithoutTaskInput, Prisma.TeamUncheckedCreateWithoutTaskInput>;
    connectOrCreate?: Prisma.TeamCreateOrConnectWithoutTaskInput;
    upsert?: Prisma.TeamUpsertWithoutTaskInput;
    connect?: Prisma.TeamWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.TeamUpdateToOneWithWhereWithoutTaskInput, Prisma.TeamUpdateWithoutTaskInput>, Prisma.TeamUncheckedUpdateWithoutTaskInput>;
};
export type TeamCreateWithoutCreatedByInput = {
    id?: string;
    name: string;
    createdAt?: Date | string;
    description?: string | null;
    files?: Prisma.FileCreateNestedManyWithoutTeamInput;
    invites?: Prisma.InviteCreateNestedManyWithoutTeamInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutTeamInput;
    Notification?: Prisma.NotificationCreateNestedManyWithoutTeamInput;
    Task?: Prisma.TaskCreateNestedManyWithoutTeamInput;
    members?: Prisma.TeamMemberCreateNestedManyWithoutTeamInput;
};
export type TeamUncheckedCreateWithoutCreatedByInput = {
    id?: string;
    name: string;
    createdAt?: Date | string;
    description?: string | null;
    files?: Prisma.FileUncheckedCreateNestedManyWithoutTeamInput;
    invites?: Prisma.InviteUncheckedCreateNestedManyWithoutTeamInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutTeamInput;
    Notification?: Prisma.NotificationUncheckedCreateNestedManyWithoutTeamInput;
    Task?: Prisma.TaskUncheckedCreateNestedManyWithoutTeamInput;
    members?: Prisma.TeamMemberUncheckedCreateNestedManyWithoutTeamInput;
};
export type TeamCreateOrConnectWithoutCreatedByInput = {
    where: Prisma.TeamWhereUniqueInput;
    create: Prisma.XOR<Prisma.TeamCreateWithoutCreatedByInput, Prisma.TeamUncheckedCreateWithoutCreatedByInput>;
};
export type TeamCreateManyCreatedByInputEnvelope = {
    data: Prisma.TeamCreateManyCreatedByInput | Prisma.TeamCreateManyCreatedByInput[];
    skipDuplicates?: boolean;
};
export type TeamUpsertWithWhereUniqueWithoutCreatedByInput = {
    where: Prisma.TeamWhereUniqueInput;
    update: Prisma.XOR<Prisma.TeamUpdateWithoutCreatedByInput, Prisma.TeamUncheckedUpdateWithoutCreatedByInput>;
    create: Prisma.XOR<Prisma.TeamCreateWithoutCreatedByInput, Prisma.TeamUncheckedCreateWithoutCreatedByInput>;
};
export type TeamUpdateWithWhereUniqueWithoutCreatedByInput = {
    where: Prisma.TeamWhereUniqueInput;
    data: Prisma.XOR<Prisma.TeamUpdateWithoutCreatedByInput, Prisma.TeamUncheckedUpdateWithoutCreatedByInput>;
};
export type TeamUpdateManyWithWhereWithoutCreatedByInput = {
    where: Prisma.TeamScalarWhereInput;
    data: Prisma.XOR<Prisma.TeamUpdateManyMutationInput, Prisma.TeamUncheckedUpdateManyWithoutCreatedByInput>;
};
export type TeamScalarWhereInput = {
    AND?: Prisma.TeamScalarWhereInput | Prisma.TeamScalarWhereInput[];
    OR?: Prisma.TeamScalarWhereInput[];
    NOT?: Prisma.TeamScalarWhereInput | Prisma.TeamScalarWhereInput[];
    id?: Prisma.StringFilter<"Team"> | string;
    name?: Prisma.StringFilter<"Team"> | string;
    userId?: Prisma.StringFilter<"Team"> | string;
    createdAt?: Prisma.DateTimeFilter<"Team"> | Date | string;
    description?: Prisma.StringNullableFilter<"Team"> | string | null;
};
export type TeamCreateWithoutMembersInput = {
    id?: string;
    name: string;
    createdAt?: Date | string;
    description?: string | null;
    files?: Prisma.FileCreateNestedManyWithoutTeamInput;
    invites?: Prisma.InviteCreateNestedManyWithoutTeamInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutTeamInput;
    Notification?: Prisma.NotificationCreateNestedManyWithoutTeamInput;
    Task?: Prisma.TaskCreateNestedManyWithoutTeamInput;
    createdBy: Prisma.UserCreateNestedOneWithoutCreatedTeamsInput;
};
export type TeamUncheckedCreateWithoutMembersInput = {
    id?: string;
    name: string;
    userId: string;
    createdAt?: Date | string;
    description?: string | null;
    files?: Prisma.FileUncheckedCreateNestedManyWithoutTeamInput;
    invites?: Prisma.InviteUncheckedCreateNestedManyWithoutTeamInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutTeamInput;
    Notification?: Prisma.NotificationUncheckedCreateNestedManyWithoutTeamInput;
    Task?: Prisma.TaskUncheckedCreateNestedManyWithoutTeamInput;
};
export type TeamCreateOrConnectWithoutMembersInput = {
    where: Prisma.TeamWhereUniqueInput;
    create: Prisma.XOR<Prisma.TeamCreateWithoutMembersInput, Prisma.TeamUncheckedCreateWithoutMembersInput>;
};
export type TeamUpsertWithoutMembersInput = {
    update: Prisma.XOR<Prisma.TeamUpdateWithoutMembersInput, Prisma.TeamUncheckedUpdateWithoutMembersInput>;
    create: Prisma.XOR<Prisma.TeamCreateWithoutMembersInput, Prisma.TeamUncheckedCreateWithoutMembersInput>;
    where?: Prisma.TeamWhereInput;
};
export type TeamUpdateToOneWithWhereWithoutMembersInput = {
    where?: Prisma.TeamWhereInput;
    data: Prisma.XOR<Prisma.TeamUpdateWithoutMembersInput, Prisma.TeamUncheckedUpdateWithoutMembersInput>;
};
export type TeamUpdateWithoutMembersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    files?: Prisma.FileUpdateManyWithoutTeamNestedInput;
    invites?: Prisma.InviteUpdateManyWithoutTeamNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutTeamNestedInput;
    Notification?: Prisma.NotificationUpdateManyWithoutTeamNestedInput;
    Task?: Prisma.TaskUpdateManyWithoutTeamNestedInput;
    createdBy?: Prisma.UserUpdateOneRequiredWithoutCreatedTeamsNestedInput;
};
export type TeamUncheckedUpdateWithoutMembersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    files?: Prisma.FileUncheckedUpdateManyWithoutTeamNestedInput;
    invites?: Prisma.InviteUncheckedUpdateManyWithoutTeamNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutTeamNestedInput;
    Notification?: Prisma.NotificationUncheckedUpdateManyWithoutTeamNestedInput;
    Task?: Prisma.TaskUncheckedUpdateManyWithoutTeamNestedInput;
};
export type TeamCreateWithoutInvitesInput = {
    id?: string;
    name: string;
    createdAt?: Date | string;
    description?: string | null;
    files?: Prisma.FileCreateNestedManyWithoutTeamInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutTeamInput;
    Notification?: Prisma.NotificationCreateNestedManyWithoutTeamInput;
    Task?: Prisma.TaskCreateNestedManyWithoutTeamInput;
    createdBy: Prisma.UserCreateNestedOneWithoutCreatedTeamsInput;
    members?: Prisma.TeamMemberCreateNestedManyWithoutTeamInput;
};
export type TeamUncheckedCreateWithoutInvitesInput = {
    id?: string;
    name: string;
    userId: string;
    createdAt?: Date | string;
    description?: string | null;
    files?: Prisma.FileUncheckedCreateNestedManyWithoutTeamInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutTeamInput;
    Notification?: Prisma.NotificationUncheckedCreateNestedManyWithoutTeamInput;
    Task?: Prisma.TaskUncheckedCreateNestedManyWithoutTeamInput;
    members?: Prisma.TeamMemberUncheckedCreateNestedManyWithoutTeamInput;
};
export type TeamCreateOrConnectWithoutInvitesInput = {
    where: Prisma.TeamWhereUniqueInput;
    create: Prisma.XOR<Prisma.TeamCreateWithoutInvitesInput, Prisma.TeamUncheckedCreateWithoutInvitesInput>;
};
export type TeamUpsertWithoutInvitesInput = {
    update: Prisma.XOR<Prisma.TeamUpdateWithoutInvitesInput, Prisma.TeamUncheckedUpdateWithoutInvitesInput>;
    create: Prisma.XOR<Prisma.TeamCreateWithoutInvitesInput, Prisma.TeamUncheckedCreateWithoutInvitesInput>;
    where?: Prisma.TeamWhereInput;
};
export type TeamUpdateToOneWithWhereWithoutInvitesInput = {
    where?: Prisma.TeamWhereInput;
    data: Prisma.XOR<Prisma.TeamUpdateWithoutInvitesInput, Prisma.TeamUncheckedUpdateWithoutInvitesInput>;
};
export type TeamUpdateWithoutInvitesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    files?: Prisma.FileUpdateManyWithoutTeamNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutTeamNestedInput;
    Notification?: Prisma.NotificationUpdateManyWithoutTeamNestedInput;
    Task?: Prisma.TaskUpdateManyWithoutTeamNestedInput;
    createdBy?: Prisma.UserUpdateOneRequiredWithoutCreatedTeamsNestedInput;
    members?: Prisma.TeamMemberUpdateManyWithoutTeamNestedInput;
};
export type TeamUncheckedUpdateWithoutInvitesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    files?: Prisma.FileUncheckedUpdateManyWithoutTeamNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutTeamNestedInput;
    Notification?: Prisma.NotificationUncheckedUpdateManyWithoutTeamNestedInput;
    Task?: Prisma.TaskUncheckedUpdateManyWithoutTeamNestedInput;
    members?: Prisma.TeamMemberUncheckedUpdateManyWithoutTeamNestedInput;
};
export type TeamCreateWithoutFilesInput = {
    id?: string;
    name: string;
    createdAt?: Date | string;
    description?: string | null;
    invites?: Prisma.InviteCreateNestedManyWithoutTeamInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutTeamInput;
    Notification?: Prisma.NotificationCreateNestedManyWithoutTeamInput;
    Task?: Prisma.TaskCreateNestedManyWithoutTeamInput;
    createdBy: Prisma.UserCreateNestedOneWithoutCreatedTeamsInput;
    members?: Prisma.TeamMemberCreateNestedManyWithoutTeamInput;
};
export type TeamUncheckedCreateWithoutFilesInput = {
    id?: string;
    name: string;
    userId: string;
    createdAt?: Date | string;
    description?: string | null;
    invites?: Prisma.InviteUncheckedCreateNestedManyWithoutTeamInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutTeamInput;
    Notification?: Prisma.NotificationUncheckedCreateNestedManyWithoutTeamInput;
    Task?: Prisma.TaskUncheckedCreateNestedManyWithoutTeamInput;
    members?: Prisma.TeamMemberUncheckedCreateNestedManyWithoutTeamInput;
};
export type TeamCreateOrConnectWithoutFilesInput = {
    where: Prisma.TeamWhereUniqueInput;
    create: Prisma.XOR<Prisma.TeamCreateWithoutFilesInput, Prisma.TeamUncheckedCreateWithoutFilesInput>;
};
export type TeamUpsertWithoutFilesInput = {
    update: Prisma.XOR<Prisma.TeamUpdateWithoutFilesInput, Prisma.TeamUncheckedUpdateWithoutFilesInput>;
    create: Prisma.XOR<Prisma.TeamCreateWithoutFilesInput, Prisma.TeamUncheckedCreateWithoutFilesInput>;
    where?: Prisma.TeamWhereInput;
};
export type TeamUpdateToOneWithWhereWithoutFilesInput = {
    where?: Prisma.TeamWhereInput;
    data: Prisma.XOR<Prisma.TeamUpdateWithoutFilesInput, Prisma.TeamUncheckedUpdateWithoutFilesInput>;
};
export type TeamUpdateWithoutFilesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    invites?: Prisma.InviteUpdateManyWithoutTeamNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutTeamNestedInput;
    Notification?: Prisma.NotificationUpdateManyWithoutTeamNestedInput;
    Task?: Prisma.TaskUpdateManyWithoutTeamNestedInput;
    createdBy?: Prisma.UserUpdateOneRequiredWithoutCreatedTeamsNestedInput;
    members?: Prisma.TeamMemberUpdateManyWithoutTeamNestedInput;
};
export type TeamUncheckedUpdateWithoutFilesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    invites?: Prisma.InviteUncheckedUpdateManyWithoutTeamNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutTeamNestedInput;
    Notification?: Prisma.NotificationUncheckedUpdateManyWithoutTeamNestedInput;
    Task?: Prisma.TaskUncheckedUpdateManyWithoutTeamNestedInput;
    members?: Prisma.TeamMemberUncheckedUpdateManyWithoutTeamNestedInput;
};
export type TeamCreateWithoutNotificationInput = {
    id?: string;
    name: string;
    createdAt?: Date | string;
    description?: string | null;
    files?: Prisma.FileCreateNestedManyWithoutTeamInput;
    invites?: Prisma.InviteCreateNestedManyWithoutTeamInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutTeamInput;
    Task?: Prisma.TaskCreateNestedManyWithoutTeamInput;
    createdBy: Prisma.UserCreateNestedOneWithoutCreatedTeamsInput;
    members?: Prisma.TeamMemberCreateNestedManyWithoutTeamInput;
};
export type TeamUncheckedCreateWithoutNotificationInput = {
    id?: string;
    name: string;
    userId: string;
    createdAt?: Date | string;
    description?: string | null;
    files?: Prisma.FileUncheckedCreateNestedManyWithoutTeamInput;
    invites?: Prisma.InviteUncheckedCreateNestedManyWithoutTeamInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutTeamInput;
    Task?: Prisma.TaskUncheckedCreateNestedManyWithoutTeamInput;
    members?: Prisma.TeamMemberUncheckedCreateNestedManyWithoutTeamInput;
};
export type TeamCreateOrConnectWithoutNotificationInput = {
    where: Prisma.TeamWhereUniqueInput;
    create: Prisma.XOR<Prisma.TeamCreateWithoutNotificationInput, Prisma.TeamUncheckedCreateWithoutNotificationInput>;
};
export type TeamUpsertWithoutNotificationInput = {
    update: Prisma.XOR<Prisma.TeamUpdateWithoutNotificationInput, Prisma.TeamUncheckedUpdateWithoutNotificationInput>;
    create: Prisma.XOR<Prisma.TeamCreateWithoutNotificationInput, Prisma.TeamUncheckedCreateWithoutNotificationInput>;
    where?: Prisma.TeamWhereInput;
};
export type TeamUpdateToOneWithWhereWithoutNotificationInput = {
    where?: Prisma.TeamWhereInput;
    data: Prisma.XOR<Prisma.TeamUpdateWithoutNotificationInput, Prisma.TeamUncheckedUpdateWithoutNotificationInput>;
};
export type TeamUpdateWithoutNotificationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    files?: Prisma.FileUpdateManyWithoutTeamNestedInput;
    invites?: Prisma.InviteUpdateManyWithoutTeamNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutTeamNestedInput;
    Task?: Prisma.TaskUpdateManyWithoutTeamNestedInput;
    createdBy?: Prisma.UserUpdateOneRequiredWithoutCreatedTeamsNestedInput;
    members?: Prisma.TeamMemberUpdateManyWithoutTeamNestedInput;
};
export type TeamUncheckedUpdateWithoutNotificationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    files?: Prisma.FileUncheckedUpdateManyWithoutTeamNestedInput;
    invites?: Prisma.InviteUncheckedUpdateManyWithoutTeamNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutTeamNestedInput;
    Task?: Prisma.TaskUncheckedUpdateManyWithoutTeamNestedInput;
    members?: Prisma.TeamMemberUncheckedUpdateManyWithoutTeamNestedInput;
};
export type TeamCreateWithoutMeetingsInput = {
    id?: string;
    name: string;
    createdAt?: Date | string;
    description?: string | null;
    files?: Prisma.FileCreateNestedManyWithoutTeamInput;
    invites?: Prisma.InviteCreateNestedManyWithoutTeamInput;
    Notification?: Prisma.NotificationCreateNestedManyWithoutTeamInput;
    Task?: Prisma.TaskCreateNestedManyWithoutTeamInput;
    createdBy: Prisma.UserCreateNestedOneWithoutCreatedTeamsInput;
    members?: Prisma.TeamMemberCreateNestedManyWithoutTeamInput;
};
export type TeamUncheckedCreateWithoutMeetingsInput = {
    id?: string;
    name: string;
    userId: string;
    createdAt?: Date | string;
    description?: string | null;
    files?: Prisma.FileUncheckedCreateNestedManyWithoutTeamInput;
    invites?: Prisma.InviteUncheckedCreateNestedManyWithoutTeamInput;
    Notification?: Prisma.NotificationUncheckedCreateNestedManyWithoutTeamInput;
    Task?: Prisma.TaskUncheckedCreateNestedManyWithoutTeamInput;
    members?: Prisma.TeamMemberUncheckedCreateNestedManyWithoutTeamInput;
};
export type TeamCreateOrConnectWithoutMeetingsInput = {
    where: Prisma.TeamWhereUniqueInput;
    create: Prisma.XOR<Prisma.TeamCreateWithoutMeetingsInput, Prisma.TeamUncheckedCreateWithoutMeetingsInput>;
};
export type TeamUpsertWithoutMeetingsInput = {
    update: Prisma.XOR<Prisma.TeamUpdateWithoutMeetingsInput, Prisma.TeamUncheckedUpdateWithoutMeetingsInput>;
    create: Prisma.XOR<Prisma.TeamCreateWithoutMeetingsInput, Prisma.TeamUncheckedCreateWithoutMeetingsInput>;
    where?: Prisma.TeamWhereInput;
};
export type TeamUpdateToOneWithWhereWithoutMeetingsInput = {
    where?: Prisma.TeamWhereInput;
    data: Prisma.XOR<Prisma.TeamUpdateWithoutMeetingsInput, Prisma.TeamUncheckedUpdateWithoutMeetingsInput>;
};
export type TeamUpdateWithoutMeetingsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    files?: Prisma.FileUpdateManyWithoutTeamNestedInput;
    invites?: Prisma.InviteUpdateManyWithoutTeamNestedInput;
    Notification?: Prisma.NotificationUpdateManyWithoutTeamNestedInput;
    Task?: Prisma.TaskUpdateManyWithoutTeamNestedInput;
    createdBy?: Prisma.UserUpdateOneRequiredWithoutCreatedTeamsNestedInput;
    members?: Prisma.TeamMemberUpdateManyWithoutTeamNestedInput;
};
export type TeamUncheckedUpdateWithoutMeetingsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    files?: Prisma.FileUncheckedUpdateManyWithoutTeamNestedInput;
    invites?: Prisma.InviteUncheckedUpdateManyWithoutTeamNestedInput;
    Notification?: Prisma.NotificationUncheckedUpdateManyWithoutTeamNestedInput;
    Task?: Prisma.TaskUncheckedUpdateManyWithoutTeamNestedInput;
    members?: Prisma.TeamMemberUncheckedUpdateManyWithoutTeamNestedInput;
};
export type TeamCreateWithoutTaskInput = {
    id?: string;
    name: string;
    createdAt?: Date | string;
    description?: string | null;
    files?: Prisma.FileCreateNestedManyWithoutTeamInput;
    invites?: Prisma.InviteCreateNestedManyWithoutTeamInput;
    meetings?: Prisma.MeetingCreateNestedManyWithoutTeamInput;
    Notification?: Prisma.NotificationCreateNestedManyWithoutTeamInput;
    createdBy: Prisma.UserCreateNestedOneWithoutCreatedTeamsInput;
    members?: Prisma.TeamMemberCreateNestedManyWithoutTeamInput;
};
export type TeamUncheckedCreateWithoutTaskInput = {
    id?: string;
    name: string;
    userId: string;
    createdAt?: Date | string;
    description?: string | null;
    files?: Prisma.FileUncheckedCreateNestedManyWithoutTeamInput;
    invites?: Prisma.InviteUncheckedCreateNestedManyWithoutTeamInput;
    meetings?: Prisma.MeetingUncheckedCreateNestedManyWithoutTeamInput;
    Notification?: Prisma.NotificationUncheckedCreateNestedManyWithoutTeamInput;
    members?: Prisma.TeamMemberUncheckedCreateNestedManyWithoutTeamInput;
};
export type TeamCreateOrConnectWithoutTaskInput = {
    where: Prisma.TeamWhereUniqueInput;
    create: Prisma.XOR<Prisma.TeamCreateWithoutTaskInput, Prisma.TeamUncheckedCreateWithoutTaskInput>;
};
export type TeamUpsertWithoutTaskInput = {
    update: Prisma.XOR<Prisma.TeamUpdateWithoutTaskInput, Prisma.TeamUncheckedUpdateWithoutTaskInput>;
    create: Prisma.XOR<Prisma.TeamCreateWithoutTaskInput, Prisma.TeamUncheckedCreateWithoutTaskInput>;
    where?: Prisma.TeamWhereInput;
};
export type TeamUpdateToOneWithWhereWithoutTaskInput = {
    where?: Prisma.TeamWhereInput;
    data: Prisma.XOR<Prisma.TeamUpdateWithoutTaskInput, Prisma.TeamUncheckedUpdateWithoutTaskInput>;
};
export type TeamUpdateWithoutTaskInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    files?: Prisma.FileUpdateManyWithoutTeamNestedInput;
    invites?: Prisma.InviteUpdateManyWithoutTeamNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutTeamNestedInput;
    Notification?: Prisma.NotificationUpdateManyWithoutTeamNestedInput;
    createdBy?: Prisma.UserUpdateOneRequiredWithoutCreatedTeamsNestedInput;
    members?: Prisma.TeamMemberUpdateManyWithoutTeamNestedInput;
};
export type TeamUncheckedUpdateWithoutTaskInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    files?: Prisma.FileUncheckedUpdateManyWithoutTeamNestedInput;
    invites?: Prisma.InviteUncheckedUpdateManyWithoutTeamNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutTeamNestedInput;
    Notification?: Prisma.NotificationUncheckedUpdateManyWithoutTeamNestedInput;
    members?: Prisma.TeamMemberUncheckedUpdateManyWithoutTeamNestedInput;
};
export type TeamCreateManyCreatedByInput = {
    id?: string;
    name: string;
    createdAt?: Date | string;
    description?: string | null;
};
export type TeamUpdateWithoutCreatedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    files?: Prisma.FileUpdateManyWithoutTeamNestedInput;
    invites?: Prisma.InviteUpdateManyWithoutTeamNestedInput;
    meetings?: Prisma.MeetingUpdateManyWithoutTeamNestedInput;
    Notification?: Prisma.NotificationUpdateManyWithoutTeamNestedInput;
    Task?: Prisma.TaskUpdateManyWithoutTeamNestedInput;
    members?: Prisma.TeamMemberUpdateManyWithoutTeamNestedInput;
};
export type TeamUncheckedUpdateWithoutCreatedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    files?: Prisma.FileUncheckedUpdateManyWithoutTeamNestedInput;
    invites?: Prisma.InviteUncheckedUpdateManyWithoutTeamNestedInput;
    meetings?: Prisma.MeetingUncheckedUpdateManyWithoutTeamNestedInput;
    Notification?: Prisma.NotificationUncheckedUpdateManyWithoutTeamNestedInput;
    Task?: Prisma.TaskUncheckedUpdateManyWithoutTeamNestedInput;
    members?: Prisma.TeamMemberUncheckedUpdateManyWithoutTeamNestedInput;
};
export type TeamUncheckedUpdateManyWithoutCreatedByInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    description?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
/**
 * Count Type TeamCountOutputType
 */
export type TeamCountOutputType = {
    files: number;
    invites: number;
    meetings: number;
    Notification: number;
    Task: number;
    members: number;
};
export type TeamCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    files?: boolean | TeamCountOutputTypeCountFilesArgs;
    invites?: boolean | TeamCountOutputTypeCountInvitesArgs;
    meetings?: boolean | TeamCountOutputTypeCountMeetingsArgs;
    Notification?: boolean | TeamCountOutputTypeCountNotificationArgs;
    Task?: boolean | TeamCountOutputTypeCountTaskArgs;
    members?: boolean | TeamCountOutputTypeCountMembersArgs;
};
/**
 * TeamCountOutputType without action
 */
export type TeamCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamCountOutputType
     */
    select?: Prisma.TeamCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * TeamCountOutputType without action
 */
export type TeamCountOutputTypeCountFilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FileWhereInput;
};
/**
 * TeamCountOutputType without action
 */
export type TeamCountOutputTypeCountInvitesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.InviteWhereInput;
};
/**
 * TeamCountOutputType without action
 */
export type TeamCountOutputTypeCountMeetingsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.MeetingWhereInput;
};
/**
 * TeamCountOutputType without action
 */
export type TeamCountOutputTypeCountNotificationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.NotificationWhereInput;
};
/**
 * TeamCountOutputType without action
 */
export type TeamCountOutputTypeCountTaskArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TaskWhereInput;
};
/**
 * TeamCountOutputType without action
 */
export type TeamCountOutputTypeCountMembersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TeamMemberWhereInput;
};
export type TeamSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    userId?: boolean;
    createdAt?: boolean;
    description?: boolean;
    files?: boolean | Prisma.Team$filesArgs<ExtArgs>;
    invites?: boolean | Prisma.Team$invitesArgs<ExtArgs>;
    meetings?: boolean | Prisma.Team$meetingsArgs<ExtArgs>;
    Notification?: boolean | Prisma.Team$NotificationArgs<ExtArgs>;
    Task?: boolean | Prisma.Team$TaskArgs<ExtArgs>;
    createdBy?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    members?: boolean | Prisma.Team$membersArgs<ExtArgs>;
    _count?: boolean | Prisma.TeamCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["team"]>;
export type TeamSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    userId?: boolean;
    createdAt?: boolean;
    description?: boolean;
    createdBy?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["team"]>;
export type TeamSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    userId?: boolean;
    createdAt?: boolean;
    description?: boolean;
    createdBy?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["team"]>;
export type TeamSelectScalar = {
    id?: boolean;
    name?: boolean;
    userId?: boolean;
    createdAt?: boolean;
    description?: boolean;
};
export type TeamOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "userId" | "createdAt" | "description", ExtArgs["result"]["team"]>;
export type TeamInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    files?: boolean | Prisma.Team$filesArgs<ExtArgs>;
    invites?: boolean | Prisma.Team$invitesArgs<ExtArgs>;
    meetings?: boolean | Prisma.Team$meetingsArgs<ExtArgs>;
    Notification?: boolean | Prisma.Team$NotificationArgs<ExtArgs>;
    Task?: boolean | Prisma.Team$TaskArgs<ExtArgs>;
    createdBy?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    members?: boolean | Prisma.Team$membersArgs<ExtArgs>;
    _count?: boolean | Prisma.TeamCountOutputTypeDefaultArgs<ExtArgs>;
};
export type TeamIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    createdBy?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type TeamIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    createdBy?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $TeamPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Team";
    objects: {
        files: Prisma.$FilePayload<ExtArgs>[];
        invites: Prisma.$InvitePayload<ExtArgs>[];
        meetings: Prisma.$MeetingPayload<ExtArgs>[];
        Notification: Prisma.$NotificationPayload<ExtArgs>[];
        Task: Prisma.$TaskPayload<ExtArgs>[];
        createdBy: Prisma.$UserPayload<ExtArgs>;
        members: Prisma.$TeamMemberPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        userId: string;
        createdAt: Date;
        description: string | null;
    }, ExtArgs["result"]["team"]>;
    composites: {};
};
export type TeamGetPayload<S extends boolean | null | undefined | TeamDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$TeamPayload, S>;
export type TeamCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<TeamFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: TeamCountAggregateInputType | true;
};
export interface TeamDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Team'];
        meta: {
            name: 'Team';
        };
    };
    /**
     * Find zero or one Team that matches the filter.
     * @param {TeamFindUniqueArgs} args - Arguments to find a Team
     * @example
     * // Get one Team
     * const team = await prisma.team.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TeamFindUniqueArgs>(args: Prisma.SelectSubset<T, TeamFindUniqueArgs<ExtArgs>>): Prisma.Prisma__TeamClient<runtime.Types.Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Team that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TeamFindUniqueOrThrowArgs} args - Arguments to find a Team
     * @example
     * // Get one Team
     * const team = await prisma.team.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TeamFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, TeamFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__TeamClient<runtime.Types.Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Team that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamFindFirstArgs} args - Arguments to find a Team
     * @example
     * // Get one Team
     * const team = await prisma.team.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TeamFindFirstArgs>(args?: Prisma.SelectSubset<T, TeamFindFirstArgs<ExtArgs>>): Prisma.Prisma__TeamClient<runtime.Types.Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Team that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamFindFirstOrThrowArgs} args - Arguments to find a Team
     * @example
     * // Get one Team
     * const team = await prisma.team.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TeamFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, TeamFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__TeamClient<runtime.Types.Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Teams that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Teams
     * const teams = await prisma.team.findMany()
     *
     * // Get first 10 Teams
     * const teams = await prisma.team.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const teamWithIdOnly = await prisma.team.findMany({ select: { id: true } })
     *
     */
    findMany<T extends TeamFindManyArgs>(args?: Prisma.SelectSubset<T, TeamFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Team.
     * @param {TeamCreateArgs} args - Arguments to create a Team.
     * @example
     * // Create one Team
     * const Team = await prisma.team.create({
     *   data: {
     *     // ... data to create a Team
     *   }
     * })
     *
     */
    create<T extends TeamCreateArgs>(args: Prisma.SelectSubset<T, TeamCreateArgs<ExtArgs>>): Prisma.Prisma__TeamClient<runtime.Types.Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Teams.
     * @param {TeamCreateManyArgs} args - Arguments to create many Teams.
     * @example
     * // Create many Teams
     * const team = await prisma.team.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends TeamCreateManyArgs>(args?: Prisma.SelectSubset<T, TeamCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Teams and returns the data saved in the database.
     * @param {TeamCreateManyAndReturnArgs} args - Arguments to create many Teams.
     * @example
     * // Create many Teams
     * const team = await prisma.team.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Teams and only return the `id`
     * const teamWithIdOnly = await prisma.team.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends TeamCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, TeamCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Team.
     * @param {TeamDeleteArgs} args - Arguments to delete one Team.
     * @example
     * // Delete one Team
     * const Team = await prisma.team.delete({
     *   where: {
     *     // ... filter to delete one Team
     *   }
     * })
     *
     */
    delete<T extends TeamDeleteArgs>(args: Prisma.SelectSubset<T, TeamDeleteArgs<ExtArgs>>): Prisma.Prisma__TeamClient<runtime.Types.Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Team.
     * @param {TeamUpdateArgs} args - Arguments to update one Team.
     * @example
     * // Update one Team
     * const team = await prisma.team.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends TeamUpdateArgs>(args: Prisma.SelectSubset<T, TeamUpdateArgs<ExtArgs>>): Prisma.Prisma__TeamClient<runtime.Types.Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Teams.
     * @param {TeamDeleteManyArgs} args - Arguments to filter Teams to delete.
     * @example
     * // Delete a few Teams
     * const { count } = await prisma.team.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends TeamDeleteManyArgs>(args?: Prisma.SelectSubset<T, TeamDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Teams.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Teams
     * const team = await prisma.team.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends TeamUpdateManyArgs>(args: Prisma.SelectSubset<T, TeamUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Teams and returns the data updated in the database.
     * @param {TeamUpdateManyAndReturnArgs} args - Arguments to update many Teams.
     * @example
     * // Update many Teams
     * const team = await prisma.team.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Teams and only return the `id`
     * const teamWithIdOnly = await prisma.team.updateManyAndReturn({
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
    updateManyAndReturn<T extends TeamUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, TeamUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Team.
     * @param {TeamUpsertArgs} args - Arguments to update or create a Team.
     * @example
     * // Update or create a Team
     * const team = await prisma.team.upsert({
     *   create: {
     *     // ... data to create a Team
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Team we want to update
     *   }
     * })
     */
    upsert<T extends TeamUpsertArgs>(args: Prisma.SelectSubset<T, TeamUpsertArgs<ExtArgs>>): Prisma.Prisma__TeamClient<runtime.Types.Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Teams.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamCountArgs} args - Arguments to filter Teams to count.
     * @example
     * // Count the number of Teams
     * const count = await prisma.team.count({
     *   where: {
     *     // ... the filter for the Teams we want to count
     *   }
     * })
    **/
    count<T extends TeamCountArgs>(args?: Prisma.Subset<T, TeamCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], TeamCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Team.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TeamAggregateArgs>(args: Prisma.Subset<T, TeamAggregateArgs>): Prisma.PrismaPromise<GetTeamAggregateType<T>>;
    /**
     * Group by Team.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamGroupByArgs} args - Group by arguments.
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
    groupBy<T extends TeamGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: TeamGroupByArgs['orderBy'];
    } : {
        orderBy?: TeamGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, TeamGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTeamGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Team model
     */
    readonly fields: TeamFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Team.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__TeamClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    files<T extends Prisma.Team$filesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Team$filesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    invites<T extends Prisma.Team$invitesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Team$invitesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$InvitePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    meetings<T extends Prisma.Team$meetingsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Team$meetingsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MeetingPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    Notification<T extends Prisma.Team$NotificationArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Team$NotificationArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$NotificationPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    Task<T extends Prisma.Team$TaskArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Team$TaskArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TaskPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    createdBy<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    members<T extends Prisma.Team$membersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Team$membersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeamMemberPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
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
 * Fields of the Team model
 */
export interface TeamFieldRefs {
    readonly id: Prisma.FieldRef<"Team", 'String'>;
    readonly name: Prisma.FieldRef<"Team", 'String'>;
    readonly userId: Prisma.FieldRef<"Team", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Team", 'DateTime'>;
    readonly description: Prisma.FieldRef<"Team", 'String'>;
}
/**
 * Team findUnique
 */
export type TeamFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Team to fetch.
     */
    where: Prisma.TeamWhereUniqueInput;
};
/**
 * Team findUniqueOrThrow
 */
export type TeamFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Team to fetch.
     */
    where: Prisma.TeamWhereUniqueInput;
};
/**
 * Team findFirst
 */
export type TeamFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Team to fetch.
     */
    where?: Prisma.TeamWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Teams to fetch.
     */
    orderBy?: Prisma.TeamOrderByWithRelationInput | Prisma.TeamOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Teams.
     */
    cursor?: Prisma.TeamWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Teams from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Teams.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Teams.
     */
    distinct?: Prisma.TeamScalarFieldEnum | Prisma.TeamScalarFieldEnum[];
};
/**
 * Team findFirstOrThrow
 */
export type TeamFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Team to fetch.
     */
    where?: Prisma.TeamWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Teams to fetch.
     */
    orderBy?: Prisma.TeamOrderByWithRelationInput | Prisma.TeamOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Teams.
     */
    cursor?: Prisma.TeamWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Teams from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Teams.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Teams.
     */
    distinct?: Prisma.TeamScalarFieldEnum | Prisma.TeamScalarFieldEnum[];
};
/**
 * Team findMany
 */
export type TeamFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which Teams to fetch.
     */
    where?: Prisma.TeamWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Teams to fetch.
     */
    orderBy?: Prisma.TeamOrderByWithRelationInput | Prisma.TeamOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Teams.
     */
    cursor?: Prisma.TeamWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Teams from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Teams.
     */
    skip?: number;
    distinct?: Prisma.TeamScalarFieldEnum | Prisma.TeamScalarFieldEnum[];
};
/**
 * Team create
 */
export type TeamCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a Team.
     */
    data: Prisma.XOR<Prisma.TeamCreateInput, Prisma.TeamUncheckedCreateInput>;
};
/**
 * Team createMany
 */
export type TeamCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Teams.
     */
    data: Prisma.TeamCreateManyInput | Prisma.TeamCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Team createManyAndReturn
 */
export type TeamCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: Prisma.TeamSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Team
     */
    omit?: Prisma.TeamOmit<ExtArgs> | null;
    /**
     * The data used to create many Teams.
     */
    data: Prisma.TeamCreateManyInput | Prisma.TeamCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TeamIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * Team update
 */
export type TeamUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a Team.
     */
    data: Prisma.XOR<Prisma.TeamUpdateInput, Prisma.TeamUncheckedUpdateInput>;
    /**
     * Choose, which Team to update.
     */
    where: Prisma.TeamWhereUniqueInput;
};
/**
 * Team updateMany
 */
export type TeamUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Teams.
     */
    data: Prisma.XOR<Prisma.TeamUpdateManyMutationInput, Prisma.TeamUncheckedUpdateManyInput>;
    /**
     * Filter which Teams to update
     */
    where?: Prisma.TeamWhereInput;
    /**
     * Limit how many Teams to update.
     */
    limit?: number;
};
/**
 * Team updateManyAndReturn
 */
export type TeamUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Team
     */
    select?: Prisma.TeamSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Team
     */
    omit?: Prisma.TeamOmit<ExtArgs> | null;
    /**
     * The data used to update Teams.
     */
    data: Prisma.XOR<Prisma.TeamUpdateManyMutationInput, Prisma.TeamUncheckedUpdateManyInput>;
    /**
     * Filter which Teams to update
     */
    where?: Prisma.TeamWhereInput;
    /**
     * Limit how many Teams to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TeamIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * Team upsert
 */
export type TeamUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the Team to update in case it exists.
     */
    where: Prisma.TeamWhereUniqueInput;
    /**
     * In case the Team found by the `where` argument doesn't exist, create a new Team with this data.
     */
    create: Prisma.XOR<Prisma.TeamCreateInput, Prisma.TeamUncheckedCreateInput>;
    /**
     * In case the Team was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.TeamUpdateInput, Prisma.TeamUncheckedUpdateInput>;
};
/**
 * Team delete
 */
export type TeamDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which Team to delete.
     */
    where: Prisma.TeamWhereUniqueInput;
};
/**
 * Team deleteMany
 */
export type TeamDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Teams to delete
     */
    where?: Prisma.TeamWhereInput;
    /**
     * Limit how many Teams to delete.
     */
    limit?: number;
};
/**
 * Team.files
 */
export type Team$filesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the File
     */
    select?: Prisma.FileSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the File
     */
    omit?: Prisma.FileOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.FileInclude<ExtArgs> | null;
    where?: Prisma.FileWhereInput;
    orderBy?: Prisma.FileOrderByWithRelationInput | Prisma.FileOrderByWithRelationInput[];
    cursor?: Prisma.FileWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FileScalarFieldEnum | Prisma.FileScalarFieldEnum[];
};
/**
 * Team.invites
 */
export type Team$invitesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Invite
     */
    select?: Prisma.InviteSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Invite
     */
    omit?: Prisma.InviteOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.InviteInclude<ExtArgs> | null;
    where?: Prisma.InviteWhereInput;
    orderBy?: Prisma.InviteOrderByWithRelationInput | Prisma.InviteOrderByWithRelationInput[];
    cursor?: Prisma.InviteWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.InviteScalarFieldEnum | Prisma.InviteScalarFieldEnum[];
};
/**
 * Team.meetings
 */
export type Team$meetingsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Team.Notification
 */
export type Team$NotificationArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Team.Task
 */
export type Team$TaskArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Team.members
 */
export type Team$membersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
 * Team without action
 */
export type TeamDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=Team.d.ts.map