import { Button, Col, Modal, Row } from 'antd';
import { useModel } from 'umi';

const ModalThongKeDotThu = (props: { visible: boolean; setVisible: (a: boolean) => any }) => {
  const { record } = useModel('dotthu');
  const { visible, setVisible } = props;

  return (
    <Modal
      title="Thống kê đợt thu"
      visible={visible}
      onCancel={() => setVisible(false)}
      footer={null}
    >
      <Row gutter={[12, 12]}>
        <Col span={24}>
          <b>Tổng phải thu:</b>
        </Col>
        <Col span={24}>
          <b>Tổng đã thu:</b>
        </Col>
        <Col span={24}>
          <b>Số tiền đã thu:</b>
        </Col>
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
