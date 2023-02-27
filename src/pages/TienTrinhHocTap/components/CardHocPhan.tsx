import ModalChiTietDiemThanhPhan from '@/pages/LopTinChi/GocHocTap/components/ModalChiTietDiemThanhPhan';
import type { TienTrinhHocTap } from '@/services/TienTrinhHocTap/typing';
import { useState } from 'react';

const CardHocPhan = (props: {
  hocPhan?: TienTrinhHocTap.IHocPhan;
  chuongTrinhKhung?: TienTrinhHocTap.IChuongTrinhKhung;
  isChuyenNganh?: boolean;
}) => {
  const [modalVisible, setModalVisible] = useState(false);
  const { hocPhan, chuongTrinhKhung, isChuyenNganh } = props;
  const listDiem: string[] =
    hocPhan?.lichSuDiem?.map((diem) => diem.diem_tong_ket_dang_chu || '-') ?? [];
  if (
    listDiem?.slice(-1)[0] !== '-' &&
    (hocPhan?.hoc === 'DANG_HOC' || hocPhan?.hoc === 'DANG_HOC_LAI')
  )
    listDiem?.push('-');

  return (
    <div className="col-hoc-phan">
      <div
        className={`card-hoc-phan ${chuongTrinhKhung?.hoc === 'CHUA_HOC' && 'card-chua-hoc'} ${
          isChuyenNganh && 'card-chua-hoc'
        }`}
        onClick={() => setModalVisible(true)}
      >
        <h4 className={chuongTrinhKhung?.loai_hoc_phan || hocPhan?.loai_hoc_phan || ''}>
          {chuongTrinhKhung?.ten_hoc_phan ?? hocPhan?.ten_hoc_phan}
        </h4>
        <span className="tin-chi">({chuongTrinhKhung?.so_tin_chi ?? hocPhan?.so_tin_chi} TC)</span>
      </div>
      {listDiem?.map((diem, index) => (
        <div
          className={`bookmark bookmark-diem ${
            !diem || diem === '-'
              ? 'diem-gray'
              : diem.includes('A') || diem.includes('B')
              ? 'diem-green'
              : diem?.includes('F')
              ? 'diem-red'
              : 'diem-yellow'
          }`}
          style={{ left: 1 + index * 2 + 'rem' }}
          key={index}
        >
          {diem}
        </div>
      ))}
      {/* 
      {hocPhan?.hoc === 'DANG_HOC' ? (
        <div className="bookmark bookmark-dang-hoc" title="Đang học" />
      ) : hocPhan?.hoc === 'DANG_HOC_LAI' ? (
        <div className="bookmark bookmark-dang-hoc" title="Đang học lại" />
      ) : (
        <></>
      )} */}

      <ModalChiTietDiemThanhPhan
        setModalVisible={setModalVisible}
        modalVisible={modalVisible}
        dsDiemThanhPhan={hocPhan?.lichSuDiem}
        chuongTrinhKhung={chuongTrinhKhung}
        hocPhan={hocPhan}
      />
    </div>
  );
};

export default CardHocPhan;
