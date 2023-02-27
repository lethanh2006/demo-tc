import MyDatePicker from '@/components/MyDatePicker';
import rules from '@/utils/rules';
import { Col, Form, Input, Row } from 'antd';
import UploadFileMinhChung from './UploadFileMinhChung';

const FormCongTac = () => {
  return (
    <>
      <Row gutter={12}>
        <Col span={12}>
          <Form.Item label="Từ tháng, năm" name="tu_ngay" rules={[...rules.required]}>
            <MyDatePicker format="MM/YYYY" sourceFormat="YYYY-MM-DD" picker="month" />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item label="Đến tháng, năm" name="den_ngay" rules={[...rules.required]}>
            <MyDatePicker format="MM/YYYY" sourceFormat="YYYY-MM-DD" picker="month" />
          </Form.Item>
        </Col>
      </Row>

      <Form.Item
        label="Mô tả"
        name="mo_ta"
        rules={[...rules.required]}
        tooltip="Chức danh, chức vụ, đơn vị công tác (đảng, chính quyền, đoàn thể, tổ chức
          xã hội) kể cả thời gian được đào tạo, bồi dưỡng về chuyên môn, nghiệp vụ, …"
      >
        <Input.TextArea />
      </Form.Item>

      <Form.Item name="check_file_minh_chung" label="File minh chứng" rules={[...rules.required]}>
        <UploadFileMinhChung />
      </Form.Item>
    </>
  );
};

export default FormCongTac;
