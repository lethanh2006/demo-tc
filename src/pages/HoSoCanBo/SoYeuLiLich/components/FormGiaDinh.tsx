import rules from '@/utils/rules';
import { Col, Form, Input, Row } from 'antd';

const FormGiaDinh = () => {
  return (
    <>
      <Form.Item label="Họ và tên" name="ho_va_ten" rules={[...rules.required]}>
        <Input />
      </Form.Item>

      <Row gutter={12}>
        <Col span={12}>
          <Form.Item label="Mối quan hệ" name="moi_quan_he" rules={[...rules.required]}>
            <Input />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item label="Năm sinh" name="nam_sinh">
            <Input />
          </Form.Item>
        </Col>
      </Row>

      <Form.Item
        label="Thông tin chi tiết"
        name="thong_tin"
        tooltip="Quê quán, nghề nghiệp, chức danh, chức vụ, đơn vị công tác,
          học tập, nơi ở (trong, ngoài nước); thành viên các tổ chức chính trị - xã hội …?)"
      >
        <Input.TextArea />
      </Form.Item>
    </>
  );
};

export default FormGiaDinh;
