import MyDatePicker from '@/components/MyDatePicker';
import rules from '@/utils/rules';
import { Col, Form, Input, Row } from 'antd';
import UploadFileMinhChung from './UploadFileMinhChung';

const FormDaoTao = () => {
  return (
    <>
      <Form.Item label="Tên trường" name="ten_truong" rules={[...rules.required]}>
        <Input />
      </Form.Item>
      <Form.Item label="Chuyên ngành đào tạo, bồi dưỡng" name="chuyen_nganh">
        <Input />
      </Form.Item>

      <Row gutter={12}>
        <Col span={12}>
          <Form.Item label="Từ tháng, năm" name="tu_ngay">
            <MyDatePicker format="MM/YYYY" sourceFormat="YYYY-MM-DD" picker="month" />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item label="Đến tháng, năm" name="den_ngay">
            <MyDatePicker format="MM/YYYY" sourceFormat="YYYY-MM-DD" picker="month" />
          </Form.Item>
        </Col>
      </Row>

      <Row gutter={12}>
        <Col span={12}>
          <Form.Item
            label="Hình thức đào tạo"
            name="hinh_thuc_dao_tao"
            tooltip="Chính quy, tại chức, chuyên tu, từ xa, liên thông, bồi dưỡng"
          >
            <Input />
          </Form.Item>
        </Col>
        <Col span={12}>
          <Form.Item
            label="Văn bằng, chứng chỉ"
            name="trinh_do_van_bang"
            tooltip=" TSKH, TS, Ths, Chuyên khoa II, Chuyên khoa I, Đại học, Cao
          đẳng, trung cấp, sơ cấp, chứng chỉ,..."
          >
            <Input />
          </Form.Item>
        </Col>
      </Row>

      <Form.Item name="check_file_minh_chung" label="File minh chứng" rules={[...rules.required]}>
        <UploadFileMinhChung />
      </Form.Item>
    </>
  );
};

export default FormDaoTao;
