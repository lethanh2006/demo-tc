declare module OdooObject {
  export interface INamHoc {
    id: number;
    ten_nam_hoc: string; // "2021-2022"
    nam_hoc: number; // 2021
  }

  export interface ILopTinChi {
    id: number;
    ma_lop: string;
    sinh_vien_ids: number[];
    giang_vien_ids: number[];
    so_thu_tu_lop: number;
    ky_nam_hoc_id: [number, string];
    mon_hoc_ids: [number, string];
  }

  export interface IKhoaSinhVien {
    id: number;
    so_thu_tu_khoa: number;
    ten_hien_thi: string;
  }

  export interface INganh {
    id: number;
    name: [number, string];
    ten_nganh_viet_tat: string;
  }

  export interface ILopHanhChinh {
    id: number;
    ten_lop_hanh_chinh: string;
    nganh: [number, string];
    chuyen_nganh: [number, string];
  }

  export interface IChuyenNganh {
    id: number;
    name: string;
    ma_chuyen_nganh: string;
    nganh_id: [number, string];
  }

  export interface IHinhThucDaoTao {
    id: number;
    ten_hinh_thuc_dao_tao: string;
    ten_hinh_thuc_dao_tao_viet_tat: string;
    url_huong_dan_thanh_toan: string;
  }
}
