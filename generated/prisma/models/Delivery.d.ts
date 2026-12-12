import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type DeliveryModel = runtime.Types.Result.DefaultSelection<Prisma.$DeliveryPayload>;
export type AggregateDelivery = {
    _count: DeliveryCountAggregateOutputType | null;
    _avg: DeliveryAvgAggregateOutputType | null;
    _sum: DeliverySumAggregateOutputType | null;
    _min: DeliveryMinAggregateOutputType | null;
    _max: DeliveryMaxAggregateOutputType | null;
};
export type DeliveryAvgAggregateOutputType = {
    id: number | null;
    orderId: number | null;
};
export type DeliverySumAggregateOutputType = {
    id: number | null;
    orderId: number | null;
};
export type DeliveryMinAggregateOutputType = {
    id: number | null;
    orderId: number | null;
    status: string | null;
    pickupLocation: string | null;
};
export type DeliveryMaxAggregateOutputType = {
    id: number | null;
    orderId: number | null;
    status: string | null;
    pickupLocation: string | null;
};
export type DeliveryCountAggregateOutputType = {
    id: number;
    orderId: number;
    status: number;
    pickupLocation: number;
    _all: number;
};
export type DeliveryAvgAggregateInputType = {
    id?: true;
    orderId?: true;
};
export type DeliverySumAggregateInputType = {
    id?: true;
    orderId?: true;
};
export type DeliveryMinAggregateInputType = {
    id?: true;
    orderId?: true;
    status?: true;
    pickupLocation?: true;
};
export type DeliveryMaxAggregateInputType = {
    id?: true;
    orderId?: true;
    status?: true;
    pickupLocation?: true;
};
export type DeliveryCountAggregateInputType = {
    id?: true;
    orderId?: true;
    status?: true;
    pickupLocation?: true;
    _all?: true;
};
export type DeliveryAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DeliveryWhereInput;
    orderBy?: Prisma.DeliveryOrderByWithRelationInput | Prisma.DeliveryOrderByWithRelationInput[];
    cursor?: Prisma.DeliveryWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | DeliveryCountAggregateInputType;
    _avg?: DeliveryAvgAggregateInputType;
    _sum?: DeliverySumAggregateInputType;
    _min?: DeliveryMinAggregateInputType;
    _max?: DeliveryMaxAggregateInputType;
};
export type GetDeliveryAggregateType<T extends DeliveryAggregateArgs> = {
    [P in keyof T & keyof AggregateDelivery]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateDelivery[P]> : Prisma.GetScalarType<T[P], AggregateDelivery[P]>;
};
export type DeliveryGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DeliveryWhereInput;
    orderBy?: Prisma.DeliveryOrderByWithAggregationInput | Prisma.DeliveryOrderByWithAggregationInput[];
    by: Prisma.DeliveryScalarFieldEnum[] | Prisma.DeliveryScalarFieldEnum;
    having?: Prisma.DeliveryScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: DeliveryCountAggregateInputType | true;
    _avg?: DeliveryAvgAggregateInputType;
    _sum?: DeliverySumAggregateInputType;
    _min?: DeliveryMinAggregateInputType;
    _max?: DeliveryMaxAggregateInputType;
};
export type DeliveryGroupByOutputType = {
    id: number;
    orderId: number;
    status: string;
    pickupLocation: string | null;
    _count: DeliveryCountAggregateOutputType | null;
    _avg: DeliveryAvgAggregateOutputType | null;
    _sum: DeliverySumAggregateOutputType | null;
    _min: DeliveryMinAggregateOutputType | null;
    _max: DeliveryMaxAggregateOutputType | null;
};
export type GetDeliveryGroupByPayload<T extends DeliveryGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<DeliveryGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof DeliveryGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], DeliveryGroupByOutputType[P]> : Prisma.GetScalarType<T[P], DeliveryGroupByOutputType[P]>;
}>>;
export type DeliveryWhereInput = {
    AND?: Prisma.DeliveryWhereInput | Prisma.DeliveryWhereInput[];
    OR?: Prisma.DeliveryWhereInput[];
    NOT?: Prisma.DeliveryWhereInput | Prisma.DeliveryWhereInput[];
    id?: Prisma.IntFilter<"Delivery"> | number;
    orderId?: Prisma.IntFilter<"Delivery"> | number;
    status?: Prisma.StringFilter<"Delivery"> | string;
    pickupLocation?: Prisma.StringNullableFilter<"Delivery"> | string | null;
    order?: Prisma.XOR<Prisma.OrderScalarRelationFilter, Prisma.OrderWhereInput>;
};
export type DeliveryOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    pickupLocation?: Prisma.SortOrderInput | Prisma.SortOrder;
    order?: Prisma.OrderOrderByWithRelationInput;
};
export type DeliveryWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    orderId?: number;
    AND?: Prisma.DeliveryWhereInput | Prisma.DeliveryWhereInput[];
    OR?: Prisma.DeliveryWhereInput[];
    NOT?: Prisma.DeliveryWhereInput | Prisma.DeliveryWhereInput[];
    status?: Prisma.StringFilter<"Delivery"> | string;
    pickupLocation?: Prisma.StringNullableFilter<"Delivery"> | string | null;
    order?: Prisma.XOR<Prisma.OrderScalarRelationFilter, Prisma.OrderWhereInput>;
}, "id" | "orderId">;
export type DeliveryOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    pickupLocation?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.DeliveryCountOrderByAggregateInput;
    _avg?: Prisma.DeliveryAvgOrderByAggregateInput;
    _max?: Prisma.DeliveryMaxOrderByAggregateInput;
    _min?: Prisma.DeliveryMinOrderByAggregateInput;
    _sum?: Prisma.DeliverySumOrderByAggregateInput;
};
export type DeliveryScalarWhereWithAggregatesInput = {
    AND?: Prisma.DeliveryScalarWhereWithAggregatesInput | Prisma.DeliveryScalarWhereWithAggregatesInput[];
    OR?: Prisma.DeliveryScalarWhereWithAggregatesInput[];
    NOT?: Prisma.DeliveryScalarWhereWithAggregatesInput | Prisma.DeliveryScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"Delivery"> | number;
    orderId?: Prisma.IntWithAggregatesFilter<"Delivery"> | number;
    status?: Prisma.StringWithAggregatesFilter<"Delivery"> | string;
    pickupLocation?: Prisma.StringNullableWithAggregatesFilter<"Delivery"> | string | null;
};
export type DeliveryCreateInput = {
    status: string;
    pickupLocation?: string | null;
    order: Prisma.OrderCreateNestedOneWithoutDeliveryInput;
};
export type DeliveryUncheckedCreateInput = {
    id?: number;
    orderId: number;
    status: string;
    pickupLocation?: string | null;
};
export type DeliveryUpdateInput = {
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    pickupLocation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    order?: Prisma.OrderUpdateOneRequiredWithoutDeliveryNestedInput;
};
export type DeliveryUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    orderId?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    pickupLocation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type DeliveryCreateManyInput = {
    id?: number;
    orderId: number;
    status: string;
    pickupLocation?: string | null;
};
export type DeliveryUpdateManyMutationInput = {
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    pickupLocation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type DeliveryUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    orderId?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    pickupLocation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type DeliveryNullableScalarRelationFilter = {
    is?: Prisma.DeliveryWhereInput | null;
    isNot?: Prisma.DeliveryWhereInput | null;
};
export type DeliveryCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    pickupLocation?: Prisma.SortOrder;
};
export type DeliveryAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
};
export type DeliveryMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    pickupLocation?: Prisma.SortOrder;
};
export type DeliveryMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    pickupLocation?: Prisma.SortOrder;
};
export type DeliverySumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    orderId?: Prisma.SortOrder;
};
export type DeliveryCreateNestedOneWithoutOrderInput = {
    create?: Prisma.XOR<Prisma.DeliveryCreateWithoutOrderInput, Prisma.DeliveryUncheckedCreateWithoutOrderInput>;
    connectOrCreate?: Prisma.DeliveryCreateOrConnectWithoutOrderInput;
    connect?: Prisma.DeliveryWhereUniqueInput;
};
export type DeliveryUncheckedCreateNestedOneWithoutOrderInput = {
    create?: Prisma.XOR<Prisma.DeliveryCreateWithoutOrderInput, Prisma.DeliveryUncheckedCreateWithoutOrderInput>;
    connectOrCreate?: Prisma.DeliveryCreateOrConnectWithoutOrderInput;
    connect?: Prisma.DeliveryWhereUniqueInput;
};
export type DeliveryUpdateOneWithoutOrderNestedInput = {
    create?: Prisma.XOR<Prisma.DeliveryCreateWithoutOrderInput, Prisma.DeliveryUncheckedCreateWithoutOrderInput>;
    connectOrCreate?: Prisma.DeliveryCreateOrConnectWithoutOrderInput;
    upsert?: Prisma.DeliveryUpsertWithoutOrderInput;
    disconnect?: Prisma.DeliveryWhereInput | boolean;
    delete?: Prisma.DeliveryWhereInput | boolean;
    connect?: Prisma.DeliveryWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.DeliveryUpdateToOneWithWhereWithoutOrderInput, Prisma.DeliveryUpdateWithoutOrderInput>, Prisma.DeliveryUncheckedUpdateWithoutOrderInput>;
};
export type DeliveryUncheckedUpdateOneWithoutOrderNestedInput = {
    create?: Prisma.XOR<Prisma.DeliveryCreateWithoutOrderInput, Prisma.DeliveryUncheckedCreateWithoutOrderInput>;
    connectOrCreate?: Prisma.DeliveryCreateOrConnectWithoutOrderInput;
    upsert?: Prisma.DeliveryUpsertWithoutOrderInput;
    disconnect?: Prisma.DeliveryWhereInput | boolean;
    delete?: Prisma.DeliveryWhereInput | boolean;
    connect?: Prisma.DeliveryWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.DeliveryUpdateToOneWithWhereWithoutOrderInput, Prisma.DeliveryUpdateWithoutOrderInput>, Prisma.DeliveryUncheckedUpdateWithoutOrderInput>;
};
export type DeliveryCreateWithoutOrderInput = {
    status: string;
    pickupLocation?: string | null;
};
export type DeliveryUncheckedCreateWithoutOrderInput = {
    id?: number;
    status: string;
    pickupLocation?: string | null;
};
export type DeliveryCreateOrConnectWithoutOrderInput = {
    where: Prisma.DeliveryWhereUniqueInput;
    create: Prisma.XOR<Prisma.DeliveryCreateWithoutOrderInput, Prisma.DeliveryUncheckedCreateWithoutOrderInput>;
};
export type DeliveryUpsertWithoutOrderInput = {
    update: Prisma.XOR<Prisma.DeliveryUpdateWithoutOrderInput, Prisma.DeliveryUncheckedUpdateWithoutOrderInput>;
    create: Prisma.XOR<Prisma.DeliveryCreateWithoutOrderInput, Prisma.DeliveryUncheckedCreateWithoutOrderInput>;
    where?: Prisma.DeliveryWhereInput;
};
export type DeliveryUpdateToOneWithWhereWithoutOrderInput = {
    where?: Prisma.DeliveryWhereInput;
    data: Prisma.XOR<Prisma.DeliveryUpdateWithoutOrderInput, Prisma.DeliveryUncheckedUpdateWithoutOrderInput>;
};
export type DeliveryUpdateWithoutOrderInput = {
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    pickupLocation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type DeliveryUncheckedUpdateWithoutOrderInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    pickupLocation?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type DeliverySelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    orderId?: boolean;
    status?: boolean;
    pickupLocation?: boolean;
    order?: boolean | Prisma.OrderDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["delivery"]>;
export type DeliverySelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    orderId?: boolean;
    status?: boolean;
    pickupLocation?: boolean;
    order?: boolean | Prisma.OrderDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["delivery"]>;
export type DeliverySelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    orderId?: boolean;
    status?: boolean;
    pickupLocation?: boolean;
    order?: boolean | Prisma.OrderDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["delivery"]>;
export type DeliverySelectScalar = {
    id?: boolean;
    orderId?: boolean;
    status?: boolean;
    pickupLocation?: boolean;
};
export type DeliveryOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "orderId" | "status" | "pickupLocation", ExtArgs["result"]["delivery"]>;
export type DeliveryInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    order?: boolean | Prisma.OrderDefaultArgs<ExtArgs>;
};
export type DeliveryIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    order?: boolean | Prisma.OrderDefaultArgs<ExtArgs>;
};
export type DeliveryIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    order?: boolean | Prisma.OrderDefaultArgs<ExtArgs>;
};
export type $DeliveryPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Delivery";
    objects: {
        order: Prisma.$OrderPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        orderId: number;
        status: string;
        pickupLocation: string | null;
    }, ExtArgs["result"]["delivery"]>;
    composites: {};
};
export type DeliveryGetPayload<S extends boolean | null | undefined | DeliveryDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$DeliveryPayload, S>;
export type DeliveryCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<DeliveryFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: DeliveryCountAggregateInputType | true;
};
export interface DeliveryDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Delivery'];
        meta: {
            name: 'Delivery';
        };
    };
    findUnique<T extends DeliveryFindUniqueArgs>(args: Prisma.SelectSubset<T, DeliveryFindUniqueArgs<ExtArgs>>): Prisma.Prisma__DeliveryClient<runtime.Types.Result.GetResult<Prisma.$DeliveryPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends DeliveryFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, DeliveryFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__DeliveryClient<runtime.Types.Result.GetResult<Prisma.$DeliveryPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends DeliveryFindFirstArgs>(args?: Prisma.SelectSubset<T, DeliveryFindFirstArgs<ExtArgs>>): Prisma.Prisma__DeliveryClient<runtime.Types.Result.GetResult<Prisma.$DeliveryPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends DeliveryFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, DeliveryFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__DeliveryClient<runtime.Types.Result.GetResult<Prisma.$DeliveryPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends DeliveryFindManyArgs>(args?: Prisma.SelectSubset<T, DeliveryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DeliveryPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends DeliveryCreateArgs>(args: Prisma.SelectSubset<T, DeliveryCreateArgs<ExtArgs>>): Prisma.Prisma__DeliveryClient<runtime.Types.Result.GetResult<Prisma.$DeliveryPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends DeliveryCreateManyArgs>(args?: Prisma.SelectSubset<T, DeliveryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends DeliveryCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, DeliveryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DeliveryPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends DeliveryDeleteArgs>(args: Prisma.SelectSubset<T, DeliveryDeleteArgs<ExtArgs>>): Prisma.Prisma__DeliveryClient<runtime.Types.Result.GetResult<Prisma.$DeliveryPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends DeliveryUpdateArgs>(args: Prisma.SelectSubset<T, DeliveryUpdateArgs<ExtArgs>>): Prisma.Prisma__DeliveryClient<runtime.Types.Result.GetResult<Prisma.$DeliveryPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends DeliveryDeleteManyArgs>(args?: Prisma.SelectSubset<T, DeliveryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends DeliveryUpdateManyArgs>(args: Prisma.SelectSubset<T, DeliveryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends DeliveryUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, DeliveryUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DeliveryPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends DeliveryUpsertArgs>(args: Prisma.SelectSubset<T, DeliveryUpsertArgs<ExtArgs>>): Prisma.Prisma__DeliveryClient<runtime.Types.Result.GetResult<Prisma.$DeliveryPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends DeliveryCountArgs>(args?: Prisma.Subset<T, DeliveryCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], DeliveryCountAggregateOutputType> : number>;
    aggregate<T extends DeliveryAggregateArgs>(args: Prisma.Subset<T, DeliveryAggregateArgs>): Prisma.PrismaPromise<GetDeliveryAggregateType<T>>;
    groupBy<T extends DeliveryGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: DeliveryGroupByArgs['orderBy'];
    } : {
        orderBy?: DeliveryGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, DeliveryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDeliveryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: DeliveryFieldRefs;
}
export interface Prisma__DeliveryClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    order<T extends Prisma.OrderDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.OrderDefaultArgs<ExtArgs>>): Prisma.Prisma__OrderClient<runtime.Types.Result.GetResult<Prisma.$OrderPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface DeliveryFieldRefs {
    readonly id: Prisma.FieldRef<"Delivery", 'Int'>;
    readonly orderId: Prisma.FieldRef<"Delivery", 'Int'>;
    readonly status: Prisma.FieldRef<"Delivery", 'String'>;
    readonly pickupLocation: Prisma.FieldRef<"Delivery", 'String'>;
}
export type DeliveryFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DeliverySelect<ExtArgs> | null;
    omit?: Prisma.DeliveryOmit<ExtArgs> | null;
    include?: Prisma.DeliveryInclude<ExtArgs> | null;
    where: Prisma.DeliveryWhereUniqueInput;
};
export type DeliveryFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DeliverySelect<ExtArgs> | null;
    omit?: Prisma.DeliveryOmit<ExtArgs> | null;
    include?: Prisma.DeliveryInclude<ExtArgs> | null;
    where: Prisma.DeliveryWhereUniqueInput;
};
export type DeliveryFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DeliverySelect<ExtArgs> | null;
    omit?: Prisma.DeliveryOmit<ExtArgs> | null;
    include?: Prisma.DeliveryInclude<ExtArgs> | null;
    where?: Prisma.DeliveryWhereInput;
    orderBy?: Prisma.DeliveryOrderByWithRelationInput | Prisma.DeliveryOrderByWithRelationInput[];
    cursor?: Prisma.DeliveryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DeliveryScalarFieldEnum | Prisma.DeliveryScalarFieldEnum[];
};
export type DeliveryFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DeliverySelect<ExtArgs> | null;
    omit?: Prisma.DeliveryOmit<ExtArgs> | null;
    include?: Prisma.DeliveryInclude<ExtArgs> | null;
    where?: Prisma.DeliveryWhereInput;
    orderBy?: Prisma.DeliveryOrderByWithRelationInput | Prisma.DeliveryOrderByWithRelationInput[];
    cursor?: Prisma.DeliveryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DeliveryScalarFieldEnum | Prisma.DeliveryScalarFieldEnum[];
};
export type DeliveryFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DeliverySelect<ExtArgs> | null;
    omit?: Prisma.DeliveryOmit<ExtArgs> | null;
    include?: Prisma.DeliveryInclude<ExtArgs> | null;
    where?: Prisma.DeliveryWhereInput;
    orderBy?: Prisma.DeliveryOrderByWithRelationInput | Prisma.DeliveryOrderByWithRelationInput[];
    cursor?: Prisma.DeliveryWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DeliveryScalarFieldEnum | Prisma.DeliveryScalarFieldEnum[];
};
export type DeliveryCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DeliverySelect<ExtArgs> | null;
    omit?: Prisma.DeliveryOmit<ExtArgs> | null;
    include?: Prisma.DeliveryInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DeliveryCreateInput, Prisma.DeliveryUncheckedCreateInput>;
};
export type DeliveryCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.DeliveryCreateManyInput | Prisma.DeliveryCreateManyInput[];
    skipDuplicates?: boolean;
};
export type DeliveryCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DeliverySelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.DeliveryOmit<ExtArgs> | null;
    data: Prisma.DeliveryCreateManyInput | Prisma.DeliveryCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.DeliveryIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type DeliveryUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DeliverySelect<ExtArgs> | null;
    omit?: Prisma.DeliveryOmit<ExtArgs> | null;
    include?: Prisma.DeliveryInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DeliveryUpdateInput, Prisma.DeliveryUncheckedUpdateInput>;
    where: Prisma.DeliveryWhereUniqueInput;
};
export type DeliveryUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.DeliveryUpdateManyMutationInput, Prisma.DeliveryUncheckedUpdateManyInput>;
    where?: Prisma.DeliveryWhereInput;
    limit?: number;
};
export type DeliveryUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DeliverySelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.DeliveryOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DeliveryUpdateManyMutationInput, Prisma.DeliveryUncheckedUpdateManyInput>;
    where?: Prisma.DeliveryWhereInput;
    limit?: number;
    include?: Prisma.DeliveryIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type DeliveryUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DeliverySelect<ExtArgs> | null;
    omit?: Prisma.DeliveryOmit<ExtArgs> | null;
    include?: Prisma.DeliveryInclude<ExtArgs> | null;
    where: Prisma.DeliveryWhereUniqueInput;
    create: Prisma.XOR<Prisma.DeliveryCreateInput, Prisma.DeliveryUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.DeliveryUpdateInput, Prisma.DeliveryUncheckedUpdateInput>;
};
export type DeliveryDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DeliverySelect<ExtArgs> | null;
    omit?: Prisma.DeliveryOmit<ExtArgs> | null;
    include?: Prisma.DeliveryInclude<ExtArgs> | null;
    where: Prisma.DeliveryWhereUniqueInput;
};
export type DeliveryDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DeliveryWhereInput;
    limit?: number;
};
export type DeliveryDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DeliverySelect<ExtArgs> | null;
    omit?: Prisma.DeliveryOmit<ExtArgs> | null;
    include?: Prisma.DeliveryInclude<ExtArgs> | null;
};
