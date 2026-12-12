import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type StoreModel = runtime.Types.Result.DefaultSelection<Prisma.$StorePayload>;
export type AggregateStore = {
    _count: StoreCountAggregateOutputType | null;
    _avg: StoreAvgAggregateOutputType | null;
    _sum: StoreSumAggregateOutputType | null;
    _min: StoreMinAggregateOutputType | null;
    _max: StoreMaxAggregateOutputType | null;
};
export type StoreAvgAggregateOutputType = {
    id: number | null;
    ownerId: number | null;
    campusId: number | null;
};
export type StoreSumAggregateOutputType = {
    id: number | null;
    ownerId: number | null;
    campusId: number | null;
};
export type StoreMinAggregateOutputType = {
    id: number | null;
    name: string | null;
    ownerId: number | null;
    campusId: number | null;
};
export type StoreMaxAggregateOutputType = {
    id: number | null;
    name: string | null;
    ownerId: number | null;
    campusId: number | null;
};
export type StoreCountAggregateOutputType = {
    id: number;
    name: number;
    ownerId: number;
    campusId: number;
    _all: number;
};
export type StoreAvgAggregateInputType = {
    id?: true;
    ownerId?: true;
    campusId?: true;
};
export type StoreSumAggregateInputType = {
    id?: true;
    ownerId?: true;
    campusId?: true;
};
export type StoreMinAggregateInputType = {
    id?: true;
    name?: true;
    ownerId?: true;
    campusId?: true;
};
export type StoreMaxAggregateInputType = {
    id?: true;
    name?: true;
    ownerId?: true;
    campusId?: true;
};
export type StoreCountAggregateInputType = {
    id?: true;
    name?: true;
    ownerId?: true;
    campusId?: true;
    _all?: true;
};
export type StoreAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StoreWhereInput;
    orderBy?: Prisma.StoreOrderByWithRelationInput | Prisma.StoreOrderByWithRelationInput[];
    cursor?: Prisma.StoreWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | StoreCountAggregateInputType;
    _avg?: StoreAvgAggregateInputType;
    _sum?: StoreSumAggregateInputType;
    _min?: StoreMinAggregateInputType;
    _max?: StoreMaxAggregateInputType;
};
export type GetStoreAggregateType<T extends StoreAggregateArgs> = {
    [P in keyof T & keyof AggregateStore]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateStore[P]> : Prisma.GetScalarType<T[P], AggregateStore[P]>;
};
export type StoreGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StoreWhereInput;
    orderBy?: Prisma.StoreOrderByWithAggregationInput | Prisma.StoreOrderByWithAggregationInput[];
    by: Prisma.StoreScalarFieldEnum[] | Prisma.StoreScalarFieldEnum;
    having?: Prisma.StoreScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: StoreCountAggregateInputType | true;
    _avg?: StoreAvgAggregateInputType;
    _sum?: StoreSumAggregateInputType;
    _min?: StoreMinAggregateInputType;
    _max?: StoreMaxAggregateInputType;
};
export type StoreGroupByOutputType = {
    id: number;
    name: string;
    ownerId: number;
    campusId: number;
    _count: StoreCountAggregateOutputType | null;
    _avg: StoreAvgAggregateOutputType | null;
    _sum: StoreSumAggregateOutputType | null;
    _min: StoreMinAggregateOutputType | null;
    _max: StoreMaxAggregateOutputType | null;
};
export type GetStoreGroupByPayload<T extends StoreGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<StoreGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof StoreGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], StoreGroupByOutputType[P]> : Prisma.GetScalarType<T[P], StoreGroupByOutputType[P]>;
}>>;
export type StoreWhereInput = {
    AND?: Prisma.StoreWhereInput | Prisma.StoreWhereInput[];
    OR?: Prisma.StoreWhereInput[];
    NOT?: Prisma.StoreWhereInput | Prisma.StoreWhereInput[];
    id?: Prisma.IntFilter<"Store"> | number;
    name?: Prisma.StringFilter<"Store"> | string;
    ownerId?: Prisma.IntFilter<"Store"> | number;
    campusId?: Prisma.IntFilter<"Store"> | number;
    owner?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    campus?: Prisma.XOR<Prisma.CampusScalarRelationFilter, Prisma.CampusWhereInput>;
    products?: Prisma.ProductListRelationFilter;
    orders?: Prisma.OrderListRelationFilter;
};
export type StoreOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    ownerId?: Prisma.SortOrder;
    campusId?: Prisma.SortOrder;
    owner?: Prisma.UserOrderByWithRelationInput;
    campus?: Prisma.CampusOrderByWithRelationInput;
    products?: Prisma.ProductOrderByRelationAggregateInput;
    orders?: Prisma.OrderOrderByRelationAggregateInput;
};
export type StoreWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    ownerId?: number;
    AND?: Prisma.StoreWhereInput | Prisma.StoreWhereInput[];
    OR?: Prisma.StoreWhereInput[];
    NOT?: Prisma.StoreWhereInput | Prisma.StoreWhereInput[];
    name?: Prisma.StringFilter<"Store"> | string;
    campusId?: Prisma.IntFilter<"Store"> | number;
    owner?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    campus?: Prisma.XOR<Prisma.CampusScalarRelationFilter, Prisma.CampusWhereInput>;
    products?: Prisma.ProductListRelationFilter;
    orders?: Prisma.OrderListRelationFilter;
}, "id" | "ownerId">;
export type StoreOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    ownerId?: Prisma.SortOrder;
    campusId?: Prisma.SortOrder;
    _count?: Prisma.StoreCountOrderByAggregateInput;
    _avg?: Prisma.StoreAvgOrderByAggregateInput;
    _max?: Prisma.StoreMaxOrderByAggregateInput;
    _min?: Prisma.StoreMinOrderByAggregateInput;
    _sum?: Prisma.StoreSumOrderByAggregateInput;
};
export type StoreScalarWhereWithAggregatesInput = {
    AND?: Prisma.StoreScalarWhereWithAggregatesInput | Prisma.StoreScalarWhereWithAggregatesInput[];
    OR?: Prisma.StoreScalarWhereWithAggregatesInput[];
    NOT?: Prisma.StoreScalarWhereWithAggregatesInput | Prisma.StoreScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Store"> | number;
    name?: Prisma.StringWithAggregatesFilter<"Store"> | string;
    ownerId?: Prisma.IntWithAggregatesFilter<"Store"> | number;
    campusId?: Prisma.IntWithAggregatesFilter<"Store"> | number;
};
export type StoreCreateInput = {
    name: string;
    owner: Prisma.UserCreateNestedOneWithoutStoreInput;
    campus: Prisma.CampusCreateNestedOneWithoutStoresInput;
    products?: Prisma.ProductCreateNestedManyWithoutStoreInput;
    orders?: Prisma.OrderCreateNestedManyWithoutStoreInput;
};
export type StoreUncheckedCreateInput = {
    id?: number;
    name: string;
    ownerId: number;
    campusId: number;
    products?: Prisma.ProductUncheckedCreateNestedManyWithoutStoreInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutStoreInput;
};
export type StoreUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    owner?: Prisma.UserUpdateOneRequiredWithoutStoreNestedInput;
    campus?: Prisma.CampusUpdateOneRequiredWithoutStoresNestedInput;
    products?: Prisma.ProductUpdateManyWithoutStoreNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutStoreNestedInput;
};
export type StoreUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    ownerId?: Prisma.IntFieldUpdateOperationsInput | number;
    campusId?: Prisma.IntFieldUpdateOperationsInput | number;
    products?: Prisma.ProductUncheckedUpdateManyWithoutStoreNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutStoreNestedInput;
};
export type StoreCreateManyInput = {
    id?: number;
    name: string;
    ownerId: number;
    campusId: number;
};
export type StoreUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type StoreUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    ownerId?: Prisma.IntFieldUpdateOperationsInput | number;
    campusId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type StoreListRelationFilter = {
    every?: Prisma.StoreWhereInput;
    some?: Prisma.StoreWhereInput;
    none?: Prisma.StoreWhereInput;
};
export type StoreOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type StoreNullableScalarRelationFilter = {
    is?: Prisma.StoreWhereInput | null;
    isNot?: Prisma.StoreWhereInput | null;
};
export type StoreCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    ownerId?: Prisma.SortOrder;
    campusId?: Prisma.SortOrder;
};
export type StoreAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    ownerId?: Prisma.SortOrder;
    campusId?: Prisma.SortOrder;
};
export type StoreMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    ownerId?: Prisma.SortOrder;
    campusId?: Prisma.SortOrder;
};
export type StoreMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    ownerId?: Prisma.SortOrder;
    campusId?: Prisma.SortOrder;
};
export type StoreSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    ownerId?: Prisma.SortOrder;
    campusId?: Prisma.SortOrder;
};
export type StoreScalarRelationFilter = {
    is?: Prisma.StoreWhereInput;
    isNot?: Prisma.StoreWhereInput;
};
export type StoreCreateNestedManyWithoutCampusInput = {
    create?: Prisma.XOR<Prisma.StoreCreateWithoutCampusInput, Prisma.StoreUncheckedCreateWithoutCampusInput> | Prisma.StoreCreateWithoutCampusInput[] | Prisma.StoreUncheckedCreateWithoutCampusInput[];
    connectOrCreate?: Prisma.StoreCreateOrConnectWithoutCampusInput | Prisma.StoreCreateOrConnectWithoutCampusInput[];
    createMany?: Prisma.StoreCreateManyCampusInputEnvelope;
    connect?: Prisma.StoreWhereUniqueInput | Prisma.StoreWhereUniqueInput[];
};
export type StoreUncheckedCreateNestedManyWithoutCampusInput = {
    create?: Prisma.XOR<Prisma.StoreCreateWithoutCampusInput, Prisma.StoreUncheckedCreateWithoutCampusInput> | Prisma.StoreCreateWithoutCampusInput[] | Prisma.StoreUncheckedCreateWithoutCampusInput[];
    connectOrCreate?: Prisma.StoreCreateOrConnectWithoutCampusInput | Prisma.StoreCreateOrConnectWithoutCampusInput[];
    createMany?: Prisma.StoreCreateManyCampusInputEnvelope;
    connect?: Prisma.StoreWhereUniqueInput | Prisma.StoreWhereUniqueInput[];
};
export type StoreUpdateManyWithoutCampusNestedInput = {
    create?: Prisma.XOR<Prisma.StoreCreateWithoutCampusInput, Prisma.StoreUncheckedCreateWithoutCampusInput> | Prisma.StoreCreateWithoutCampusInput[] | Prisma.StoreUncheckedCreateWithoutCampusInput[];
    connectOrCreate?: Prisma.StoreCreateOrConnectWithoutCampusInput | Prisma.StoreCreateOrConnectWithoutCampusInput[];
    upsert?: Prisma.StoreUpsertWithWhereUniqueWithoutCampusInput | Prisma.StoreUpsertWithWhereUniqueWithoutCampusInput[];
    createMany?: Prisma.StoreCreateManyCampusInputEnvelope;
    set?: Prisma.StoreWhereUniqueInput | Prisma.StoreWhereUniqueInput[];
    disconnect?: Prisma.StoreWhereUniqueInput | Prisma.StoreWhereUniqueInput[];
    delete?: Prisma.StoreWhereUniqueInput | Prisma.StoreWhereUniqueInput[];
    connect?: Prisma.StoreWhereUniqueInput | Prisma.StoreWhereUniqueInput[];
    update?: Prisma.StoreUpdateWithWhereUniqueWithoutCampusInput | Prisma.StoreUpdateWithWhereUniqueWithoutCampusInput[];
    updateMany?: Prisma.StoreUpdateManyWithWhereWithoutCampusInput | Prisma.StoreUpdateManyWithWhereWithoutCampusInput[];
    deleteMany?: Prisma.StoreScalarWhereInput | Prisma.StoreScalarWhereInput[];
};
export type StoreUncheckedUpdateManyWithoutCampusNestedInput = {
    create?: Prisma.XOR<Prisma.StoreCreateWithoutCampusInput, Prisma.StoreUncheckedCreateWithoutCampusInput> | Prisma.StoreCreateWithoutCampusInput[] | Prisma.StoreUncheckedCreateWithoutCampusInput[];
    connectOrCreate?: Prisma.StoreCreateOrConnectWithoutCampusInput | Prisma.StoreCreateOrConnectWithoutCampusInput[];
    upsert?: Prisma.StoreUpsertWithWhereUniqueWithoutCampusInput | Prisma.StoreUpsertWithWhereUniqueWithoutCampusInput[];
    createMany?: Prisma.StoreCreateManyCampusInputEnvelope;
    set?: Prisma.StoreWhereUniqueInput | Prisma.StoreWhereUniqueInput[];
    disconnect?: Prisma.StoreWhereUniqueInput | Prisma.StoreWhereUniqueInput[];
    delete?: Prisma.StoreWhereUniqueInput | Prisma.StoreWhereUniqueInput[];
    connect?: Prisma.StoreWhereUniqueInput | Prisma.StoreWhereUniqueInput[];
    update?: Prisma.StoreUpdateWithWhereUniqueWithoutCampusInput | Prisma.StoreUpdateWithWhereUniqueWithoutCampusInput[];
    updateMany?: Prisma.StoreUpdateManyWithWhereWithoutCampusInput | Prisma.StoreUpdateManyWithWhereWithoutCampusInput[];
    deleteMany?: Prisma.StoreScalarWhereInput | Prisma.StoreScalarWhereInput[];
};
export type StoreCreateNestedOneWithoutOwnerInput = {
    create?: Prisma.XOR<Prisma.StoreCreateWithoutOwnerInput, Prisma.StoreUncheckedCreateWithoutOwnerInput>;
    connectOrCreate?: Prisma.StoreCreateOrConnectWithoutOwnerInput;
    connect?: Prisma.StoreWhereUniqueInput;
};
export type StoreUncheckedCreateNestedOneWithoutOwnerInput = {
    create?: Prisma.XOR<Prisma.StoreCreateWithoutOwnerInput, Prisma.StoreUncheckedCreateWithoutOwnerInput>;
    connectOrCreate?: Prisma.StoreCreateOrConnectWithoutOwnerInput;
    connect?: Prisma.StoreWhereUniqueInput;
};
export type StoreUpdateOneWithoutOwnerNestedInput = {
    create?: Prisma.XOR<Prisma.StoreCreateWithoutOwnerInput, Prisma.StoreUncheckedCreateWithoutOwnerInput>;
    connectOrCreate?: Prisma.StoreCreateOrConnectWithoutOwnerInput;
    upsert?: Prisma.StoreUpsertWithoutOwnerInput;
    disconnect?: Prisma.StoreWhereInput | boolean;
    delete?: Prisma.StoreWhereInput | boolean;
    connect?: Prisma.StoreWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.StoreUpdateToOneWithWhereWithoutOwnerInput, Prisma.StoreUpdateWithoutOwnerInput>, Prisma.StoreUncheckedUpdateWithoutOwnerInput>;
};
export type StoreUncheckedUpdateOneWithoutOwnerNestedInput = {
    create?: Prisma.XOR<Prisma.StoreCreateWithoutOwnerInput, Prisma.StoreUncheckedCreateWithoutOwnerInput>;
    connectOrCreate?: Prisma.StoreCreateOrConnectWithoutOwnerInput;
    upsert?: Prisma.StoreUpsertWithoutOwnerInput;
    disconnect?: Prisma.StoreWhereInput | boolean;
    delete?: Prisma.StoreWhereInput | boolean;
    connect?: Prisma.StoreWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.StoreUpdateToOneWithWhereWithoutOwnerInput, Prisma.StoreUpdateWithoutOwnerInput>, Prisma.StoreUncheckedUpdateWithoutOwnerInput>;
};
export type StoreCreateNestedOneWithoutProductsInput = {
    create?: Prisma.XOR<Prisma.StoreCreateWithoutProductsInput, Prisma.StoreUncheckedCreateWithoutProductsInput>;
    connectOrCreate?: Prisma.StoreCreateOrConnectWithoutProductsInput;
    connect?: Prisma.StoreWhereUniqueInput;
};
export type StoreUpdateOneRequiredWithoutProductsNestedInput = {
    create?: Prisma.XOR<Prisma.StoreCreateWithoutProductsInput, Prisma.StoreUncheckedCreateWithoutProductsInput>;
    connectOrCreate?: Prisma.StoreCreateOrConnectWithoutProductsInput;
    upsert?: Prisma.StoreUpsertWithoutProductsInput;
    connect?: Prisma.StoreWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.StoreUpdateToOneWithWhereWithoutProductsInput, Prisma.StoreUpdateWithoutProductsInput>, Prisma.StoreUncheckedUpdateWithoutProductsInput>;
};
export type StoreCreateNestedOneWithoutOrdersInput = {
    create?: Prisma.XOR<Prisma.StoreCreateWithoutOrdersInput, Prisma.StoreUncheckedCreateWithoutOrdersInput>;
    connectOrCreate?: Prisma.StoreCreateOrConnectWithoutOrdersInput;
    connect?: Prisma.StoreWhereUniqueInput;
};
export type StoreUpdateOneRequiredWithoutOrdersNestedInput = {
    create?: Prisma.XOR<Prisma.StoreCreateWithoutOrdersInput, Prisma.StoreUncheckedCreateWithoutOrdersInput>;
    connectOrCreate?: Prisma.StoreCreateOrConnectWithoutOrdersInput;
    upsert?: Prisma.StoreUpsertWithoutOrdersInput;
    connect?: Prisma.StoreWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.StoreUpdateToOneWithWhereWithoutOrdersInput, Prisma.StoreUpdateWithoutOrdersInput>, Prisma.StoreUncheckedUpdateWithoutOrdersInput>;
};
export type StoreCreateWithoutCampusInput = {
    name: string;
    owner: Prisma.UserCreateNestedOneWithoutStoreInput;
    products?: Prisma.ProductCreateNestedManyWithoutStoreInput;
    orders?: Prisma.OrderCreateNestedManyWithoutStoreInput;
};
export type StoreUncheckedCreateWithoutCampusInput = {
    id?: number;
    name: string;
    ownerId: number;
    products?: Prisma.ProductUncheckedCreateNestedManyWithoutStoreInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutStoreInput;
};
export type StoreCreateOrConnectWithoutCampusInput = {
    where: Prisma.StoreWhereUniqueInput;
    create: Prisma.XOR<Prisma.StoreCreateWithoutCampusInput, Prisma.StoreUncheckedCreateWithoutCampusInput>;
};
export type StoreCreateManyCampusInputEnvelope = {
    data: Prisma.StoreCreateManyCampusInput | Prisma.StoreCreateManyCampusInput[];
    skipDuplicates?: boolean;
};
export type StoreUpsertWithWhereUniqueWithoutCampusInput = {
    where: Prisma.StoreWhereUniqueInput;
    update: Prisma.XOR<Prisma.StoreUpdateWithoutCampusInput, Prisma.StoreUncheckedUpdateWithoutCampusInput>;
    create: Prisma.XOR<Prisma.StoreCreateWithoutCampusInput, Prisma.StoreUncheckedCreateWithoutCampusInput>;
};
export type StoreUpdateWithWhereUniqueWithoutCampusInput = {
    where: Prisma.StoreWhereUniqueInput;
    data: Prisma.XOR<Prisma.StoreUpdateWithoutCampusInput, Prisma.StoreUncheckedUpdateWithoutCampusInput>;
};
export type StoreUpdateManyWithWhereWithoutCampusInput = {
    where: Prisma.StoreScalarWhereInput;
    data: Prisma.XOR<Prisma.StoreUpdateManyMutationInput, Prisma.StoreUncheckedUpdateManyWithoutCampusInput>;
};
export type StoreScalarWhereInput = {
    AND?: Prisma.StoreScalarWhereInput | Prisma.StoreScalarWhereInput[];
    OR?: Prisma.StoreScalarWhereInput[];
    NOT?: Prisma.StoreScalarWhereInput | Prisma.StoreScalarWhereInput[];
    id?: Prisma.IntFilter<"Store"> | number;
    name?: Prisma.StringFilter<"Store"> | string;
    ownerId?: Prisma.IntFilter<"Store"> | number;
    campusId?: Prisma.IntFilter<"Store"> | number;
};
export type StoreCreateWithoutOwnerInput = {
    name: string;
    campus: Prisma.CampusCreateNestedOneWithoutStoresInput;
    products?: Prisma.ProductCreateNestedManyWithoutStoreInput;
    orders?: Prisma.OrderCreateNestedManyWithoutStoreInput;
};
export type StoreUncheckedCreateWithoutOwnerInput = {
    id?: number;
    name: string;
    campusId: number;
    products?: Prisma.ProductUncheckedCreateNestedManyWithoutStoreInput;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutStoreInput;
};
export type StoreCreateOrConnectWithoutOwnerInput = {
    where: Prisma.StoreWhereUniqueInput;
    create: Prisma.XOR<Prisma.StoreCreateWithoutOwnerInput, Prisma.StoreUncheckedCreateWithoutOwnerInput>;
};
export type StoreUpsertWithoutOwnerInput = {
    update: Prisma.XOR<Prisma.StoreUpdateWithoutOwnerInput, Prisma.StoreUncheckedUpdateWithoutOwnerInput>;
    create: Prisma.XOR<Prisma.StoreCreateWithoutOwnerInput, Prisma.StoreUncheckedCreateWithoutOwnerInput>;
    where?: Prisma.StoreWhereInput;
};
export type StoreUpdateToOneWithWhereWithoutOwnerInput = {
    where?: Prisma.StoreWhereInput;
    data: Prisma.XOR<Prisma.StoreUpdateWithoutOwnerInput, Prisma.StoreUncheckedUpdateWithoutOwnerInput>;
};
export type StoreUpdateWithoutOwnerInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    campus?: Prisma.CampusUpdateOneRequiredWithoutStoresNestedInput;
    products?: Prisma.ProductUpdateManyWithoutStoreNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutStoreNestedInput;
};
export type StoreUncheckedUpdateWithoutOwnerInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    campusId?: Prisma.IntFieldUpdateOperationsInput | number;
    products?: Prisma.ProductUncheckedUpdateManyWithoutStoreNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutStoreNestedInput;
};
export type StoreCreateWithoutProductsInput = {
    name: string;
    owner: Prisma.UserCreateNestedOneWithoutStoreInput;
    campus: Prisma.CampusCreateNestedOneWithoutStoresInput;
    orders?: Prisma.OrderCreateNestedManyWithoutStoreInput;
};
export type StoreUncheckedCreateWithoutProductsInput = {
    id?: number;
    name: string;
    ownerId: number;
    campusId: number;
    orders?: Prisma.OrderUncheckedCreateNestedManyWithoutStoreInput;
};
export type StoreCreateOrConnectWithoutProductsInput = {
    where: Prisma.StoreWhereUniqueInput;
    create: Prisma.XOR<Prisma.StoreCreateWithoutProductsInput, Prisma.StoreUncheckedCreateWithoutProductsInput>;
};
export type StoreUpsertWithoutProductsInput = {
    update: Prisma.XOR<Prisma.StoreUpdateWithoutProductsInput, Prisma.StoreUncheckedUpdateWithoutProductsInput>;
    create: Prisma.XOR<Prisma.StoreCreateWithoutProductsInput, Prisma.StoreUncheckedCreateWithoutProductsInput>;
    where?: Prisma.StoreWhereInput;
};
export type StoreUpdateToOneWithWhereWithoutProductsInput = {
    where?: Prisma.StoreWhereInput;
    data: Prisma.XOR<Prisma.StoreUpdateWithoutProductsInput, Prisma.StoreUncheckedUpdateWithoutProductsInput>;
};
export type StoreUpdateWithoutProductsInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    owner?: Prisma.UserUpdateOneRequiredWithoutStoreNestedInput;
    campus?: Prisma.CampusUpdateOneRequiredWithoutStoresNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutStoreNestedInput;
};
export type StoreUncheckedUpdateWithoutProductsInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    ownerId?: Prisma.IntFieldUpdateOperationsInput | number;
    campusId?: Prisma.IntFieldUpdateOperationsInput | number;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutStoreNestedInput;
};
export type StoreCreateWithoutOrdersInput = {
    name: string;
    owner: Prisma.UserCreateNestedOneWithoutStoreInput;
    campus: Prisma.CampusCreateNestedOneWithoutStoresInput;
    products?: Prisma.ProductCreateNestedManyWithoutStoreInput;
};
export type StoreUncheckedCreateWithoutOrdersInput = {
    id?: number;
    name: string;
    ownerId: number;
    campusId: number;
    products?: Prisma.ProductUncheckedCreateNestedManyWithoutStoreInput;
};
export type StoreCreateOrConnectWithoutOrdersInput = {
    where: Prisma.StoreWhereUniqueInput;
    create: Prisma.XOR<Prisma.StoreCreateWithoutOrdersInput, Prisma.StoreUncheckedCreateWithoutOrdersInput>;
};
export type StoreUpsertWithoutOrdersInput = {
    update: Prisma.XOR<Prisma.StoreUpdateWithoutOrdersInput, Prisma.StoreUncheckedUpdateWithoutOrdersInput>;
    create: Prisma.XOR<Prisma.StoreCreateWithoutOrdersInput, Prisma.StoreUncheckedCreateWithoutOrdersInput>;
    where?: Prisma.StoreWhereInput;
};
export type StoreUpdateToOneWithWhereWithoutOrdersInput = {
    where?: Prisma.StoreWhereInput;
    data: Prisma.XOR<Prisma.StoreUpdateWithoutOrdersInput, Prisma.StoreUncheckedUpdateWithoutOrdersInput>;
};
export type StoreUpdateWithoutOrdersInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    owner?: Prisma.UserUpdateOneRequiredWithoutStoreNestedInput;
    campus?: Prisma.CampusUpdateOneRequiredWithoutStoresNestedInput;
    products?: Prisma.ProductUpdateManyWithoutStoreNestedInput;
};
export type StoreUncheckedUpdateWithoutOrdersInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    ownerId?: Prisma.IntFieldUpdateOperationsInput | number;
    campusId?: Prisma.IntFieldUpdateOperationsInput | number;
    products?: Prisma.ProductUncheckedUpdateManyWithoutStoreNestedInput;
};
export type StoreCreateManyCampusInput = {
    id?: number;
    name: string;
    ownerId: number;
};
export type StoreUpdateWithoutCampusInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    owner?: Prisma.UserUpdateOneRequiredWithoutStoreNestedInput;
    products?: Prisma.ProductUpdateManyWithoutStoreNestedInput;
    orders?: Prisma.OrderUpdateManyWithoutStoreNestedInput;
};
export type StoreUncheckedUpdateWithoutCampusInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    ownerId?: Prisma.IntFieldUpdateOperationsInput | number;
    products?: Prisma.ProductUncheckedUpdateManyWithoutStoreNestedInput;
    orders?: Prisma.OrderUncheckedUpdateManyWithoutStoreNestedInput;
};
export type StoreUncheckedUpdateManyWithoutCampusInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    ownerId?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type StoreCountOutputType = {
    products: number;
    orders: number;
};
export type StoreCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    products?: boolean | StoreCountOutputTypeCountProductsArgs;
    orders?: boolean | StoreCountOutputTypeCountOrdersArgs;
};
export type StoreCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StoreCountOutputTypeSelect<ExtArgs> | null;
};
export type StoreCountOutputTypeCountProductsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.ProductWhereInput;
};
export type StoreCountOutputTypeCountOrdersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.OrderWhereInput;
};
export type StoreSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    ownerId?: boolean;
    campusId?: boolean;
    owner?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    campus?: boolean | Prisma.CampusDefaultArgs<ExtArgs>;
    products?: boolean | Prisma.Store$productsArgs<ExtArgs>;
    orders?: boolean | Prisma.Store$ordersArgs<ExtArgs>;
    _count?: boolean | Prisma.StoreCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["store"]>;
export type StoreSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    ownerId?: boolean;
    campusId?: boolean;
    owner?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    campus?: boolean | Prisma.CampusDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["store"]>;
export type StoreSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    ownerId?: boolean;
    campusId?: boolean;
    owner?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    campus?: boolean | Prisma.CampusDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["store"]>;
export type StoreSelectScalar = {
    id?: boolean;
    name?: boolean;
    ownerId?: boolean;
    campusId?: boolean;
};
export type StoreOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "ownerId" | "campusId", ExtArgs["result"]["store"]>;
export type StoreInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    owner?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    campus?: boolean | Prisma.CampusDefaultArgs<ExtArgs>;
    products?: boolean | Prisma.Store$productsArgs<ExtArgs>;
    orders?: boolean | Prisma.Store$ordersArgs<ExtArgs>;
    _count?: boolean | Prisma.StoreCountOutputTypeDefaultArgs<ExtArgs>;
};
export type StoreIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    owner?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    campus?: boolean | Prisma.CampusDefaultArgs<ExtArgs>;
};
export type StoreIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    owner?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    campus?: boolean | Prisma.CampusDefaultArgs<ExtArgs>;
};
export type $StorePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Store";
    objects: {
        owner: Prisma.$UserPayload<ExtArgs>;
        campus: Prisma.$CampusPayload<ExtArgs>;
        products: Prisma.$ProductPayload<ExtArgs>[];
        orders: Prisma.$OrderPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        name: string;
        ownerId: number;
        campusId: number;
    }, ExtArgs["result"]["store"]>;
    composites: {};
};
export type StoreGetPayload<S extends boolean | null | undefined | StoreDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$StorePayload, S>;
export type StoreCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<StoreFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: StoreCountAggregateInputType | true;
};
export interface StoreDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Store'];
        meta: {
            name: 'Store';
        };
    };
    findUnique<T extends StoreFindUniqueArgs>(args: Prisma.SelectSubset<T, StoreFindUniqueArgs<ExtArgs>>): Prisma.Prisma__StoreClient<runtime.Types.Result.GetResult<Prisma.$StorePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends StoreFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, StoreFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__StoreClient<runtime.Types.Result.GetResult<Prisma.$StorePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends StoreFindFirstArgs>(args?: Prisma.SelectSubset<T, StoreFindFirstArgs<ExtArgs>>): Prisma.Prisma__StoreClient<runtime.Types.Result.GetResult<Prisma.$StorePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends StoreFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, StoreFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__StoreClient<runtime.Types.Result.GetResult<Prisma.$StorePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends StoreFindManyArgs>(args?: Prisma.SelectSubset<T, StoreFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StorePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends StoreCreateArgs>(args: Prisma.SelectSubset<T, StoreCreateArgs<ExtArgs>>): Prisma.Prisma__StoreClient<runtime.Types.Result.GetResult<Prisma.$StorePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends StoreCreateManyArgs>(args?: Prisma.SelectSubset<T, StoreCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends StoreCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, StoreCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StorePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends StoreDeleteArgs>(args: Prisma.SelectSubset<T, StoreDeleteArgs<ExtArgs>>): Prisma.Prisma__StoreClient<runtime.Types.Result.GetResult<Prisma.$StorePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends StoreUpdateArgs>(args: Prisma.SelectSubset<T, StoreUpdateArgs<ExtArgs>>): Prisma.Prisma__StoreClient<runtime.Types.Result.GetResult<Prisma.$StorePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends StoreDeleteManyArgs>(args?: Prisma.SelectSubset<T, StoreDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends StoreUpdateManyArgs>(args: Prisma.SelectSubset<T, StoreUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends StoreUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, StoreUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StorePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends StoreUpsertArgs>(args: Prisma.SelectSubset<T, StoreUpsertArgs<ExtArgs>>): Prisma.Prisma__StoreClient<runtime.Types.Result.GetResult<Prisma.$StorePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends StoreCountArgs>(args?: Prisma.Subset<T, StoreCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], StoreCountAggregateOutputType> : number>;
    aggregate<T extends StoreAggregateArgs>(args: Prisma.Subset<T, StoreAggregateArgs>): Prisma.PrismaPromise<GetStoreAggregateType<T>>;
    groupBy<T extends StoreGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: StoreGroupByArgs['orderBy'];
    } : {
        orderBy?: StoreGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, StoreGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStoreGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: StoreFieldRefs;
}
export interface Prisma__StoreClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    owner<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    campus<T extends Prisma.CampusDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CampusDefaultArgs<ExtArgs>>): Prisma.Prisma__CampusClient<runtime.Types.Result.GetResult<Prisma.$CampusPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    products<T extends Prisma.Store$productsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Store$productsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$ProductPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    orders<T extends Prisma.Store$ordersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Store$ordersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface StoreFieldRefs {
    readonly id: Prisma.FieldRef<"Store", 'Int'>;
    readonly name: Prisma.FieldRef<"Store", 'String'>;
    readonly ownerId: Prisma.FieldRef<"Store", 'Int'>;
    readonly campusId: Prisma.FieldRef<"Store", 'Int'>;
}
export type StoreFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StoreSelect<ExtArgs> | null;
    omit?: Prisma.StoreOmit<ExtArgs> | null;
    include?: Prisma.StoreInclude<ExtArgs> | null;
    where: Prisma.StoreWhereUniqueInput;
};
export type StoreFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StoreSelect<ExtArgs> | null;
    omit?: Prisma.StoreOmit<ExtArgs> | null;
    include?: Prisma.StoreInclude<ExtArgs> | null;
    where: Prisma.StoreWhereUniqueInput;
};
export type StoreFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StoreSelect<ExtArgs> | null;
    omit?: Prisma.StoreOmit<ExtArgs> | null;
    include?: Prisma.StoreInclude<ExtArgs> | null;
    where?: Prisma.StoreWhereInput;
    orderBy?: Prisma.StoreOrderByWithRelationInput | Prisma.StoreOrderByWithRelationInput[];
    cursor?: Prisma.StoreWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StoreScalarFieldEnum | Prisma.StoreScalarFieldEnum[];
};
export type StoreFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StoreSelect<ExtArgs> | null;
    omit?: Prisma.StoreOmit<ExtArgs> | null;
    include?: Prisma.StoreInclude<ExtArgs> | null;
    where?: Prisma.StoreWhereInput;
    orderBy?: Prisma.StoreOrderByWithRelationInput | Prisma.StoreOrderByWithRelationInput[];
    cursor?: Prisma.StoreWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StoreScalarFieldEnum | Prisma.StoreScalarFieldEnum[];
};
export type StoreFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StoreSelect<ExtArgs> | null;
    omit?: Prisma.StoreOmit<ExtArgs> | null;
    include?: Prisma.StoreInclude<ExtArgs> | null;
    where?: Prisma.StoreWhereInput;
    orderBy?: Prisma.StoreOrderByWithRelationInput | Prisma.StoreOrderByWithRelationInput[];
    cursor?: Prisma.StoreWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.StoreScalarFieldEnum | Prisma.StoreScalarFieldEnum[];
};
export type StoreCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StoreSelect<ExtArgs> | null;
    omit?: Prisma.StoreOmit<ExtArgs> | null;
    include?: Prisma.StoreInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StoreCreateInput, Prisma.StoreUncheckedCreateInput>;
};
export type StoreCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.StoreCreateManyInput | Prisma.StoreCreateManyInput[];
    skipDuplicates?: boolean;
};
export type StoreCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StoreSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.StoreOmit<ExtArgs> | null;
    data: Prisma.StoreCreateManyInput | Prisma.StoreCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.StoreIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type StoreUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StoreSelect<ExtArgs> | null;
    omit?: Prisma.StoreOmit<ExtArgs> | null;
    include?: Prisma.StoreInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StoreUpdateInput, Prisma.StoreUncheckedUpdateInput>;
    where: Prisma.StoreWhereUniqueInput;
};
export type StoreUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.StoreUpdateManyMutationInput, Prisma.StoreUncheckedUpdateManyInput>;
    where?: Prisma.StoreWhereInput;
    limit?: number;
};
export type StoreUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StoreSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.StoreOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.StoreUpdateManyMutationInput, Prisma.StoreUncheckedUpdateManyInput>;
    where?: Prisma.StoreWhereInput;
    limit?: number;
    include?: Prisma.StoreIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type StoreUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StoreSelect<ExtArgs> | null;
    omit?: Prisma.StoreOmit<ExtArgs> | null;
    include?: Prisma.StoreInclude<ExtArgs> | null;
    where: Prisma.StoreWhereUniqueInput;
    create: Prisma.XOR<Prisma.StoreCreateInput, Prisma.StoreUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.StoreUpdateInput, Prisma.StoreUncheckedUpdateInput>;
};
export type StoreDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StoreSelect<ExtArgs> | null;
    omit?: Prisma.StoreOmit<ExtArgs> | null;
    include?: Prisma.StoreInclude<ExtArgs> | null;
    where: Prisma.StoreWhereUniqueInput;
};
export type StoreDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StoreWhereInput;
    limit?: number;
};
export type Store$productsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ProductSelect<ExtArgs> | null;
    omit?: Prisma.ProductOmit<ExtArgs> | null;
    include?: Prisma.ProductInclude<ExtArgs> | null;
    where?: Prisma.ProductWhereInput;
    orderBy?: Prisma.ProductOrderByWithRelationInput | Prisma.ProductOrderByWithRelationInput[];
    cursor?: Prisma.ProductWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ProductScalarFieldEnum | Prisma.ProductScalarFieldEnum[];
};
export type Store$ordersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.OrderSelect<ExtArgs> | null;
    omit?: Prisma.OrderOmit<ExtArgs> | null;
    include?: Prisma.OrderInclude<ExtArgs> | null;
    where?: Prisma.OrderWhereInput;
    orderBy?: Prisma.OrderOrderByWithRelationInput | Prisma.OrderOrderByWithRelationInput[];
    cursor?: Prisma.OrderWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.OrderScalarFieldEnum | Prisma.OrderScalarFieldEnum[];
};
export type StoreDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.StoreSelect<ExtArgs> | null;
    omit?: Prisma.StoreOmit<ExtArgs> | null;
    include?: Prisma.StoreInclude<ExtArgs> | null;
};
