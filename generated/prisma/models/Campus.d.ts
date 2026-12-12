import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type CampusModel = runtime.Types.Result.DefaultSelection<Prisma.$CampusPayload>;
export type AggregateCampus = {
    _count: CampusCountAggregateOutputType | null;
    _avg: CampusAvgAggregateOutputType | null;
    _sum: CampusSumAggregateOutputType | null;
    _min: CampusMinAggregateOutputType | null;
    _max: CampusMaxAggregateOutputType | null;
};
export type CampusAvgAggregateOutputType = {
    id: number | null;
};
export type CampusSumAggregateOutputType = {
    id: number | null;
};
export type CampusMinAggregateOutputType = {
    id: number | null;
    name: string | null;
    emailDomain: string | null;
};
export type CampusMaxAggregateOutputType = {
    id: number | null;
    name: string | null;
    emailDomain: string | null;
};
export type CampusCountAggregateOutputType = {
    id: number;
    name: number;
    emailDomain: number;
    _all: number;
};
export type CampusAvgAggregateInputType = {
    id?: true;
};
export type CampusSumAggregateInputType = {
    id?: true;
};
export type CampusMinAggregateInputType = {
    id?: true;
    name?: true;
    emailDomain?: true;
};
export type CampusMaxAggregateInputType = {
    id?: true;
    name?: true;
    emailDomain?: true;
};
export type CampusCountAggregateInputType = {
    id?: true;
    name?: true;
    emailDomain?: true;
    _all?: true;
};
export type CampusAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CampusWhereInput;
    orderBy?: Prisma.CampusOrderByWithRelationInput | Prisma.CampusOrderByWithRelationInput[];
    cursor?: Prisma.CampusWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CampusCountAggregateInputType;
    _avg?: CampusAvgAggregateInputType;
    _sum?: CampusSumAggregateInputType;
    _min?: CampusMinAggregateInputType;
    _max?: CampusMaxAggregateInputType;
};
export type GetCampusAggregateType<T extends CampusAggregateArgs> = {
    [P in keyof T & keyof AggregateCampus]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCampus[P]> : Prisma.GetScalarType<T[P], AggregateCampus[P]>;
};
export type CampusGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CampusWhereInput;
    orderBy?: Prisma.CampusOrderByWithAggregationInput | Prisma.CampusOrderByWithAggregationInput[];
    by: Prisma.CampusScalarFieldEnum[] | Prisma.CampusScalarFieldEnum;
    having?: Prisma.CampusScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CampusCountAggregateInputType | true;
    _avg?: CampusAvgAggregateInputType;
    _sum?: CampusSumAggregateInputType;
    _min?: CampusMinAggregateInputType;
    _max?: CampusMaxAggregateInputType;
};
export type CampusGroupByOutputType = {
    id: number;
    name: string;
    emailDomain: string;
    _count: CampusCountAggregateOutputType | null;
    _avg: CampusAvgAggregateOutputType | null;
    _sum: CampusSumAggregateOutputType | null;
    _min: CampusMinAggregateOutputType | null;
    _max: CampusMaxAggregateOutputType | null;
};
export type GetCampusGroupByPayload<T extends CampusGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CampusGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CampusGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CampusGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CampusGroupByOutputType[P]>;
}>>;
export type CampusWhereInput = {
    AND?: Prisma.CampusWhereInput | Prisma.CampusWhereInput[];
    OR?: Prisma.CampusWhereInput[];
    NOT?: Prisma.CampusWhereInput | Prisma.CampusWhereInput[];
    id?: Prisma.IntFilter<"Campus"> | number;
    name?: Prisma.StringFilter<"Campus"> | string;
    emailDomain?: Prisma.StringFilter<"Campus"> | string;
    users?: Prisma.UserListRelationFilter;
    stores?: Prisma.StoreListRelationFilter;
};
export type CampusOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    emailDomain?: Prisma.SortOrder;
    users?: Prisma.UserOrderByRelationAggregateInput;
    stores?: Prisma.StoreOrderByRelationAggregateInput;
};
export type CampusWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    emailDomain?: string;
    AND?: Prisma.CampusWhereInput | Prisma.CampusWhereInput[];
    OR?: Prisma.CampusWhereInput[];
    NOT?: Prisma.CampusWhereInput | Prisma.CampusWhereInput[];
    name?: Prisma.StringFilter<"Campus"> | string;
    users?: Prisma.UserListRelationFilter;
    stores?: Prisma.StoreListRelationFilter;
}, "id" | "emailDomain">;
export type CampusOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    emailDomain?: Prisma.SortOrder;
    _count?: Prisma.CampusCountOrderByAggregateInput;
    _avg?: Prisma.CampusAvgOrderByAggregateInput;
    _max?: Prisma.CampusMaxOrderByAggregateInput;
    _min?: Prisma.CampusMinOrderByAggregateInput;
    _sum?: Prisma.CampusSumOrderByAggregateInput;
};
export type CampusScalarWhereWithAggregatesInput = {
    AND?: Prisma.CampusScalarWhereWithAggregatesInput | Prisma.CampusScalarWhereWithAggregatesInput[];
    OR?: Prisma.CampusScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CampusScalarWhereWithAggregatesInput | Prisma.CampusScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Campus"> | number;
    name?: Prisma.StringWithAggregatesFilter<"Campus"> | string;
    emailDomain?: Prisma.StringWithAggregatesFilter<"Campus"> | string;
};
export type CampusCreateInput = {
    name: string;
    emailDomain: string;
    users?: Prisma.UserCreateNestedManyWithoutCampusInput;
    stores?: Prisma.StoreCreateNestedManyWithoutCampusInput;
};
export type CampusUncheckedCreateInput = {
    id?: number;
    name: string;
    emailDomain: string;
    users?: Prisma.UserUncheckedCreateNestedManyWithoutCampusInput;
    stores?: Prisma.StoreUncheckedCreateNestedManyWithoutCampusInput;
};
export type CampusUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    emailDomain?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.UserUpdateManyWithoutCampusNestedInput;
    stores?: Prisma.StoreUpdateManyWithoutCampusNestedInput;
};
export type CampusUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    emailDomain?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.UserUncheckedUpdateManyWithoutCampusNestedInput;
    stores?: Prisma.StoreUncheckedUpdateManyWithoutCampusNestedInput;
};
export type CampusCreateManyInput = {
    id?: number;
    name: string;
    emailDomain: string;
};
export type CampusUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    emailDomain?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type CampusUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    emailDomain?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type CampusCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    emailDomain?: Prisma.SortOrder;
};
export type CampusAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type CampusMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    emailDomain?: Prisma.SortOrder;
};
export type CampusMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    emailDomain?: Prisma.SortOrder;
};
export type CampusSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
};
export type CampusScalarRelationFilter = {
    is?: Prisma.CampusWhereInput;
    isNot?: Prisma.CampusWhereInput;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type CampusCreateNestedOneWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.CampusCreateWithoutUsersInput, Prisma.CampusUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.CampusCreateOrConnectWithoutUsersInput;
    connect?: Prisma.CampusWhereUniqueInput;
};
export type CampusUpdateOneRequiredWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.CampusCreateWithoutUsersInput, Prisma.CampusUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.CampusCreateOrConnectWithoutUsersInput;
    upsert?: Prisma.CampusUpsertWithoutUsersInput;
    connect?: Prisma.CampusWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CampusUpdateToOneWithWhereWithoutUsersInput, Prisma.CampusUpdateWithoutUsersInput>, Prisma.CampusUncheckedUpdateWithoutUsersInput>;
};
export type CampusCreateNestedOneWithoutStoresInput = {
    create?: Prisma.XOR<Prisma.CampusCreateWithoutStoresInput, Prisma.CampusUncheckedCreateWithoutStoresInput>;
    connectOrCreate?: Prisma.CampusCreateOrConnectWithoutStoresInput;
    connect?: Prisma.CampusWhereUniqueInput;
};
export type CampusUpdateOneRequiredWithoutStoresNestedInput = {
    create?: Prisma.XOR<Prisma.CampusCreateWithoutStoresInput, Prisma.CampusUncheckedCreateWithoutStoresInput>;
    connectOrCreate?: Prisma.CampusCreateOrConnectWithoutStoresInput;
    upsert?: Prisma.CampusUpsertWithoutStoresInput;
    connect?: Prisma.CampusWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CampusUpdateToOneWithWhereWithoutStoresInput, Prisma.CampusUpdateWithoutStoresInput>, Prisma.CampusUncheckedUpdateWithoutStoresInput>;
};
export type CampusCreateWithoutUsersInput = {
    name: string;
    emailDomain: string;
    stores?: Prisma.StoreCreateNestedManyWithoutCampusInput;
};
export type CampusUncheckedCreateWithoutUsersInput = {
    id?: number;
    name: string;
    emailDomain: string;
    stores?: Prisma.StoreUncheckedCreateNestedManyWithoutCampusInput;
};
export type CampusCreateOrConnectWithoutUsersInput = {
    where: Prisma.CampusWhereUniqueInput;
    create: Prisma.XOR<Prisma.CampusCreateWithoutUsersInput, Prisma.CampusUncheckedCreateWithoutUsersInput>;
};
export type CampusUpsertWithoutUsersInput = {
    update: Prisma.XOR<Prisma.CampusUpdateWithoutUsersInput, Prisma.CampusUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.CampusCreateWithoutUsersInput, Prisma.CampusUncheckedCreateWithoutUsersInput>;
    where?: Prisma.CampusWhereInput;
};
export type CampusUpdateToOneWithWhereWithoutUsersInput = {
    where?: Prisma.CampusWhereInput;
    data: Prisma.XOR<Prisma.CampusUpdateWithoutUsersInput, Prisma.CampusUncheckedUpdateWithoutUsersInput>;
};
export type CampusUpdateWithoutUsersInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    emailDomain?: Prisma.StringFieldUpdateOperationsInput | string;
    stores?: Prisma.StoreUpdateManyWithoutCampusNestedInput;
};
export type CampusUncheckedUpdateWithoutUsersInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    emailDomain?: Prisma.StringFieldUpdateOperationsInput | string;
    stores?: Prisma.StoreUncheckedUpdateManyWithoutCampusNestedInput;
};
export type CampusCreateWithoutStoresInput = {
    name: string;
    emailDomain: string;
    users?: Prisma.UserCreateNestedManyWithoutCampusInput;
};
export type CampusUncheckedCreateWithoutStoresInput = {
    id?: number;
    name: string;
    emailDomain: string;
    users?: Prisma.UserUncheckedCreateNestedManyWithoutCampusInput;
};
export type CampusCreateOrConnectWithoutStoresInput = {
    where: Prisma.CampusWhereUniqueInput;
    create: Prisma.XOR<Prisma.CampusCreateWithoutStoresInput, Prisma.CampusUncheckedCreateWithoutStoresInput>;
};
export type CampusUpsertWithoutStoresInput = {
    update: Prisma.XOR<Prisma.CampusUpdateWithoutStoresInput, Prisma.CampusUncheckedUpdateWithoutStoresInput>;
    create: Prisma.XOR<Prisma.CampusCreateWithoutStoresInput, Prisma.CampusUncheckedCreateWithoutStoresInput>;
    where?: Prisma.CampusWhereInput;
};
export type CampusUpdateToOneWithWhereWithoutStoresInput = {
    where?: Prisma.CampusWhereInput;
    data: Prisma.XOR<Prisma.CampusUpdateWithoutStoresInput, Prisma.CampusUncheckedUpdateWithoutStoresInput>;
};
export type CampusUpdateWithoutStoresInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    emailDomain?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.UserUpdateManyWithoutCampusNestedInput;
};
export type CampusUncheckedUpdateWithoutStoresInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    emailDomain?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.UserUncheckedUpdateManyWithoutCampusNestedInput;
};
export type CampusCountOutputType = {
    users: number;
    stores: number;
};
export type CampusCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | CampusCountOutputTypeCountUsersArgs;
    stores?: boolean | CampusCountOutputTypeCountStoresArgs;
};
export type CampusCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampusCountOutputTypeSelect<ExtArgs> | null;
};
export type CampusCountOutputTypeCountUsersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.UserWhereInput;
};
export type CampusCountOutputTypeCountStoresArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.StoreWhereInput;
};
export type CampusSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    emailDomain?: boolean;
    users?: boolean | Prisma.Campus$usersArgs<ExtArgs>;
    stores?: boolean | Prisma.Campus$storesArgs<ExtArgs>;
    _count?: boolean | Prisma.CampusCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["campus"]>;
export type CampusSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    emailDomain?: boolean;
}, ExtArgs["result"]["campus"]>;
export type CampusSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    emailDomain?: boolean;
}, ExtArgs["result"]["campus"]>;
export type CampusSelectScalar = {
    id?: boolean;
    name?: boolean;
    emailDomain?: boolean;
};
export type CampusOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "emailDomain", ExtArgs["result"]["campus"]>;
export type CampusInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.Campus$usersArgs<ExtArgs>;
    stores?: boolean | Prisma.Campus$storesArgs<ExtArgs>;
    _count?: boolean | Prisma.CampusCountOutputTypeDefaultArgs<ExtArgs>;
};
export type CampusIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type CampusIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $CampusPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Campus";
    objects: {
        users: Prisma.$UserPayload<ExtArgs>[];
        stores: Prisma.$StorePayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        name: string;
        emailDomain: string;
    }, ExtArgs["result"]["campus"]>;
    composites: {};
};
export type CampusGetPayload<S extends boolean | null | undefined | CampusDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CampusPayload, S>;
export type CampusCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CampusFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CampusCountAggregateInputType | true;
};
export interface CampusDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Campus'];
        meta: {
            name: 'Campus';
        };
    };
    findUnique<T extends CampusFindUniqueArgs>(args: Prisma.SelectSubset<T, CampusFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CampusClient<runtime.Types.Result.GetResult<Prisma.$CampusPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends CampusFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CampusFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CampusClient<runtime.Types.Result.GetResult<Prisma.$CampusPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends CampusFindFirstArgs>(args?: Prisma.SelectSubset<T, CampusFindFirstArgs<ExtArgs>>): Prisma.Prisma__CampusClient<runtime.Types.Result.GetResult<Prisma.$CampusPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends CampusFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CampusFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CampusClient<runtime.Types.Result.GetResult<Prisma.$CampusPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends CampusFindManyArgs>(args?: Prisma.SelectSubset<T, CampusFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CampusPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends CampusCreateArgs>(args: Prisma.SelectSubset<T, CampusCreateArgs<ExtArgs>>): Prisma.Prisma__CampusClient<runtime.Types.Result.GetResult<Prisma.$CampusPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends CampusCreateManyArgs>(args?: Prisma.SelectSubset<T, CampusCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends CampusCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, CampusCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CampusPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends CampusDeleteArgs>(args: Prisma.SelectSubset<T, CampusDeleteArgs<ExtArgs>>): Prisma.Prisma__CampusClient<runtime.Types.Result.GetResult<Prisma.$CampusPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends CampusUpdateArgs>(args: Prisma.SelectSubset<T, CampusUpdateArgs<ExtArgs>>): Prisma.Prisma__CampusClient<runtime.Types.Result.GetResult<Prisma.$CampusPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends CampusDeleteManyArgs>(args?: Prisma.SelectSubset<T, CampusDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends CampusUpdateManyArgs>(args: Prisma.SelectSubset<T, CampusUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends CampusUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, CampusUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CampusPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends CampusUpsertArgs>(args: Prisma.SelectSubset<T, CampusUpsertArgs<ExtArgs>>): Prisma.Prisma__CampusClient<runtime.Types.Result.GetResult<Prisma.$CampusPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends CampusCountArgs>(args?: Prisma.Subset<T, CampusCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CampusCountAggregateOutputType> : number>;
    aggregate<T extends CampusAggregateArgs>(args: Prisma.Subset<T, CampusAggregateArgs>): Prisma.PrismaPromise<GetCampusAggregateType<T>>;
    groupBy<T extends CampusGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CampusGroupByArgs['orderBy'];
    } : {
        orderBy?: CampusGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CampusGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCampusGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: CampusFieldRefs;
}
export interface Prisma__CampusClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    users<T extends Prisma.Campus$usersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Campus$usersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    stores<T extends Prisma.Campus$storesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Campus$storesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$StorePayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface CampusFieldRefs {
    readonly id: Prisma.FieldRef<"Campus", 'Int'>;
    readonly name: Prisma.FieldRef<"Campus", 'String'>;
    readonly emailDomain: Prisma.FieldRef<"Campus", 'String'>;
}
export type CampusFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampusSelect<ExtArgs> | null;
    omit?: Prisma.CampusOmit<ExtArgs> | null;
    include?: Prisma.CampusInclude<ExtArgs> | null;
    where: Prisma.CampusWhereUniqueInput;
};
export type CampusFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampusSelect<ExtArgs> | null;
    omit?: Prisma.CampusOmit<ExtArgs> | null;
    include?: Prisma.CampusInclude<ExtArgs> | null;
    where: Prisma.CampusWhereUniqueInput;
};
export type CampusFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampusSelect<ExtArgs> | null;
    omit?: Prisma.CampusOmit<ExtArgs> | null;
    include?: Prisma.CampusInclude<ExtArgs> | null;
    where?: Prisma.CampusWhereInput;
    orderBy?: Prisma.CampusOrderByWithRelationInput | Prisma.CampusOrderByWithRelationInput[];
    cursor?: Prisma.CampusWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CampusScalarFieldEnum | Prisma.CampusScalarFieldEnum[];
};
export type CampusFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampusSelect<ExtArgs> | null;
    omit?: Prisma.CampusOmit<ExtArgs> | null;
    include?: Prisma.CampusInclude<ExtArgs> | null;
    where?: Prisma.CampusWhereInput;
    orderBy?: Prisma.CampusOrderByWithRelationInput | Prisma.CampusOrderByWithRelationInput[];
    cursor?: Prisma.CampusWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CampusScalarFieldEnum | Prisma.CampusScalarFieldEnum[];
};
export type CampusFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampusSelect<ExtArgs> | null;
    omit?: Prisma.CampusOmit<ExtArgs> | null;
    include?: Prisma.CampusInclude<ExtArgs> | null;
    where?: Prisma.CampusWhereInput;
    orderBy?: Prisma.CampusOrderByWithRelationInput | Prisma.CampusOrderByWithRelationInput[];
    cursor?: Prisma.CampusWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CampusScalarFieldEnum | Prisma.CampusScalarFieldEnum[];
};
export type CampusCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampusSelect<ExtArgs> | null;
    omit?: Prisma.CampusOmit<ExtArgs> | null;
    include?: Prisma.CampusInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CampusCreateInput, Prisma.CampusUncheckedCreateInput>;
};
export type CampusCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.CampusCreateManyInput | Prisma.CampusCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CampusCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampusSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CampusOmit<ExtArgs> | null;
    data: Prisma.CampusCreateManyInput | Prisma.CampusCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CampusUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampusSelect<ExtArgs> | null;
    omit?: Prisma.CampusOmit<ExtArgs> | null;
    include?: Prisma.CampusInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CampusUpdateInput, Prisma.CampusUncheckedUpdateInput>;
    where: Prisma.CampusWhereUniqueInput;
};
export type CampusUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.CampusUpdateManyMutationInput, Prisma.CampusUncheckedUpdateManyInput>;
    where?: Prisma.CampusWhereInput;
    limit?: number;
};
export type CampusUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampusSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CampusOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CampusUpdateManyMutationInput, Prisma.CampusUncheckedUpdateManyInput>;
    where?: Prisma.CampusWhereInput;
    limit?: number;
};
export type CampusUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampusSelect<ExtArgs> | null;
    omit?: Prisma.CampusOmit<ExtArgs> | null;
    include?: Prisma.CampusInclude<ExtArgs> | null;
    where: Prisma.CampusWhereUniqueInput;
    create: Prisma.XOR<Prisma.CampusCreateInput, Prisma.CampusUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.CampusUpdateInput, Prisma.CampusUncheckedUpdateInput>;
};
export type CampusDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampusSelect<ExtArgs> | null;
    omit?: Prisma.CampusOmit<ExtArgs> | null;
    include?: Prisma.CampusInclude<ExtArgs> | null;
    where: Prisma.CampusWhereUniqueInput;
};
export type CampusDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CampusWhereInput;
    limit?: number;
};
export type Campus$usersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.UserSelect<ExtArgs> | null;
    omit?: Prisma.UserOmit<ExtArgs> | null;
    include?: Prisma.UserInclude<ExtArgs> | null;
    where?: Prisma.UserWhereInput;
    orderBy?: Prisma.UserOrderByWithRelationInput | Prisma.UserOrderByWithRelationInput[];
    cursor?: Prisma.UserWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UserScalarFieldEnum | Prisma.UserScalarFieldEnum[];
};
export type Campus$storesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type CampusDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CampusSelect<ExtArgs> | null;
    omit?: Prisma.CampusOmit<ExtArgs> | null;
    include?: Prisma.CampusInclude<ExtArgs> | null;
};
