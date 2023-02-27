import { Col, Row } from 'antd';
import CardThanhToan from './CardThanhToan';
import CardThongKeDiaPhuong from './CardThongKeDiaPhuong';
import CardThongKeNgay from './CardThongKeNgay';
import CardThongKeTruong from './CardThongKeTruong';

const DashBoardThanhToan = () => {
  return (
    <Row gutter={[12, 12]}>
      <Col span={24} md={12} xl={14}>
        <Row gutter={[12, 12]}>
          <Col span={24}>
            <CardThanhToan />
          </Col>

          <Col span={24}>
            <CardThongKeNgay />
          </Col>

          <Col span={24}>
            <CardThongKeTruong />
          </Col>
        </Row>
      </Col>

      <Col span={24} md={12} xl={10} style={{ height: 'auto' }}>
        <CardThongKeDiaPhuong />
      </Col>
    </Row>
  );
};

export default DashBoardThanhToan;
