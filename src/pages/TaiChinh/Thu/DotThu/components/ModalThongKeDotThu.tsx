import BaoCaoThuTheoNgay from '@/pages/TaiChinh/BaoCaoThongKe/BaoCaoThu/BaoCaoThuTheoNgay';
import { EKieuHienThi } from '@/services/TaiChinh/constant';
import { getTongHopThu } from '@/services/TaiChinh/ThongKe';
import { type ThongKeTaiChinh } from '@/services/TaiChinh/ThongKe/typing';
import { tienVietNam } from '@/utils/utils';
import { Button, Col, Modal, Row } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';

const ModalThongKeDotThu = (props: { visible: boolean; setVisible: (a: boolean) => any }) => {
  const { record: recordDotThu } = useModel('dotthu');
  const { setFilterParams, filterParams } = useModel('thongketaichinh');
  const { visible, setVisible } = props;
  const [dataTongHop, setDataTongHop] = useState<{ tongPhaiThu: number; tongDaThu: number }>();

  useEffect(() => {
    if (recordDotThu?._id) {
      const param: ThongKeTaiChinh.TFilterBaoCao = {
        dot: recordDotThu._id,
        kieuHienThi: EKieuHienThi.NAM,
      };
      getTongHopThu(param).then((response) => {
        setDataTongHop(response.data?.data);
      });
      setFilterParams(param);
    }
  }, [recordDotThu?._id]);

  return (
    <Modal
      title="Thống kê đợt thu"
      visible={visible}
      onCancel={() => setVisible(false)}
      footer={null}
      width={800}
    >
      <Row gutter={[12, 12]}>
        <Col span={24}>
          Tổng phải thu: <b>{tienVietNam(dataTongHop?.tongPhaiThu ?? 0)}</b>
          <br />
          Tổng đã thu: <b>{tienVietNam(dataTongHop?.tongDaThu ?? 0)}</b>
        </Col>

        {filterParams.dot ? (
          <Col span={24}>
            <BaoCaoThuTheoNgay />
          </Col>
        ) : null}

        <Col span={24}>
          <div style={{ textAlign: 'center' }}>
            <Button onClick={() => setVisible(false)}>Đóng</Button>
          </div>
        </Col>
      </Row>
    </Modal>
  );
};

export default ModalThongKeDotThu;
