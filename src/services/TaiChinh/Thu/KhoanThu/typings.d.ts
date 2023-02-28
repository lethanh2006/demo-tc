declare module KhoanThu {
  export interface Record {
    _id: string;
    ma: string;
    ten: string;
    dinhKy: string;
    thuTheoDot: boolean;
    nguonThu: NguonThu.Record;
    thuocTinhLoc: string[];
  }
}
