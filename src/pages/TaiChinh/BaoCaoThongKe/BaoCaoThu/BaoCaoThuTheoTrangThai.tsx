import { Col, Empty, Row, Spin } from 'antd';
import { useModel } from 'umi';

const BaoCaoThuTheoTrangThai = () => {
  const { loading } = useModel('thongketaichinh');

  return (
    <Row gutter={[8, 8]}>
      <Col span={24}>
        <h3 style={{ margin: 0 }}>Thống kê theo trạng thái</h3>
      </Col>

      <Col span={24}>
        <Spin spinning={loading}>
          {<Empty description="Không có dữ liệu thống kê" style={{ margin: '32px 0' }} />}
        </Spin>
      </Col>
    </Row>
  );
};

export default BaoCaoThuTheoTrangThai;
