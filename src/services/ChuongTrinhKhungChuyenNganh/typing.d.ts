export declare module ChuongTrinhKhungChuyenNganh {
    export interface IChuyenNganh {
        id: number,
        name: string
    }

    export interface ITienTrinhKhung {
        hoc_ky: string; //'1';
        so_tin_chi_tu_chon_phai_hoc: number; //0;
        data: IChuongTrinhKhung[];
        tongSoTinCanHoc: number
    }

    export interface IChuongTrinhKhung {
        id: number;
        hoc_phan_id: [number, string]; // [3043, 'BAS1150'];
        ten_hoc_phan: string; // 'Triết học Mác - Lênin';
        hoc_ky: string; // '1';
        loai_hoc_phan: 'bat_buoc' | 'tu_chon'; // 'bat_buoc';
        so_tin_chi: number; //3;
        hoc?: 'CHUA_HOC'; // 'CHUA_HOC';
        hocPhan?: IHocPhan;
    }

    export interface ICtkChuyenNganhRecord {
        chuyen_nganh: IChuyenNganh;
        tienTrinh: ITienTrinhKhung[]
    }
}