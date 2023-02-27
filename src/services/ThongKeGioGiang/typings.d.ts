declare module ThongKeGioGiang {
  export interface Record {
    hinhThuc: string;
    hinhThucDaoTaoId: number;
    gio: number;
  }

  export interface IRecordChiTiet {
    tenLop: string; // 'BSA1457-20221-01';
    tenHocPhan: string; // 'Bán lẻ trực tuyến';
    gio: number; //30;
    gioLyThuyet: number; // 0;
    gioThucHanh: number; //30;
  }
}
