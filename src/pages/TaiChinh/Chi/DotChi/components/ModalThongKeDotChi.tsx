import { Button, Col, Modal, Row } from 'antd';
import { useModel } from 'umi';

const ModalThongKeDotChi = (props: { visible: boolean; setVisible: (a: boolean) => any }) => {
  const { record } = useModel('dotchi');
  const { visible, setVisible } = props;

  return (
    <Modal
      title="Thống kê đợt chi"
      visible={visible}
      onCancel={() => setVisible(false)}
      footer={null}
    >
      <Row gutter={[12, 12]}>
        <Col span={24}>
          <b>Tổng phải chi:</b>
        </Col>
        <Col span={24}>
          <b>Tổng đã chi:</b>
        </Col>
        <Col span={24}>
          <b>Số tiền đã chi:</b>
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

export default ModalThongKeDotChi;
