declare module QuanLyLePhi {
  export interface Record {
    _id: string;
    active: boolean;
    code: string;
    createdAt: string;
    name: string;
    prices: [
      {
        active: boolean;
        createdAt: string;
        currency: string;
        name: string;
        product: string;
        unitAmount: number;
        updatedAt: string;
        _id: string;
      },
    ];
    updatedAt: string;
  }
}
