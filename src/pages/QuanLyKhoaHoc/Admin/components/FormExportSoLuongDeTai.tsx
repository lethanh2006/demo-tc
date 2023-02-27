import rules from '@/utils/rules';
import { Button, Card, Col, Form, Input, Row } from 'antd';
import { useModel } from 'umi';

const FormExportSoLuongDeTai = (props: { onCancel: any }) => {
  const [form] = Form.useForm();
  const { exportSoLuongDeTaiModel, loading } = useModel('quanlykhoahoc');

  return (
    <Card title="Xuất số lượng đề tài">
      <Form
        labelCol={{ span: 24 }}
        onFinish={async (values) => {
          values.namKhaiBao = values?.namKhaiBao ? Number(values.namKhaiBao) : undefined;
          exportSoLuongDeTaiModel(values);
        }}
        form={form}
      >
        <Row gutter={[20, 0]}>
          <Col xs={24} lg={12}>
            <Form.Item
              name="namKhaiBao"
              label="Năm khai báo"
              initialValue={new Date().getFullYear()}
              rules={[...rules.number(2025, 2010)]}
            >
              <Input placeholder="Năm khai báo" />
            </Form.Item>
          </Col>
          <Col xs={24} lg={12}>
            <Form.Item
              name="namThucHien"
              label="Năm thực hiện"
              initialValue={new Date().getFullYear()}
              rules={[...rules.number(2025, 2010)]}
            >
              <Input placeholder="Năm thực hiện" />
            </Form.Item>
          </Col>
        </Row>

        <Form.Item style={{ textAlign: 'center', marginBottom: 0 }}>
          <Button loading={loading} style={{ marginRight: 8 }} htmlType="submit" type="primary">
            Xuất Excel
          </Button>
          <Button onClick={() => props?.onCancel()}>Đóng</Button>
        </Form.Item>
      </Form>
    </Card>
  );
};

export default FormExportSoLuongDeTai;
