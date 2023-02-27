import { useModel } from 'umi';
import ThanhToan from '@/components/ThanhToan';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { Button } from 'antd';
import { useEffect } from 'react';

const ThanhToanDangKyTinChi = () => {
  const {
    getDotDangKyNhuCauByKyHocModel,
    getThongTinKyHocModel,
    getPhieuDangKyByDotModel,
    recordDotNhuCau,
  } = useModel('dangkytinchi');
  const { record } = useModel('kyhoc');

  useEffect(() => {
    getDotDangKyNhuCauByKyHocModel(record?.id);
    getThongTinKyHocModel(record?.id);
  }, [record?.id]);

  useEffect(() => {
    getPhieuDangKyByDotModel();
  }, [recordDotNhuCau?.id]);

  useEffect(() => {
    window.scroll({ top: 0 });
  }, []);

  const { recordPhieuDangKy, setCurrent } = useModel('dangkytinchi');
  return (
    <>
      <ThanhToan
        identityCode={recordPhieuDangKy?.phieuDangKy?.ma_thanh_toan ?? ''}
        trangThaiThanhToan={
          recordPhieuDangKy?.phieuDangKy?.trang_thai_thanh_toan === true
            ? 'Đã thanh toán đủ'
            : 'Chưa thanh toán đủ'
        }
      />
      <div style={{ textAlign: 'center' }}>
        <Button
          onClick={() => {
            setCurrent(0);
          }}
          type="primary"
          icon={<ArrowLeftOutlined />}
        >
          Quay lại
        </Button>
      </div>
    </>
  );
};

export default ThanhToanDangKyTinChi;
