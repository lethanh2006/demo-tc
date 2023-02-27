import rules from '@/utils/rules';
import { Col, Form, Input, InputNumber, Row } from 'antd';

const FormLuong = () => {
  return (
    <>
      <Row gutter={12}>
        <Col span={12}>
          <Form.Item label="Tháng, năm" name="thang_nam" rules={[...rules.required]}>
            <Input />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item label="Mã số" name="ma_so">
            <Input />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item label="Bậc lương" name="ma_ngach">
            <Input />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item label="Hệ số lương" name="he_so_luong">
            <InputNumber style={{ width: '100%' }} />
          </Form.Item>
        </Col>
      </Row>
    </>
  );
};

export default FormLuong;
