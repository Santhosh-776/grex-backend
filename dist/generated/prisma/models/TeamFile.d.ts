import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model TeamFile
 *
 */
export type TeamFileModel = runtime.Types.Result.DefaultSelection<Prisma.$TeamFilePayload>;
export type AggregateTeamFile = {
    _count: TeamFileCountAggregateOutputType | null;
    _avg: TeamFileAvgAggregateOutputType | null;
    _sum: TeamFileSumAggregateOutputType | null;
    _min: TeamFileMinAggregateOutputType | null;
    _max: TeamFileMaxAggregateOutputType | null;
};
export type TeamFileAvgAggregateOutputType = {
    size: number | null;
};
export type TeamFileSumAggregateOutputType = {
    size: number | null;
};
export type TeamFileMinAggregateOutputType = {
    id: string | null;
    teamId: string | null;
    name: string | null;
    type: string | null;
    size: number | null;
    url: string | null;
    ownerId: string | null;
    uploadedAt: Date | null;
    addedToKnowledgeBase: boolean | null;
};
export type TeamFileMaxAggregateOutputType = {
    id: string | null;
    teamId: string | null;
    name: string | null;
    type: string | null;
    size: number | null;
    url: string | null;
    ownerId: string | null;
    uploadedAt: Date | null;
    addedToKnowledgeBase: boolean | null;
};
export type TeamFileCountAggregateOutputType = {
    id: number;
    teamId: number;
    name: number;
    type: number;
    size: number;
    url: number;
    ownerId: number;
    uploadedAt: number;
    addedToKnowledgeBase: number;
    _all: number;
};
export type TeamFileAvgAggregateInputType = {
    size?: true;
};
export type TeamFileSumAggregateInputType = {
    size?: true;
};
export type TeamFileMinAggregateInputType = {
    id?: true;
    teamId?: true;
    name?: true;
    type?: true;
    size?: true;
    url?: true;
    ownerId?: true;
    uploadedAt?: true;
    addedToKnowledgeBase?: true;
};
export type TeamFileMaxAggregateInputType = {
    id?: true;
    teamId?: true;
    name?: true;
    type?: true;
    size?: true;
    url?: true;
    ownerId?: true;
    uploadedAt?: true;
    addedToKnowledgeBase?: true;
};
export type TeamFileCountAggregateInputType = {
    id?: true;
    teamId?: true;
    name?: true;
    type?: true;
    size?: true;
    url?: true;
    ownerId?: true;
    uploadedAt?: true;
    addedToKnowledgeBase?: true;
    _all?: true;
};
export type TeamFileAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which TeamFile to aggregate.
     */
    where?: Prisma.TeamFileWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TeamFiles to fetch.
     */
    orderBy?: Prisma.TeamFileOrderByWithRelationInput | Prisma.TeamFileOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.TeamFileWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TeamFiles from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TeamFiles.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned TeamFiles
    **/
    _count?: true | TeamFileCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: TeamFileAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: TeamFileSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: TeamFileMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: TeamFileMaxAggregateInputType;
};
export type GetTeamFileAggregateType<T extends TeamFileAggregateArgs> = {
    [P in keyof T & keyof AggregateTeamFile]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateTeamFile[P]> : Prisma.GetScalarType<T[P], AggregateTeamFile[P]>;
};
export type TeamFileGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.TeamFileWhereInput;
    orderBy?: Prisma.TeamFileOrderByWithAggregationInput | Prisma.TeamFileOrderByWithAggregationInput[];
    by: Prisma.TeamFileScalarFieldEnum[] | Prisma.TeamFileScalarFieldEnum;
    having?: Prisma.TeamFileScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: TeamFileCountAggregateInputType | true;
    _avg?: TeamFileAvgAggregateInputType;
    _sum?: TeamFileSumAggregateInputType;
    _min?: TeamFileMinAggregateInputType;
    _max?: TeamFileMaxAggregateInputType;
};
export type TeamFileGroupByOutputType = {
    id: string;
    teamId: string;
    name: string;
    type: string;
    size: number;
    url: string;
    ownerId: string;
    uploadedAt: Date;
    addedToKnowledgeBase: boolean;
    _count: TeamFileCountAggregateOutputType | null;
    _avg: TeamFileAvgAggregateOutputType | null;
    _sum: TeamFileSumAggregateOutputType | null;
    _min: TeamFileMinAggregateOutputType | null;
    _max: TeamFileMaxAggregateOutputType | null;
};
type GetTeamFileGroupByPayload<T extends TeamFileGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<TeamFileGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof TeamFileGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], TeamFileGroupByOutputType[P]> : Prisma.GetScalarType<T[P], TeamFileGroupByOutputType[P]>;
}>>;
export type TeamFileWhereInput = {
    AND?: Prisma.TeamFileWhereInput | Prisma.TeamFileWhereInput[];
    OR?: Prisma.TeamFileWhereInput[];
    NOT?: Prisma.TeamFileWhereInput | Prisma.TeamFileWhereInput[];
    id?: Prisma.StringFilter<"TeamFile"> | string;
    teamId?: Prisma.StringFilter<"TeamFile"> | string;
    name?: Prisma.StringFilter<"TeamFile"> | string;
    type?: Prisma.StringFilter<"TeamFile"> | string;
    size?: Prisma.IntFilter<"TeamFile"> | number;
    url?: Prisma.StringFilter<"TeamFile"> | string;
    ownerId?: Prisma.StringFilter<"TeamFile"> | string;
    uploadedAt?: Prisma.DateTimeFilter<"TeamFile"> | Date | string;
    addedToKnowledgeBase?: Prisma.BoolFilter<"TeamFile"> | boolean;
    team?: Prisma.XOR<Prisma.TeamScalarRelationFilter, Prisma.TeamWhereInput>;
    owner?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
};
export type TeamFileOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    size?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    ownerId?: Prisma.SortOrder;
    uploadedAt?: Prisma.SortOrder;
    addedToKnowledgeBase?: Prisma.SortOrder;
    team?: Prisma.TeamOrderByWithRelationInput;
    owner?: Prisma.UserOrderByWithRelationInput;
};
export type TeamFileWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.TeamFileWhereInput | Prisma.TeamFileWhereInput[];
    OR?: Prisma.TeamFileWhereInput[];
    NOT?: Prisma.TeamFileWhereInput | Prisma.TeamFileWhereInput[];
    teamId?: Prisma.StringFilter<"TeamFile"> | string;
    name?: Prisma.StringFilter<"TeamFile"> | string;
    type?: Prisma.StringFilter<"TeamFile"> | string;
    size?: Prisma.IntFilter<"TeamFile"> | number;
    url?: Prisma.StringFilter<"TeamFile"> | string;
    ownerId?: Prisma.StringFilter<"TeamFile"> | string;
    uploadedAt?: Prisma.DateTimeFilter<"TeamFile"> | Date | string;
    addedToKnowledgeBase?: Prisma.BoolFilter<"TeamFile"> | boolean;
    team?: Prisma.XOR<Prisma.TeamScalarRelationFilter, Prisma.TeamWhereInput>;
    owner?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
}, "id">;
export type TeamFileOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    size?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    ownerId?: Prisma.SortOrder;
    uploadedAt?: Prisma.SortOrder;
    addedToKnowledgeBase?: Prisma.SortOrder;
    _count?: Prisma.TeamFileCountOrderByAggregateInput;
    _avg?: Prisma.TeamFileAvgOrderByAggregateInput;
    _max?: Prisma.TeamFileMaxOrderByAggregateInput;
    _min?: Prisma.TeamFileMinOrderByAggregateInput;
    _sum?: Prisma.TeamFileSumOrderByAggregateInput;
};
export type TeamFileScalarWhereWithAggregatesInput = {
    AND?: Prisma.TeamFileScalarWhereWithAggregatesInput | Prisma.TeamFileScalarWhereWithAggregatesInput[];
    OR?: Prisma.TeamFileScalarWhereWithAggregatesInput[];
    NOT?: Prisma.TeamFileScalarWhereWithAggregatesInput | Prisma.TeamFileScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"TeamFile"> | string;
    teamId?: Prisma.StringWithAggregatesFilter<"TeamFile"> | string;
    name?: Prisma.StringWithAggregatesFilter<"TeamFile"> | string;
    type?: Prisma.StringWithAggregatesFilter<"TeamFile"> | string;
    size?: Prisma.IntWithAggregatesFilter<"TeamFile"> | number;
    url?: Prisma.StringWithAggregatesFilter<"TeamFile"> | string;
    ownerId?: Prisma.StringWithAggregatesFilter<"TeamFile"> | string;
    uploadedAt?: Prisma.DateTimeWithAggregatesFilter<"TeamFile"> | Date | string;
    addedToKnowledgeBase?: Prisma.BoolWithAggregatesFilter<"TeamFile"> | boolean;
};
export type TeamFileCreateInput = {
    id?: string;
    name: string;
    type: string;
    size: number;
    url: string;
    uploadedAt?: Date | string;
    addedToKnowledgeBase?: boolean;
    team: Prisma.TeamCreateNestedOneWithoutFilesInput;
    owner: Prisma.UserCreateNestedOneWithoutFilesInput;
};
export type TeamFileUncheckedCreateInput = {
    id?: string;
    teamId: string;
    name: string;
    type: string;
    size: number;
    url: string;
    ownerId: string;
    uploadedAt?: Date | string;
    addedToKnowledgeBase?: boolean;
};
export type TeamFileUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    size?: Prisma.IntFieldUpdateOperationsInput | number;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    addedToKnowledgeBase?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    team?: Prisma.TeamUpdateOneRequiredWithoutFilesNestedInput;
    owner?: Prisma.UserUpdateOneRequiredWithoutFilesNestedInput;
};
export type TeamFileUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    size?: Prisma.IntFieldUpdateOperationsInput | number;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    ownerId?: Prisma.StringFieldUpdateOperationsInput | string;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    addedToKnowledgeBase?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type TeamFileCreateManyInput = {
    id?: string;
    teamId: string;
    name: string;
    type: string;
    size: number;
    url: string;
    ownerId: string;
    uploadedAt?: Date | string;
    addedToKnowledgeBase?: boolean;
};
export type TeamFileUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    size?: Prisma.IntFieldUpdateOperationsInput | number;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    addedToKnowledgeBase?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type TeamFileUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    size?: Prisma.IntFieldUpdateOperationsInput | number;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    ownerId?: Prisma.StringFieldUpdateOperationsInput | string;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    addedToKnowledgeBase?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type TeamFileListRelationFilter = {
    every?: Prisma.TeamFileWhereInput;
    some?: Prisma.TeamFileWhereInput;
    none?: Prisma.TeamFileWhereInput;
};
export type TeamFileOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type TeamFileCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    size?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    ownerId?: Prisma.SortOrder;
    uploadedAt?: Prisma.SortOrder;
    addedToKnowledgeBase?: Prisma.SortOrder;
};
export type TeamFileAvgOrderByAggregateInput = {
    size?: Prisma.SortOrder;
};
export type TeamFileMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    size?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    ownerId?: Prisma.SortOrder;
    uploadedAt?: Prisma.SortOrder;
    addedToKnowledgeBase?: Prisma.SortOrder;
};
export type TeamFileMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    teamId?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    type?: Prisma.SortOrder;
    size?: Prisma.SortOrder;
    url?: Prisma.SortOrder;
    ownerId?: Prisma.SortOrder;
    uploadedAt?: Prisma.SortOrder;
    addedToKnowledgeBase?: Prisma.SortOrder;
};
export type TeamFileSumOrderByAggregateInput = {
    size?: Prisma.SortOrder;
};
export type TeamFileCreateNestedManyWithoutOwnerInput = {
    create?: Prisma.XOR<Prisma.TeamFileCreateWithoutOwnerInput, Prisma.TeamFileUncheckedCreateWithoutOwnerInput> | Prisma.TeamFileCreateWithoutOwnerInput[] | Prisma.TeamFileUncheckedCreateWithoutOwnerInput[];
    connectOrCreate?: Prisma.TeamFileCreateOrConnectWithoutOwnerInput | Prisma.TeamFileCreateOrConnectWithoutOwnerInput[];
    createMany?: Prisma.TeamFileCreateManyOwnerInputEnvelope;
    connect?: Prisma.TeamFileWhereUniqueInput | Prisma.TeamFileWhereUniqueInput[];
};
export type TeamFileUncheckedCreateNestedManyWithoutOwnerInput = {
    create?: Prisma.XOR<Prisma.TeamFileCreateWithoutOwnerInput, Prisma.TeamFileUncheckedCreateWithoutOwnerInput> | Prisma.TeamFileCreateWithoutOwnerInput[] | Prisma.TeamFileUncheckedCreateWithoutOwnerInput[];
    connectOrCreate?: Prisma.TeamFileCreateOrConnectWithoutOwnerInput | Prisma.TeamFileCreateOrConnectWithoutOwnerInput[];
    createMany?: Prisma.TeamFileCreateManyOwnerInputEnvelope;
    connect?: Prisma.TeamFileWhereUniqueInput | Prisma.TeamFileWhereUniqueInput[];
};
export type TeamFileUpdateManyWithoutOwnerNestedInput = {
    create?: Prisma.XOR<Prisma.TeamFileCreateWithoutOwnerInput, Prisma.TeamFileUncheckedCreateWithoutOwnerInput> | Prisma.TeamFileCreateWithoutOwnerInput[] | Prisma.TeamFileUncheckedCreateWithoutOwnerInput[];
    connectOrCreate?: Prisma.TeamFileCreateOrConnectWithoutOwnerInput | Prisma.TeamFileCreateOrConnectWithoutOwnerInput[];
    upsert?: Prisma.TeamFileUpsertWithWhereUniqueWithoutOwnerInput | Prisma.TeamFileUpsertWithWhereUniqueWithoutOwnerInput[];
    createMany?: Prisma.TeamFileCreateManyOwnerInputEnvelope;
    set?: Prisma.TeamFileWhereUniqueInput | Prisma.TeamFileWhereUniqueInput[];
    disconnect?: Prisma.TeamFileWhereUniqueInput | Prisma.TeamFileWhereUniqueInput[];
    delete?: Prisma.TeamFileWhereUniqueInput | Prisma.TeamFileWhereUniqueInput[];
    connect?: Prisma.TeamFileWhereUniqueInput | Prisma.TeamFileWhereUniqueInput[];
    update?: Prisma.TeamFileUpdateWithWhereUniqueWithoutOwnerInput | Prisma.TeamFileUpdateWithWhereUniqueWithoutOwnerInput[];
    updateMany?: Prisma.TeamFileUpdateManyWithWhereWithoutOwnerInput | Prisma.TeamFileUpdateManyWithWhereWithoutOwnerInput[];
    deleteMany?: Prisma.TeamFileScalarWhereInput | Prisma.TeamFileScalarWhereInput[];
};
export type TeamFileUncheckedUpdateManyWithoutOwnerNestedInput = {
    create?: Prisma.XOR<Prisma.TeamFileCreateWithoutOwnerInput, Prisma.TeamFileUncheckedCreateWithoutOwnerInput> | Prisma.TeamFileCreateWithoutOwnerInput[] | Prisma.TeamFileUncheckedCreateWithoutOwnerInput[];
    connectOrCreate?: Prisma.TeamFileCreateOrConnectWithoutOwnerInput | Prisma.TeamFileCreateOrConnectWithoutOwnerInput[];
    upsert?: Prisma.TeamFileUpsertWithWhereUniqueWithoutOwnerInput | Prisma.TeamFileUpsertWithWhereUniqueWithoutOwnerInput[];
    createMany?: Prisma.TeamFileCreateManyOwnerInputEnvelope;
    set?: Prisma.TeamFileWhereUniqueInput | Prisma.TeamFileWhereUniqueInput[];
    disconnect?: Prisma.TeamFileWhereUniqueInput | Prisma.TeamFileWhereUniqueInput[];
    delete?: Prisma.TeamFileWhereUniqueInput | Prisma.TeamFileWhereUniqueInput[];
    connect?: Prisma.TeamFileWhereUniqueInput | Prisma.TeamFileWhereUniqueInput[];
    update?: Prisma.TeamFileUpdateWithWhereUniqueWithoutOwnerInput | Prisma.TeamFileUpdateWithWhereUniqueWithoutOwnerInput[];
    updateMany?: Prisma.TeamFileUpdateManyWithWhereWithoutOwnerInput | Prisma.TeamFileUpdateManyWithWhereWithoutOwnerInput[];
    deleteMany?: Prisma.TeamFileScalarWhereInput | Prisma.TeamFileScalarWhereInput[];
};
export type TeamFileCreateNestedManyWithoutTeamInput = {
    create?: Prisma.XOR<Prisma.TeamFileCreateWithoutTeamInput, Prisma.TeamFileUncheckedCreateWithoutTeamInput> | Prisma.TeamFileCreateWithoutTeamInput[] | Prisma.TeamFileUncheckedCreateWithoutTeamInput[];
    connectOrCreate?: Prisma.TeamFileCreateOrConnectWithoutTeamInput | Prisma.TeamFileCreateOrConnectWithoutTeamInput[];
    createMany?: Prisma.TeamFileCreateManyTeamInputEnvelope;
    connect?: Prisma.TeamFileWhereUniqueInput | Prisma.TeamFileWhereUniqueInput[];
};
export type TeamFileUncheckedCreateNestedManyWithoutTeamInput = {
    create?: Prisma.XOR<Prisma.TeamFileCreateWithoutTeamInput, Prisma.TeamFileUncheckedCreateWithoutTeamInput> | Prisma.TeamFileCreateWithoutTeamInput[] | Prisma.TeamFileUncheckedCreateWithoutTeamInput[];
    connectOrCreate?: Prisma.TeamFileCreateOrConnectWithoutTeamInput | Prisma.TeamFileCreateOrConnectWithoutTeamInput[];
    createMany?: Prisma.TeamFileCreateManyTeamInputEnvelope;
    connect?: Prisma.TeamFileWhereUniqueInput | Prisma.TeamFileWhereUniqueInput[];
};
export type TeamFileUpdateManyWithoutTeamNestedInput = {
    create?: Prisma.XOR<Prisma.TeamFileCreateWithoutTeamInput, Prisma.TeamFileUncheckedCreateWithoutTeamInput> | Prisma.TeamFileCreateWithoutTeamInput[] | Prisma.TeamFileUncheckedCreateWithoutTeamInput[];
    connectOrCreate?: Prisma.TeamFileCreateOrConnectWithoutTeamInput | Prisma.TeamFileCreateOrConnectWithoutTeamInput[];
    upsert?: Prisma.TeamFileUpsertWithWhereUniqueWithoutTeamInput | Prisma.TeamFileUpsertWithWhereUniqueWithoutTeamInput[];
    createMany?: Prisma.TeamFileCreateManyTeamInputEnvelope;
    set?: Prisma.TeamFileWhereUniqueInput | Prisma.TeamFileWhereUniqueInput[];
    disconnect?: Prisma.TeamFileWhereUniqueInput | Prisma.TeamFileWhereUniqueInput[];
    delete?: Prisma.TeamFileWhereUniqueInput | Prisma.TeamFileWhereUniqueInput[];
    connect?: Prisma.TeamFileWhereUniqueInput | Prisma.TeamFileWhereUniqueInput[];
    update?: Prisma.TeamFileUpdateWithWhereUniqueWithoutTeamInput | Prisma.TeamFileUpdateWithWhereUniqueWithoutTeamInput[];
    updateMany?: Prisma.TeamFileUpdateManyWithWhereWithoutTeamInput | Prisma.TeamFileUpdateManyWithWhereWithoutTeamInput[];
    deleteMany?: Prisma.TeamFileScalarWhereInput | Prisma.TeamFileScalarWhereInput[];
};
export type TeamFileUncheckedUpdateManyWithoutTeamNestedInput = {
    create?: Prisma.XOR<Prisma.TeamFileCreateWithoutTeamInput, Prisma.TeamFileUncheckedCreateWithoutTeamInput> | Prisma.TeamFileCreateWithoutTeamInput[] | Prisma.TeamFileUncheckedCreateWithoutTeamInput[];
    connectOrCreate?: Prisma.TeamFileCreateOrConnectWithoutTeamInput | Prisma.TeamFileCreateOrConnectWithoutTeamInput[];
    upsert?: Prisma.TeamFileUpsertWithWhereUniqueWithoutTeamInput | Prisma.TeamFileUpsertWithWhereUniqueWithoutTeamInput[];
    createMany?: Prisma.TeamFileCreateManyTeamInputEnvelope;
    set?: Prisma.TeamFileWhereUniqueInput | Prisma.TeamFileWhereUniqueInput[];
    disconnect?: Prisma.TeamFileWhereUniqueInput | Prisma.TeamFileWhereUniqueInput[];
    delete?: Prisma.TeamFileWhereUniqueInput | Prisma.TeamFileWhereUniqueInput[];
    connect?: Prisma.TeamFileWhereUniqueInput | Prisma.TeamFileWhereUniqueInput[];
    update?: Prisma.TeamFileUpdateWithWhereUniqueWithoutTeamInput | Prisma.TeamFileUpdateWithWhereUniqueWithoutTeamInput[];
    updateMany?: Prisma.TeamFileUpdateManyWithWhereWithoutTeamInput | Prisma.TeamFileUpdateManyWithWhereWithoutTeamInput[];
    deleteMany?: Prisma.TeamFileScalarWhereInput | Prisma.TeamFileScalarWhereInput[];
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type TeamFileCreateWithoutOwnerInput = {
    id?: string;
    name: string;
    type: string;
    size: number;
    url: string;
    uploadedAt?: Date | string;
    addedToKnowledgeBase?: boolean;
    team: Prisma.TeamCreateNestedOneWithoutFilesInput;
};
export type TeamFileUncheckedCreateWithoutOwnerInput = {
    id?: string;
    teamId: string;
    name: string;
    type: string;
    size: number;
    url: string;
    uploadedAt?: Date | string;
    addedToKnowledgeBase?: boolean;
};
export type TeamFileCreateOrConnectWithoutOwnerInput = {
    where: Prisma.TeamFileWhereUniqueInput;
    create: Prisma.XOR<Prisma.TeamFileCreateWithoutOwnerInput, Prisma.TeamFileUncheckedCreateWithoutOwnerInput>;
};
export type TeamFileCreateManyOwnerInputEnvelope = {
    data: Prisma.TeamFileCreateManyOwnerInput | Prisma.TeamFileCreateManyOwnerInput[];
    skipDuplicates?: boolean;
};
export type TeamFileUpsertWithWhereUniqueWithoutOwnerInput = {
    where: Prisma.TeamFileWhereUniqueInput;
    update: Prisma.XOR<Prisma.TeamFileUpdateWithoutOwnerInput, Prisma.TeamFileUncheckedUpdateWithoutOwnerInput>;
    create: Prisma.XOR<Prisma.TeamFileCreateWithoutOwnerInput, Prisma.TeamFileUncheckedCreateWithoutOwnerInput>;
};
export type TeamFileUpdateWithWhereUniqueWithoutOwnerInput = {
    where: Prisma.TeamFileWhereUniqueInput;
    data: Prisma.XOR<Prisma.TeamFileUpdateWithoutOwnerInput, Prisma.TeamFileUncheckedUpdateWithoutOwnerInput>;
};
export type TeamFileUpdateManyWithWhereWithoutOwnerInput = {
    where: Prisma.TeamFileScalarWhereInput;
    data: Prisma.XOR<Prisma.TeamFileUpdateManyMutationInput, Prisma.TeamFileUncheckedUpdateManyWithoutOwnerInput>;
};
export type TeamFileScalarWhereInput = {
    AND?: Prisma.TeamFileScalarWhereInput | Prisma.TeamFileScalarWhereInput[];
    OR?: Prisma.TeamFileScalarWhereInput[];
    NOT?: Prisma.TeamFileScalarWhereInput | Prisma.TeamFileScalarWhereInput[];
    id?: Prisma.StringFilter<"TeamFile"> | string;
    teamId?: Prisma.StringFilter<"TeamFile"> | string;
    name?: Prisma.StringFilter<"TeamFile"> | string;
    type?: Prisma.StringFilter<"TeamFile"> | string;
    size?: Prisma.IntFilter<"TeamFile"> | number;
    url?: Prisma.StringFilter<"TeamFile"> | string;
    ownerId?: Prisma.StringFilter<"TeamFile"> | string;
    uploadedAt?: Prisma.DateTimeFilter<"TeamFile"> | Date | string;
    addedToKnowledgeBase?: Prisma.BoolFilter<"TeamFile"> | boolean;
};
export type TeamFileCreateWithoutTeamInput = {
    id?: string;
    name: string;
    type: string;
    size: number;
    url: string;
    uploadedAt?: Date | string;
    addedToKnowledgeBase?: boolean;
    owner: Prisma.UserCreateNestedOneWithoutFilesInput;
};
export type TeamFileUncheckedCreateWithoutTeamInput = {
    id?: string;
    name: string;
    type: string;
    size: number;
    url: string;
    ownerId: string;
    uploadedAt?: Date | string;
    addedToKnowledgeBase?: boolean;
};
export type TeamFileCreateOrConnectWithoutTeamInput = {
    where: Prisma.TeamFileWhereUniqueInput;
    create: Prisma.XOR<Prisma.TeamFileCreateWithoutTeamInput, Prisma.TeamFileUncheckedCreateWithoutTeamInput>;
};
export type TeamFileCreateManyTeamInputEnvelope = {
    data: Prisma.TeamFileCreateManyTeamInput | Prisma.TeamFileCreateManyTeamInput[];
    skipDuplicates?: boolean;
};
export type TeamFileUpsertWithWhereUniqueWithoutTeamInput = {
    where: Prisma.TeamFileWhereUniqueInput;
    update: Prisma.XOR<Prisma.TeamFileUpdateWithoutTeamInput, Prisma.TeamFileUncheckedUpdateWithoutTeamInput>;
    create: Prisma.XOR<Prisma.TeamFileCreateWithoutTeamInput, Prisma.TeamFileUncheckedCreateWithoutTeamInput>;
};
export type TeamFileUpdateWithWhereUniqueWithoutTeamInput = {
    where: Prisma.TeamFileWhereUniqueInput;
    data: Prisma.XOR<Prisma.TeamFileUpdateWithoutTeamInput, Prisma.TeamFileUncheckedUpdateWithoutTeamInput>;
};
export type TeamFileUpdateManyWithWhereWithoutTeamInput = {
    where: Prisma.TeamFileScalarWhereInput;
    data: Prisma.XOR<Prisma.TeamFileUpdateManyMutationInput, Prisma.TeamFileUncheckedUpdateManyWithoutTeamInput>;
};
export type TeamFileCreateManyOwnerInput = {
    id?: string;
    teamId: string;
    name: string;
    type: string;
    size: number;
    url: string;
    uploadedAt?: Date | string;
    addedToKnowledgeBase?: boolean;
};
export type TeamFileUpdateWithoutOwnerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    size?: Prisma.IntFieldUpdateOperationsInput | number;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    addedToKnowledgeBase?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    team?: Prisma.TeamUpdateOneRequiredWithoutFilesNestedInput;
};
export type TeamFileUncheckedUpdateWithoutOwnerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    size?: Prisma.IntFieldUpdateOperationsInput | number;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    addedToKnowledgeBase?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type TeamFileUncheckedUpdateManyWithoutOwnerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    teamId?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    size?: Prisma.IntFieldUpdateOperationsInput | number;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    addedToKnowledgeBase?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type TeamFileCreateManyTeamInput = {
    id?: string;
    name: string;
    type: string;
    size: number;
    url: string;
    ownerId: string;
    uploadedAt?: Date | string;
    addedToKnowledgeBase?: boolean;
};
export type TeamFileUpdateWithoutTeamInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    size?: Prisma.IntFieldUpdateOperationsInput | number;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    addedToKnowledgeBase?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    owner?: Prisma.UserUpdateOneRequiredWithoutFilesNestedInput;
};
export type TeamFileUncheckedUpdateWithoutTeamInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    size?: Prisma.IntFieldUpdateOperationsInput | number;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    ownerId?: Prisma.StringFieldUpdateOperationsInput | string;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    addedToKnowledgeBase?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type TeamFileUncheckedUpdateManyWithoutTeamInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    type?: Prisma.StringFieldUpdateOperationsInput | string;
    size?: Prisma.IntFieldUpdateOperationsInput | number;
    url?: Prisma.StringFieldUpdateOperationsInput | string;
    ownerId?: Prisma.StringFieldUpdateOperationsInput | string;
    uploadedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    addedToKnowledgeBase?: Prisma.BoolFieldUpdateOperationsInput | boolean;
};
export type TeamFileSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    teamId?: boolean;
    name?: boolean;
    type?: boolean;
    size?: boolean;
    url?: boolean;
    ownerId?: boolean;
    uploadedAt?: boolean;
    addedToKnowledgeBase?: boolean;
    team?: boolean | Prisma.TeamDefaultArgs<ExtArgs>;
    owner?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["teamFile"]>;
export type TeamFileSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    teamId?: boolean;
    name?: boolean;
    type?: boolean;
    size?: boolean;
    url?: boolean;
    ownerId?: boolean;
    uploadedAt?: boolean;
    addedToKnowledgeBase?: boolean;
    team?: boolean | Prisma.TeamDefaultArgs<ExtArgs>;
    owner?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["teamFile"]>;
export type TeamFileSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    teamId?: boolean;
    name?: boolean;
    type?: boolean;
    size?: boolean;
    url?: boolean;
    ownerId?: boolean;
    uploadedAt?: boolean;
    addedToKnowledgeBase?: boolean;
    team?: boolean | Prisma.TeamDefaultArgs<ExtArgs>;
    owner?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["teamFile"]>;
export type TeamFileSelectScalar = {
    id?: boolean;
    teamId?: boolean;
    name?: boolean;
    type?: boolean;
    size?: boolean;
    url?: boolean;
    ownerId?: boolean;
    uploadedAt?: boolean;
    addedToKnowledgeBase?: boolean;
};
export type TeamFileOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "teamId" | "name" | "type" | "size" | "url" | "ownerId" | "uploadedAt" | "addedToKnowledgeBase", ExtArgs["result"]["teamFile"]>;
export type TeamFileInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    team?: boolean | Prisma.TeamDefaultArgs<ExtArgs>;
    owner?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type TeamFileIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    team?: boolean | Prisma.TeamDefaultArgs<ExtArgs>;
    owner?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type TeamFileIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    team?: boolean | Prisma.TeamDefaultArgs<ExtArgs>;
    owner?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $TeamFilePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "TeamFile";
    objects: {
        team: Prisma.$TeamPayload<ExtArgs>;
        owner: Prisma.$UserPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        teamId: string;
        name: string;
        type: string;
        size: number;
        url: string;
        ownerId: string;
        uploadedAt: Date;
        addedToKnowledgeBase: boolean;
    }, ExtArgs["result"]["teamFile"]>;
    composites: {};
};
export type TeamFileGetPayload<S extends boolean | null | undefined | TeamFileDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$TeamFilePayload, S>;
export type TeamFileCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<TeamFileFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: TeamFileCountAggregateInputType | true;
};
export interface TeamFileDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['TeamFile'];
        meta: {
            name: 'TeamFile';
        };
    };
    /**
     * Find zero or one TeamFile that matches the filter.
     * @param {TeamFileFindUniqueArgs} args - Arguments to find a TeamFile
     * @example
     * // Get one TeamFile
     * const teamFile = await prisma.teamFile.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TeamFileFindUniqueArgs>(args: Prisma.SelectSubset<T, TeamFileFindUniqueArgs<ExtArgs>>): Prisma.Prisma__TeamFileClient<runtime.Types.Result.GetResult<Prisma.$TeamFilePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one TeamFile that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {TeamFileFindUniqueOrThrowArgs} args - Arguments to find a TeamFile
     * @example
     * // Get one TeamFile
     * const teamFile = await prisma.teamFile.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TeamFileFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, TeamFileFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__TeamFileClient<runtime.Types.Result.GetResult<Prisma.$TeamFilePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first TeamFile that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamFileFindFirstArgs} args - Arguments to find a TeamFile
     * @example
     * // Get one TeamFile
     * const teamFile = await prisma.teamFile.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TeamFileFindFirstArgs>(args?: Prisma.SelectSubset<T, TeamFileFindFirstArgs<ExtArgs>>): Prisma.Prisma__TeamFileClient<runtime.Types.Result.GetResult<Prisma.$TeamFilePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first TeamFile that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamFileFindFirstOrThrowArgs} args - Arguments to find a TeamFile
     * @example
     * // Get one TeamFile
     * const teamFile = await prisma.teamFile.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TeamFileFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, TeamFileFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__TeamFileClient<runtime.Types.Result.GetResult<Prisma.$TeamFilePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more TeamFiles that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamFileFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all TeamFiles
     * const teamFiles = await prisma.teamFile.findMany()
     *
     * // Get first 10 TeamFiles
     * const teamFiles = await prisma.teamFile.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const teamFileWithIdOnly = await prisma.teamFile.findMany({ select: { id: true } })
     *
     */
    findMany<T extends TeamFileFindManyArgs>(args?: Prisma.SelectSubset<T, TeamFileFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeamFilePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a TeamFile.
     * @param {TeamFileCreateArgs} args - Arguments to create a TeamFile.
     * @example
     * // Create one TeamFile
     * const TeamFile = await prisma.teamFile.create({
     *   data: {
     *     // ... data to create a TeamFile
     *   }
     * })
     *
     */
    create<T extends TeamFileCreateArgs>(args: Prisma.SelectSubset<T, TeamFileCreateArgs<ExtArgs>>): Prisma.Prisma__TeamFileClient<runtime.Types.Result.GetResult<Prisma.$TeamFilePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many TeamFiles.
     * @param {TeamFileCreateManyArgs} args - Arguments to create many TeamFiles.
     * @example
     * // Create many TeamFiles
     * const teamFile = await prisma.teamFile.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends TeamFileCreateManyArgs>(args?: Prisma.SelectSubset<T, TeamFileCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many TeamFiles and returns the data saved in the database.
     * @param {TeamFileCreateManyAndReturnArgs} args - Arguments to create many TeamFiles.
     * @example
     * // Create many TeamFiles
     * const teamFile = await prisma.teamFile.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many TeamFiles and only return the `id`
     * const teamFileWithIdOnly = await prisma.teamFile.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends TeamFileCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, TeamFileCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeamFilePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a TeamFile.
     * @param {TeamFileDeleteArgs} args - Arguments to delete one TeamFile.
     * @example
     * // Delete one TeamFile
     * const TeamFile = await prisma.teamFile.delete({
     *   where: {
     *     // ... filter to delete one TeamFile
     *   }
     * })
     *
     */
    delete<T extends TeamFileDeleteArgs>(args: Prisma.SelectSubset<T, TeamFileDeleteArgs<ExtArgs>>): Prisma.Prisma__TeamFileClient<runtime.Types.Result.GetResult<Prisma.$TeamFilePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one TeamFile.
     * @param {TeamFileUpdateArgs} args - Arguments to update one TeamFile.
     * @example
     * // Update one TeamFile
     * const teamFile = await prisma.teamFile.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends TeamFileUpdateArgs>(args: Prisma.SelectSubset<T, TeamFileUpdateArgs<ExtArgs>>): Prisma.Prisma__TeamFileClient<runtime.Types.Result.GetResult<Prisma.$TeamFilePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more TeamFiles.
     * @param {TeamFileDeleteManyArgs} args - Arguments to filter TeamFiles to delete.
     * @example
     * // Delete a few TeamFiles
     * const { count } = await prisma.teamFile.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends TeamFileDeleteManyArgs>(args?: Prisma.SelectSubset<T, TeamFileDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more TeamFiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamFileUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many TeamFiles
     * const teamFile = await prisma.teamFile.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends TeamFileUpdateManyArgs>(args: Prisma.SelectSubset<T, TeamFileUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more TeamFiles and returns the data updated in the database.
     * @param {TeamFileUpdateManyAndReturnArgs} args - Arguments to update many TeamFiles.
     * @example
     * // Update many TeamFiles
     * const teamFile = await prisma.teamFile.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more TeamFiles and only return the `id`
     * const teamFileWithIdOnly = await prisma.teamFile.updateManyAndReturn({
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
    updateManyAndReturn<T extends TeamFileUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, TeamFileUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$TeamFilePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one TeamFile.
     * @param {TeamFileUpsertArgs} args - Arguments to update or create a TeamFile.
     * @example
     * // Update or create a TeamFile
     * const teamFile = await prisma.teamFile.upsert({
     *   create: {
     *     // ... data to create a TeamFile
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the TeamFile we want to update
     *   }
     * })
     */
    upsert<T extends TeamFileUpsertArgs>(args: Prisma.SelectSubset<T, TeamFileUpsertArgs<ExtArgs>>): Prisma.Prisma__TeamFileClient<runtime.Types.Result.GetResult<Prisma.$TeamFilePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of TeamFiles.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamFileCountArgs} args - Arguments to filter TeamFiles to count.
     * @example
     * // Count the number of TeamFiles
     * const count = await prisma.teamFile.count({
     *   where: {
     *     // ... the filter for the TeamFiles we want to count
     *   }
     * })
    **/
    count<T extends TeamFileCountArgs>(args?: Prisma.Subset<T, TeamFileCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], TeamFileCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a TeamFile.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamFileAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends TeamFileAggregateArgs>(args: Prisma.Subset<T, TeamFileAggregateArgs>): Prisma.PrismaPromise<GetTeamFileAggregateType<T>>;
    /**
     * Group by TeamFile.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeamFileGroupByArgs} args - Group by arguments.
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
    groupBy<T extends TeamFileGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: TeamFileGroupByArgs['orderBy'];
    } : {
        orderBy?: TeamFileGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, TeamFileGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTeamFileGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the TeamFile model
     */
    readonly fields: TeamFileFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for TeamFile.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__TeamFileClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    team<T extends Prisma.TeamDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.TeamDefaultArgs<ExtArgs>>): Prisma.Prisma__TeamClient<runtime.Types.Result.GetResult<Prisma.$TeamPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    owner<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the TeamFile model
 */
export interface TeamFileFieldRefs {
    readonly id: Prisma.FieldRef<"TeamFile", 'String'>;
    readonly teamId: Prisma.FieldRef<"TeamFile", 'String'>;
    readonly name: Prisma.FieldRef<"TeamFile", 'String'>;
    readonly type: Prisma.FieldRef<"TeamFile", 'String'>;
    readonly size: Prisma.FieldRef<"TeamFile", 'Int'>;
    readonly url: Prisma.FieldRef<"TeamFile", 'String'>;
    readonly ownerId: Prisma.FieldRef<"TeamFile", 'String'>;
    readonly uploadedAt: Prisma.FieldRef<"TeamFile", 'DateTime'>;
    readonly addedToKnowledgeBase: Prisma.FieldRef<"TeamFile", 'Boolean'>;
}
/**
 * TeamFile findUnique
 */
export type TeamFileFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which TeamFile to fetch.
     */
    where: Prisma.TeamFileWhereUniqueInput;
};
/**
 * TeamFile findUniqueOrThrow
 */
export type TeamFileFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which TeamFile to fetch.
     */
    where: Prisma.TeamFileWhereUniqueInput;
};
/**
 * TeamFile findFirst
 */
export type TeamFileFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which TeamFile to fetch.
     */
    where?: Prisma.TeamFileWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TeamFiles to fetch.
     */
    orderBy?: Prisma.TeamFileOrderByWithRelationInput | Prisma.TeamFileOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for TeamFiles.
     */
    cursor?: Prisma.TeamFileWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TeamFiles from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TeamFiles.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of TeamFiles.
     */
    distinct?: Prisma.TeamFileScalarFieldEnum | Prisma.TeamFileScalarFieldEnum[];
};
/**
 * TeamFile findFirstOrThrow
 */
export type TeamFileFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which TeamFile to fetch.
     */
    where?: Prisma.TeamFileWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TeamFiles to fetch.
     */
    orderBy?: Prisma.TeamFileOrderByWithRelationInput | Prisma.TeamFileOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for TeamFiles.
     */
    cursor?: Prisma.TeamFileWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TeamFiles from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TeamFiles.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of TeamFiles.
     */
    distinct?: Prisma.TeamFileScalarFieldEnum | Prisma.TeamFileScalarFieldEnum[];
};
/**
 * TeamFile findMany
 */
export type TeamFileFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter, which TeamFiles to fetch.
     */
    where?: Prisma.TeamFileWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of TeamFiles to fetch.
     */
    orderBy?: Prisma.TeamFileOrderByWithRelationInput | Prisma.TeamFileOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing TeamFiles.
     */
    cursor?: Prisma.TeamFileWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` TeamFiles from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` TeamFiles.
     */
    skip?: number;
    distinct?: Prisma.TeamFileScalarFieldEnum | Prisma.TeamFileScalarFieldEnum[];
};
/**
 * TeamFile create
 */
export type TeamFileCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to create a TeamFile.
     */
    data: Prisma.XOR<Prisma.TeamFileCreateInput, Prisma.TeamFileUncheckedCreateInput>;
};
/**
 * TeamFile createMany
 */
export type TeamFileCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many TeamFiles.
     */
    data: Prisma.TeamFileCreateManyInput | Prisma.TeamFileCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * TeamFile createManyAndReturn
 */
export type TeamFileCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamFile
     */
    select?: Prisma.TeamFileSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the TeamFile
     */
    omit?: Prisma.TeamFileOmit<ExtArgs> | null;
    /**
     * The data used to create many TeamFiles.
     */
    data: Prisma.TeamFileCreateManyInput | Prisma.TeamFileCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TeamFileIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * TeamFile update
 */
export type TeamFileUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The data needed to update a TeamFile.
     */
    data: Prisma.XOR<Prisma.TeamFileUpdateInput, Prisma.TeamFileUncheckedUpdateInput>;
    /**
     * Choose, which TeamFile to update.
     */
    where: Prisma.TeamFileWhereUniqueInput;
};
/**
 * TeamFile updateMany
 */
export type TeamFileUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update TeamFiles.
     */
    data: Prisma.XOR<Prisma.TeamFileUpdateManyMutationInput, Prisma.TeamFileUncheckedUpdateManyInput>;
    /**
     * Filter which TeamFiles to update
     */
    where?: Prisma.TeamFileWhereInput;
    /**
     * Limit how many TeamFiles to update.
     */
    limit?: number;
};
/**
 * TeamFile updateManyAndReturn
 */
export type TeamFileUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeamFile
     */
    select?: Prisma.TeamFileSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the TeamFile
     */
    omit?: Prisma.TeamFileOmit<ExtArgs> | null;
    /**
     * The data used to update TeamFiles.
     */
    data: Prisma.XOR<Prisma.TeamFileUpdateManyMutationInput, Prisma.TeamFileUncheckedUpdateManyInput>;
    /**
     * Filter which TeamFiles to update
     */
    where?: Prisma.TeamFileWhereInput;
    /**
     * Limit how many TeamFiles to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.TeamFileIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * TeamFile upsert
 */
export type TeamFileUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * The filter to search for the TeamFile to update in case it exists.
     */
    where: Prisma.TeamFileWhereUniqueInput;
    /**
     * In case the TeamFile found by the `where` argument doesn't exist, create a new TeamFile with this data.
     */
    create: Prisma.XOR<Prisma.TeamFileCreateInput, Prisma.TeamFileUncheckedCreateInput>;
    /**
     * In case the TeamFile was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.TeamFileUpdateInput, Prisma.TeamFileUncheckedUpdateInput>;
};
/**
 * TeamFile delete
 */
export type TeamFileDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    /**
     * Filter which TeamFile to delete.
     */
    where: Prisma.TeamFileWhereUniqueInput;
};
/**
 * TeamFile deleteMany
 */
export type TeamFileDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which TeamFiles to delete
     */
    where?: Prisma.TeamFileWhereInput;
    /**
     * Limit how many TeamFiles to delete.
     */
    limit?: number;
};
/**
 * TeamFile without action
 */
export type TeamFileDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
};
export {};
//# sourceMappingURL=TeamFile.d.ts.map