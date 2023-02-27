declare module IGiaDichVu {
  export interface Record {
    active: boolean;
    createdAt: string;
    currency: string;
    metaData: { loai: string; hinhThucDaoTaoId: number };
    name: string;
    product: {
      active: boolean;
      code: string;
      createdAt: string;
      name: string;
      prices: string[];
      updatedAt: string;
      _id: string;
    };

    unitAmount: number;
    updatedAt: string;
    _id: string;
  }
}
