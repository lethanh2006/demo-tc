import { getTienTrinhThucTe } from '@/services/TienTrinhHocTap/tientrinhhoctap';
import type { TienTrinhHocTap } from '@/services/TienTrinhHocTap/typing';
import { Descriptions, Modal, Spin } from 'antd';
import _ from 'lodash';
import { useEffect, useState } from 'react';
import CardHocPhan from '../components/CardHocPhan';

const TienTrinhThucTe = () => {
  const [loading, setLoading] = useState(true);
  const [modalHocKy, setModalHocKy] = useState(false);
  const [recordHocKy, setRecordHocKy] = useState<TienTrinhHocTap.ITienTrinhThucTe>();
  const [danhSachHocKy, setDanhSachHocKy] = useState<TienTrinhHocTap.ITienTrinhThucTe[]>();

  const fetch = async () => {
    await getTienTrinhThucTe().then((response) => {
      setDanhSachHocKy(response.data?.data);
      setLoading(false);
    });
  };

  const convertHocKy = (hk: string) => {
    if (hk.length !== 5) return '';
    const nam = +hk.slice(0, 4);
    return `Kỳ ${hk.slice(4)} năm học ${nam}-${nam + 1}`;
  };

  useEffect(() => {
    fetch();
  }, []);

  return (
    <Spin spinning={loading}>
      {danhSachHocKy
        ?.filter((hk) => hk.hocPhan?.length || hk.diemTichLuyKy)
        ?.map((hocKy) => (
          <div className="row-hoc-ky" key={hocKy.hocKy}>
            <div
              className={`col-hoc-ky ${hocKy.diemTichLuyKy && 'col-link'}`}
              onClick={() => {
                // if (hocKy.diemTichLuyKy) {
                //   setRecordHocKy(hocKy);
                //   setModalHocKy(true);
                // }
              }}
            >
              <h4>{convertHocKy(hocKy.hocKy)}</h4>
              <span className="tin-chi">({_.sumBy(hocKy.hocPhan, (p) => p.so_tin_chi)} TC)</span>
            </div>
            <div className="col-chi-tiet">
              {hocKy.hocPhan?.map((hocPhan) => (
                <CardHocPhan hocPhan={hocPhan} key={hocPhan.id} />
              ))}
            </div>
          </div>
        ))}

      <Modal
        title="Tích lũy học kỳ"
        visible={modalHocKy}
        onCancel={() => setModalHocKy(false)}
        okButtonProps={{ hidden: true }}
        cancelText="Đóng"
        // bodyStyle={{ padding: 0 }}
      >
        <Descriptions column={1} bordered>
          <Descriptions.Item label="Học kỳ">
            {convertHocKy(recordHocKy?.hocKy ?? '')}
          </Descriptions.Item>
          <Descriptions.Item label="Tổng số tín chỉ đã đăng ký">
            {recordHocKy?.diemTichLuyKy?.tong_so_tin_chi_da_dang_ky ?? 'Chưa cập nhật'}
          </Descriptions.Item>
          {/* <Descriptions.Item label="Tổng số tín chỉ trong học kỳ">
            {recordHocKy?.diemTichLuyKy?.tong_so_tin_chi_trong_hoc_ky ?? 'Chưa cập nhật'}
          </Descriptions.Item> */}
          <Descriptions.Item label="Tổng số tín chỉ tích lũy sau học kỳ">
            {recordHocKy?.diemTichLuyKy?.tong_so_tin_chi_tich_luy_sau_hoc_ky ?? 'Chưa cập nhật'}
          </Descriptions.Item>
          <Descriptions.Item label="Số tín chỉ trượt trong học kỳ">
            {recordHocKy?.diemTichLuyKy?.so_tin_chi_truot_trong_hoc_ky ?? 'Chưa cập nhật'}
          </Descriptions.Item>
          {/* <Descriptions.Item label="Tổng số tín chỉ trượt">
            {recordHocKy?.diemTichLuyKy?.tong_so_tin_chi_truot ?? 'Chưa cập nhật'}
          </Descriptions.Item> */}
          <Descriptions.Item label="Điểm TB học kỳ (hệ 4)">
            {recordHocKy?.diemTichLuyKy?.diem_tb_chung_hoc_ky_thang_4 ?? 'Chưa cập nhật'}
          </Descriptions.Item>
          {/* <Descriptions.Item label="Điểm CPA (hệ 4)">
            {recordHocKy?.diemTichLuyKy?.diem_tb_tich_luy_hoc_ky_thang_4 ?? 'Chưa cập nhật'}
          </Descriptions.Item> */}
        </Descriptions>
      </Modal>
    </Spin>
  );
};

export default TienTrinhThucTe;
