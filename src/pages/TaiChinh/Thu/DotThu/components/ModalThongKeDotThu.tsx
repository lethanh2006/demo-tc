import BaoCaoThuTheoNgay from '@/pages/TaiChinh/BaoCaoThongKe/BaoCaoThu/BaoCaoThuTheoNgay';
import { getTongHopThu } from '@/services/TaiChinh/ThongKe';
import { type ThongKeTaiChinh } from '@/services/TaiChinh/ThongKe/typing';
import { EKieuHienThi } from '@/services/TaiChinh/constant';
import { tienVietNam } from '@/utils/utils';
import { Button, Col, Modal, Row, Tabs } from 'antd';
import { useEffect, useState } from 'react';
import { useModel } from 'umi';
import TableChiTietThu from '../../ChiTietThu/components/TableChiTietThu';

const ModalThongKeDotThu = (props: { visible: boolean; setVisible: (a: boolean) => any }) => {
  const { record: recordDotThu } = useModel('dotthu');
  const { setFilterParams, filterParams } = useModel('thongketaichinh');
  const { visible, setVisible } = props;
  const [dataTongHop, setDataTongHop] = useState<{ tongPhaiThu: number; tongDaThu: number }>();
  const [tabActive, setTabActive] = useState('1');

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
      width={tabActive === '1' ? 800 : 1000}
      bodyStyle={{ paddingTop: 0 }}
    >
      <Tabs activeKey={tabActive} onChange={(tab) => setTabActive(tab)}>
        <Tabs.TabPane key="1" tab="Tổng quan" />
        <Tabs.TabPane key="2" tab="Chi tiết thu" />
      </Tabs>

      {tabActive === '1' ? (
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
        </Row>
      ) : (
        <TableChiTietThu dotThu={recordDotThu?._id} />
      )}

      <div style={{ textAlign: 'center', marginTop: 12 }}>
        <Button onClick={() => setVisible(false)}>Đóng</Button>
      </div>
    </Modal>
  );
};

export default ModalThongKeDotThu;
